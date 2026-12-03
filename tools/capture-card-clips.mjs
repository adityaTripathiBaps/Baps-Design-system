// Record the Components overview tile clips: a few seconds of a component in
// use (a select opening, a dialog sliding in), looped on its tile.
//
// WHY THIS EXISTS
//
// The overview tiles are stills (tools/capture-card-stills.mjs). For the
// components whose point is motion, a still says little, so these get a short
// clip instead. Live stories in every tile are not an option: each is a whole
// Angular app, and auto-mounting them froze the docs tab (see showcase.tsx).
//
// Each clip opens one story in the kit's dark skin (the tile greys and
// screen-blends it, like the stills), centres it, runs a short script that
// ends where it began so the loop has no jump, and keeps only that stretch.
// The story sits near the top so dropdowns open downward inside the frame.
//
// USAGE  (Storybook running on :4400)
//
//   node tools/capture-card-clips.mjs
//   ONLY=select BRANDS=sampark node tools/capture-card-clips.mjs
//
// Writes apps/storybook-host/card-stills/<componentId>--<brand>.webm. Trimmed
// with the ffmpeg Playwright ships, so nothing else to install. main.ts lists
// that folder at startup: restart Storybook to pick up new clips.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const BASE = process.env.SB_URL ?? 'http://localhost:4400';
const OUT = 'apps/storybook-host/card-stills';
const TMP = join(tmpdir(), 'baps-card-clips');
mkdirSync(OUT, { recursive: true });

const ffmpeg = (() => {
  const root = join(process.env.LOCALAPPDATA ?? join(process.env.HOME ?? '', '.cache'), 'ms-playwright');
  const dir = readdirSync(root).find((d) => d.startsWith('ffmpeg-'));
  const exe = dir && readdirSync(join(root, dir)).find((f) => f.startsWith('ffmpeg'));
  if (!exe) throw new Error(`No Playwright ffmpeg under ${root}: run "npx playwright install ffmpeg"`);
  return join(root, dir, exe);
})();

// Same aspect as the tile panel (300 / 178).
const VIEW = { width: 440, height: 261 };

const wait = (page, ms) => page.waitForTimeout(ms);
// Scoped to the story: a bare `button` also matches Storybook's own hidden ones.
const click = async (page, sel, n = 0) => page.locator(`#storybook-root ${sel}`).nth(n).click();
// Overlay panels (select, multiselect) render on <body>, outside the story.
const pick = async (page, sel, n = 0) => page.locator(sel).nth(n).click();

/* componentId -> story and script. Every script ends in its starting state. */
const CLIPS = {
  'components-select': ['components-select--default', async (p) => {
    await click(p, '.p-select'); await wait(p, 700);
    await p.keyboard.press('ArrowDown'); await wait(p, 350);
    await p.keyboard.press('ArrowDown'); await wait(p, 350);
    await p.keyboard.press('Escape'); await wait(p, 600);
  }],
  'components-multiselect': ['components-multiselect--default', async (p) => {
    await click(p, '.p-multiselect'); await wait(p, 600);
    await pick(p, '.p-multiselect-option', 0); await wait(p, 400);
    await pick(p, '.p-multiselect-option', 1); await wait(p, 600);
    await pick(p, '.p-multiselect-option', 1); await wait(p, 300);
    await pick(p, '.p-multiselect-option', 0); await wait(p, 300);
    await p.keyboard.press('Escape'); await wait(p, 600);
  }],
  'components-datepicker': ['components-datepicker--default', async (p) => {
    // An inline calendar: page forward two months and back.
    for (const n of [1, 1, 0, 0]) { await click(p, 'button.p-button', n); await wait(p, 550); }
  }],
  'components-autocomplete': ['components-autocomplete--basic', async (p) => {
    await click(p, 'input'); await p.keyboard.type('a', { delay: 120 }); await wait(p, 1200);
    await p.keyboard.press('Escape'); await p.keyboard.press('Backspace'); await wait(p, 600);
  }],
  'components-dialog': ['components-dialog--default', async (p) => {
    await click(p, 'button'); await wait(p, 1600);
    await p.keyboard.press('Escape'); await wait(p, 800);
  }],
  'components-drawer': ['components-drawer--playground', async (p) => {
    await click(p, 'button'); await wait(p, 1600);
    await p.keyboard.press('Escape'); await wait(p, 800);
  }],
  'components-toast': ['components-toast--default', async (p) => {
    await click(p, 'button'); await wait(p, 2200);
    const close = p.locator('.p-toast-close-button');
    if (await close.count()) await close.first().click();
    await wait(p, 700);
  }],
  'components-tabs': ['components-tabs--default', async (p) => {
    await click(p, '[role=tab]', 1); await wait(p, 700);
    await click(p, '[role=tab]', 2); await wait(p, 700);
    await click(p, '[role=tab]', 0); await wait(p, 700);
  }],
  'components-accordion': ['components-accordion--default', async (p) => {
    await click(p, '.p-accordionheader', 0); await wait(p, 900);
    await click(p, '.p-accordionheader', 0); await wait(p, 700);
  }],
  'components-toggleswitch': ['components-toggleswitch--playground', async (p) => {
    await click(p, '.p-toggleswitch'); await wait(p, 800);
    await click(p, '.p-toggleswitch'); await wait(p, 800);
  }],
  'components-checkbox': ['components-checkbox--default', async (p) => {
    await click(p, '.p-checkbox'); await wait(p, 800);
    await click(p, '.p-checkbox'); await wait(p, 800);
  }],
  'components-segmented': ['components-segmented--default', async (p) => {
    for (const n of [1, 2, 0]) { await click(p, '[role=button]', n); await wait(p, 700); }
  }],
  'components-rating': ['components-rating--basic', async (p) => {
    for (const n of [1, 2, 3, 4]) { await p.locator('.p-rating-option').nth(n).hover(); await wait(p, 250); }
    await p.mouse.move(2, 2); await wait(p, 700);
  }],
  'components-splitbutton': ['components-splitbutton--playground', async (p) => {
    await click(p, '.p-splitbutton-dropdown'); await wait(p, 1300);
    await p.keyboard.press('Escape'); await wait(p, 600);
  }],
  'components-tooltip': ['components-tooltip--default', async (p) => {
    await p.locator('#storybook-root button, #storybook-root [ptooltip], #storybook-root span').first().hover(); await wait(p, 1500);
    await p.mouse.move(2, 2); await wait(p, 700);
  }],
};

const CENTRE = `
  html, body { height: 100%; margin: 0; }
  body.sb-main-padded { padding: 0 !important; }
  #storybook-root { min-height: 100vh; box-sizing: border-box; padding: 16px;
    display: flex; flex-direction: column; justify-content: flex-start; align-items: center;
    padding-top: 28px; }
  /* Overlays need room below their trigger, or they flip up and clip. */
`;

const browser = await chromium.launch();
const done = [];
const failed = [];
for (const brand of (process.env.BRANDS ?? 'mybky,sampark').split(',')) {
  for (const [componentId, [storyId, script]] of Object.entries(CLIPS)) {
    if (process.env.ONLY && !componentId.includes(process.env.ONLY)) continue;
    rmSync(TMP, { recursive: true, force: true });
    const context = await browser.newContext({
      viewport: VIEW,
      // Playwright records CSS pixels; a larger size only pads the frame grey.
      recordVideo: { dir: TMP, size: VIEW },
    });
    const t0 = Date.now();
    const page = await context.newPage();
    try {
      await page.goto(`${BASE}/iframe.html?viewMode=story&id=${storyId}&globals=designSystem:${brand}`);
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.children.length, null, { timeout: 120_000 });
      await page.evaluate((css) => {
        document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
        [document.documentElement, document.body].forEach((el) => { el.classList.add('baps-dark'); el.classList.remove('baps-light'); });
      }, CENTRE);
      await page.evaluate(() => document.fonts.ready);
      await wait(page, 1200);
      const start = (Date.now() - t0) / 1000;
      await wait(page, 500); // a beat of rest at the start of the loop
      await script(page);
      const end = (Date.now() - t0) / 1000;
      await context.close();
      const raw = await page.video().path();
      const out = `${OUT}/${componentId}--${brand}.webm`;
      execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(start), '-to', String(end), '-i', raw,
        '-an', '-c:v', 'libvpx', '-b:v', '400k', '-auto-alt-ref', '0', out]);
      if (!existsSync(out)) throw new Error('ffmpeg wrote nothing');
      done.push(`${componentId}--${brand} ${(end - start).toFixed(1)}s`);
    } catch (e) {
      failed.push(`${componentId} ${brand}: ${e.message.split('\n')[0]}`);
      await context.close().catch(() => {});
    }
  }
}
await browser.close();
rmSync(TMP, { recursive: true, force: true });
console.log(`[card clips] ${done.length} written to ${OUT}\n  ${done.join('\n  ')}`);
if (failed.length) console.log(`[card clips] failed ${failed.length}:\n  ${failed.join('\n  ')}`);
