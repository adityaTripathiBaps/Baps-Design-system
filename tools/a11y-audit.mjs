// Run axe (WCAG 2.2 A/AA rules) over every story in both brands and group the
// violations by rule. H-03 of the 2026-12-28 audit: the old one-story-per-
// component sample missed most of what a full sweep finds (1955 contrast nodes
// against the 52 it reported), because a component's variants do NOT share
// colours — the failing ones were often the second or third story.
// Pass explicit ids to scan a narrower set; A11Y_OUT=<file> writes per-story
// results as JSON; A11Y_WORKERS sets parallel pages (default 3).
//
// axe is injected directly rather than read off the Accessibility tab: the tab
// shows a count that MIXES violations with "incomplete" results (Button reads
// "Accessibility1" while reporting 0 violations and 1 incomplete), so the panel
// badge is not a number to gate on.
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

// One env var for every guard, so tools/with-storybook.mjs can point the
// whole set at the server it started. Falls back to the port the storybook
// target uses, which is what a developer running it by hand gets.
const BASE = process.env.STORYBOOK_URL ?? 'http://localhost:4400';

// axe-core arrives as a transitive dep of @storybook/addon-a11y, so it is not
// hoisted to the root and require.resolve cannot see it. Read it out of the
// pnpm store instead of adding a direct dependency for a dev-only script.
const store = 'node_modules/.pnpm';
const axeDir = readdirSync(store).find((d) => /^axe-core@/.test(d));
if (!axeDir) throw new Error('axe-core not found in the pnpm store — is addon-a11y installed?');
const axeSource = readFileSync(`${store}/${axeDir}/node_modules/axe-core/axe.min.js`, 'utf8');

const res = await fetch(`${BASE}/index.json`);
const index = await res.json();
const stories = Object.values(index.entries).filter((e) => e.type === 'story' && !/-interaction$/.test(e.id));
const wanted = process.argv.slice(2);
const picked = wanted.length ? stories.filter((s) => wanted.includes(s.id)) : stories;
if (!picked.length) throw new Error('no stories matched — check the ids against index.json');
const jobs = picked.flatMap((s) => ['mybky', 'sampark'].map((brand) => ({ s, brand })));

const browser = await chromium.launch();
const byRule = {};
const perStory = [];
const errored = [];
let next = 0;
await Promise.all(
  Array.from({ length: Number(process.env.A11Y_WORKERS ?? 3) }, async () => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    while (next < jobs.length) {
      const { s, brand } = jobs[next++];
      // One retry: a cold dev server can miss a single load. A story that
      // fails twice is reported as errored and fails the gate, it is not skipped.
      let result;
      for (let attempt = 0; attempt < 2 && !result; attempt++) {
        try {
          await page.goto(`${BASE}/iframe.html?viewMode=story&id=${s.id}&globals=designSystem:${brand}`, { waitUntil: 'load' });
          // Rendered, or Storybook's error overlay: either way there is something to scan.
          await page
            .waitForFunction(() => document.body.classList.contains('sb-show-errordisplay') || document.querySelector('#storybook-root')?.children.length, null, { timeout: 25000 })
            .catch(() => {});
          await page.waitForTimeout(500);
          await page.addScriptTag({ content: axeSource });
          // The whole document, not #storybook-root: overlays portal to <body>.
          result = await page.evaluate(async () => {
            // eslint-disable-next-line no-undef
            const r = await axe.run(document, {
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
              resultTypes: ['violations'],
            });
            return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
          });
        } catch (e) {
          if (attempt) errored.push(`${s.id} [${brand}]: ${String(e.message).split("\n")[0]}`);
        }
      }
      if (!result) continue;
      perStory.push({ id: s.id, brand, violations: result });
      // Partial results survive a dev-server crash on a long run.
      if (process.env.A11Y_OUT && perStory.length % 100 === 0) writeFileSync(process.env.A11Y_OUT, JSON.stringify(perStory));
      for (const v of result) {
        byRule[v.id] ??= { impact: v.impact, count: 0, stories: new Set() };
        byRule[v.id].count += v.nodes;
        byRule[v.id].stories.add(s.title);
      }
    }
    await page.close();
  }),
);
await browser.close();
if (process.env.A11Y_OUT) writeFileSync(process.env.A11Y_OUT, JSON.stringify(perStory, null, 1));

console.log(`scanned ${picked.length} stories x 2 brands\n`);
const rows = Object.entries(byRule).sort((a, b) => b[1].count - a[1].count);
if (!rows.length) console.log('no violations');
for (const [rule, v] of rows) {
  const titles = [...v.stories];
  console.log(`${rule}  [${v.impact}]  ${v.count} nodes across ${titles.length} components`);
  console.log(`   ${titles.slice(0, 8).join(', ')}${titles.length > 8 ? ', …' : ''}`);
}

/**
 * What this audit is known to report today, and why each one is still here.
 *
 * Until now the audit printed its findings and exited 0, so it sat in the CI
 * suite reporting two CRITICAL rules and nobody saw it — `with-storybook.mjs`
 * listed it as "ok". Exiting 1 on everything would have been just as useless,
 * because the whole list goes red on day one and stays red.
 *
 * So: a rule here is accounted for, and the count is the ceiling. Exceed the
 * ceiling, or introduce a rule that is not listed, and the audit fails. Fix
 * something and lower the number — it is meant to ratchet down.
 */
const KNOWN = {
  // Ceilings from the full sweep of 2026-12-30 (1110 stories x 2 brands).
  'color-contrast': {
    max: 101,
    why: 'about 85 nodes are disabled UI, which WCAG 1.4.3 exempts but axe cannot tell without aria-disabled (datepicker disabled days, disabled listbox rows, tags, segmented and toggle options, editor, treeselect and multiselect, checkbox hint). Open: social-button third-party brand fills (Facebook #1877f2, Twitter #1da1f2, Dribbble #ea4c89 under white, 16: 12 in the social-button stories and 4 in the login and sign-up simple-social-logins patterns), chips-input dark stories (black text on the dark field, 9), form-controls p-message info text #1e88e5 (1)',
  },
  'nested-interactive': {
    max: 70,
    why: 'listbox multiple-with-checkbox: PrimeNG puts the checkbox inside the role=option; the input is aria-hidden but axe still counts the focusable box. divider with-button: a button inside the role=separator in the story',
  },
  'scrollable-region-focusable': {
    max: 52,
    why: 'listbox, and orderlist + picklist which reuse its .p-listbox-list-container (cdk-drop-list): proven a false positive and pinned by a test, see listbox.mdx. scrollpanel: PrimeNG leaves .p-scrollpanel-content unfocusable; its role=scrollbar bars take focus and arrow keys instead',
  },
  'target-size': {
    max: 42,
    why: 'input-number spinner buttons inside input-group (H-08), pagination and carousel dot indicators, calendar +more link: under 24px by design, open with the design owner. Plus 8 false positives: the "Sign up" / "Log in" link in the login and sign-up card patterns sits in a sentence, which WCAG 2.5.8 exempts as inline, but .baps-auth__footer is display:flex so axe sees the link as its own box',
  },
  'aria-input-field-name': {
    max: 2,
    why: 'iftalabel with-select: the select combobox is named by the floating label element, which axe does not follow. Not yet triaged',
  },
  list: {
    max: 2,
    why: 'panel-menu: PrimeNG renders non-li children inside its ul. PrimeNG markup',
  },
};

const regressions = errored.map((e) => 'not scanned: ' + e);
for (const [rule, v] of rows) {
  const known = KNOWN[rule];
  if (!known) {
    regressions.push(`${rule} [${v.impact}] — new, ${v.count} nodes`);
  } else if (v.count > known.max) {
    regressions.push(`${rule} — ${v.count} nodes, was ${known.max}`);
  }
}

if (regressions.length) {
  console.error('\na11y regressions:');
  for (const r of regressions) console.error('  ' + r);
  console.error('\nFix it, or raise the ceiling in KNOWN with a reason.');
  process.exit(1);
}

console.log('\nno a11y regressions — every finding is accounted for in KNOWN:');
for (const [rule, v] of rows) console.log(`  ${rule} (${v.count}) — ${KNOWN[rule].why}`);
