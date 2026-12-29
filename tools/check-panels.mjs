// Acceptance check for the Storybook addon surface: open one story per
// category and record which panel tabs and toolbar tools are present. Reading
// the real manager DOM rather than trusting main.ts, because an addon whose
// version mismatches core registers silently and shows up nowhere.
import { chromium } from '@playwright/test';

// One env var for every guard, so tools/with-storybook.mjs can point the
// whole set at the server it started. Falls back to the port the storybook
// target uses, which is what a developer running it by hand gets.
const BASE = process.env.STORYBOOK_URL ?? 'http://localhost:4400';

const STORIES = process.argv.slice(2);

/**
 * Refuse to report success on an empty run.
 *
 * This tool takes story ids on argv, and `tools/with-storybook.mjs` passed
 * none — so it looped zero times, printed nothing at all, set no exit code,
 * and the runner's summary printed `ok`. It had been doing that for as long
 * as it has been in the suite, alongside the same defect in
 * check-interactions.
 *
 * Note what this tool does and does not do: it REPORTS which panel tabs and
 * toolbar tools each story exposes. It asserts nothing about them, so it
 * cannot fail on a missing addon — it can only show you one is gone. That
 * is worth knowing before treating a green run here as coverage.
 */
if (!STORIES.length) {
  console.error(
    'check-panels: no story ids given, so nothing was checked.\n' +
      'Pass one story id per category, e.g.\n' +
      '  node tools/check-panels.mjs components-button--playground …\n' +
      'tools/with-storybook.mjs supplies them automatically.',
  );
  process.exit(1);
}

const browser = await chromium.launch();
const reports = new Map();

const readPanels = async (page, id) => {
  await page.goto(`${BASE}/?path=/story/${id}`, { waitUntil: 'domcontentloaded' });
  // Wait for the manager to have drawn its panel tabs and preview toolbar,
  // then until late addons stop registering. This replaced a fixed 6 s per story,
  // which made this report-only tool 16 of the 57 guard minutes. A manager
  // that never draws tabs still shows up: the wait ends and the row is empty.
  await page
    .waitForSelector('[role="tablist"] button', { timeout: 20000 })
    .catch(() => null);
  await page
    .waitForSelector('[data-test-id="sb-preview-toolbar"] button', { timeout: 20000 })
    .catch(() => null);
  // Several tools and the Controls count appear only once the story itself
  // has rendered in the preview, so wait for that first.
  const preview = await page
    .waitForSelector('#storybook-preview-iframe', { timeout: 30000 })
    .then((h) => h.contentFrame())
    .catch(() => null);
  await preview
    ?.waitForFunction(
      () => {
        const root = document.querySelector('#storybook-root, #storybook-docs');
        return !!root && root.childElementCount > 0;
      },
      undefined,
      { timeout: 30000 },
    )
    .catch(() => null);
  // Addons keep adding toolbar tools after the first one draws (14 then 16
  // here), so read only once the counts have held still for 1.5 s.
  const counts = () =>
    page.evaluate(
      () =>
        document.querySelectorAll('[role="tablist"] button').length +
        ':' +
        document.querySelectorAll('[data-test-id="sb-preview-toolbar"] button').length,
    );
  let last = await counts();
  for (let still = 0, i = 0; still < 3 && i < 30; i++) {
    await page.waitForTimeout(500);
    const now = await counts();
    still = now === last ? still + 1 : 0;
    last = now;
  }
  return page.evaluate(() => {
    const text = (e) => (e.getAttribute('title') || e.textContent || '').trim();
    return {
      tabs: [...document.querySelectorAll('[role="tablist"] button')].map(text),
      tools: [...document.querySelectorAll('[data-test-id="sb-preview-toolbar"] button')].map(text),
      sidebar: !!document.querySelector('#storybook-explorer-tree'),
    };
  });
};

// A few manager pages at once; the report prints in argv order.
const WORKERS = Math.max(1, Number(process.env.PANELS_WORKERS ?? 4));
const queue = [...STORIES];
await Promise.all(
  Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
    for (let id = queue.shift(); id; id = queue.shift()) reports.set(id, await readPanels(page, id));
    await page.close();
  }),
);
for (const id of STORIES) {
  const info = reports.get(id);
  console.log(id.padEnd(42), '|', info.tabs.join(' · '));
  console.log(''.padEnd(42), '| sidebar:', info.sidebar, '| tools:', info.tools.length);
}
await browser.close();
