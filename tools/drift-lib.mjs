/**
 * Shared engine for the per-component Custom-tab drift guards
 * (check-<name>-drift.mjs). A Custom tab is authored markup on a PrimeNG
 * wrapper, so it can drift from what the component renders. Each guard opens
 * the live Angular story, measures named parts, then puts the Custom markup
 * from <name>.snippets.ts on a bare file:// page carrying only tokens.css,
 * the kit's compiled CSS, Inter and primeicons (no Angular, no Storybook, no
 * PrimeNG) and measures the same parts. Every match of a part's selector is
 * compared by index, in both brands.
 *
 * The CSS is the whole kit bundle (layout/common plus every component
 * partial), because that is what a Custom page loads: '@org/ui-kit/styles'.
 *
 * check-confirm-popup-drift.mjs predates this file and keeps its own copy.
 */
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, posix } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const sass = require('sass');

const BASE = process.env.STORYBOOK_URL ?? 'http://localhost:4400';
const VERBOSE = process.argv.includes('--verbose');
const STYLES = 'libs/ui-kit/src/lib/styles';
const TOKENS = 'libs/tokens/build/css/tokens.css';
const FONT = `${STYLES}/layout/fonts/Inter-VariableFont_opsz,wght.ttf`;
const PRIMEICONS = 'node_modules/primeicons/primeicons.css';

/** Evaluate a snippets module and return its exported map. */
async function loadSnippets(file, exportName) {
  const src = readFileSync(file, 'utf8').replace(
    /^import .*snippet-setup';$/m,
    "const setupFor = () => '';",
  );
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const path = join(mkdtempSync(join(tmpdir(), 'drift-snippets-')), 'snippets.mjs');
  writeFileSync(path, js);
  const mod = await import(pathToFileURL(path).href);
  if (!mod[exportName]) throw new Error(`${file} exports no ${exportName}`);
  return mod[exportName];
}

/** The kit bundle as build-styles.mjs assembles it, minus the font file. */
export function kitCss() {
  const dirs = readdirSync(join(STYLES, 'components'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
  const entry = [
    "@use 'layout/common';",
    ...dirs.flatMap((name) =>
      readdirSync(join(STYLES, 'components', name))
        .filter((f) => f.endsWith('.scss'))
        .map((f) => `@use '${posix.join('components', name, f.replace(/^_/, '').replace(/\.scss$/, ''))}';`),
    ),
  ].join('\n');
  const fonts = pathToFileURL(resolve('node_modules/primeicons/fonts')).href;
  return [
    readFileSync(TOKENS, 'utf8'),
    sass.compileString(entry, { loadPaths: [STYLES, 'node_modules'] }).css,
    readFileSync(PRIMEICONS, 'utf8').replace(/url\(['"]?\.\/fonts\//g, `url('${fonts}/`),
  ].join('\n');
}

export function measure([parts, defaults]) {
  const out = {};
  for (const [name, sel, props] of parts) {
    out[name] = [...document.querySelectorAll(sel)].map((el) => {
      const s = getComputedStyle(el);
      return Object.fromEntries((props ?? defaults).map((k) => [k, s[k]]));
    });
  }
  return out;
}

/** Box, spacing, colour, border, radius, shadow and type. Not position. */
export const PROPS = [
  'display', 'width', 'height',
  'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'gap',
  'alignItems', 'justifyContent',
  'borderTopWidth', 'borderTopStyle', 'borderTopColor',
  'borderBottomWidth', 'borderBottomColor', 'borderTopLeftRadius',
  'backgroundColor', 'color', 'opacity', 'boxShadow',
  'fontSize', 'fontWeight', 'lineHeight',
];

/**
 * @param {object} o
 * @param {string} o.name           component, for messages
 * @param {string} o.snippets       path to <name>.snippets.ts
 * @param {string} o.exportName     its exported map
 * @param {Record<string, {id: string, open?: (page) => Promise<void>, skip?: string[]}>} o.stories
 *        story export -> Storybook id, optional steps that bring the Angular
 *        story to the state the Custom markup shows, and `part` or
 *        `part.prop` names to leave out (say why at the call site).
 * @param {Array<[string, string, string[]?]>} o.parts  [name, selector, props?]
 * @param {string} o.ready          selector that means the Angular story rendered
 * @param {string[]} [o.skip]       part.prop names left out for every story
 */
export async function runDrift({ name, snippets: file, exportName, stories, parts, ready, skip: skipAll = [] }) {
  const snippets = await loadSnippets(file, exportName);
  const css = kitCss();
  const tmp = mkdtempSync(join(tmpdir(), `${name}-drift-`));
  const font = pathToFileURL(resolve(FONT)).href;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  // A dev server mid-rebuild reloads the page on every HMR tick; read a settled render.
  await ctx.route('**/__webpack_hmr*', (r) => r.abort());

  let failures = 0;
  for (const [story, { id, open, skip = [] }] of Object.entries(stories)) {
    const markup = snippets[story]?.custom;
    if (!markup) throw new Error(`${exportName}.${story} has no custom snippet`);
    const skips = [...skipAll, ...skip];
    for (const brand of ['mybky', 'sampark']) {
      const page = await ctx.newPage();
      await page.goto(
        `${BASE}/iframe.html?viewMode=story&id=${id}${brand === 'sampark' ? '&globals=designSystem:sampark' : ''}`,
        { timeout: 120000 },
      );
      await page.waitForSelector(ready, { timeout: 120000 });
      if (open) await open(page);
      // No hover left on whatever the steps clicked.
      await page.mouse.move(1, 1);
      await page.waitForTimeout(500);
      const env = await page.evaluate(() => {
        const s = getComputedStyle(document.body);
        return `font-family:${s.fontFamily};font-size:${s.fontSize};line-height:${s.lineHeight};color:${s.color};font-feature-settings:${s.fontFeatureSettings}`;
      });
      const angular = await page.evaluate(measure, [parts, PROPS]);

      const raw = await ctx.newPage();
      // A file:// page, not setContent: about:blank may not load the file:// Inter font.
      const html = join(tmp, `${story}-${brand}.html`);
      writeFileSync(
        html,
        `<!doctype html><html${brand === 'sampark' ? ' class="baps-ds-sampark"' : ''}><style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url('${font}') format('truetype')}${css} *,*::before,*::after{box-sizing:border-box} body{margin:0;padding:16px;${env}} button,input,textarea,select{font-family:inherit;font-feature-settings:inherit}</style><body>${markup}</body></html>`,
      );
      await raw.goto(pathToFileURL(html).href);
      await raw.evaluate(() => document.fonts.ready);
      await raw.waitForTimeout(200);
      const custom = await raw.evaluate(measure, [parts, PROPS]);

      const diffs = [];
      for (const [part] of parts) {
        if (skips.includes(part)) continue;
        const a = angular[part];
        const c = custom[part];
        if (a.length !== c.length) diffs.push(`${part}: ${a.length} in Angular, ${c.length} in Custom`);
        for (let i = 0; i < Math.min(a.length, c.length); i++) {
          for (const [k, v] of Object.entries(a[i])) {
            if (skips.includes(`${part}.${k}`)) continue;
            const at = a.length > 1 ? `${part}[${i}]` : part;
            if (c[i][k] !== v) diffs.push(`${at}.${k}: angular ${v} | custom ${c[i][k]}`);
            else if (VERBOSE) console.log(`   ok ${at}.${k} ${v}`);
          }
        }
      }
      failures += diffs.length;
      console.log(`${diffs.length ? 'FAIL' : 'ok  '} ${story} ${brand}${diffs.length ? '\n  ' + diffs.join('\n  ') : ''}`);
      await page.close();
      await raw.close();
    }
  }
  await browser.close();
  if (failures) {
    console.error(`\n${failures} drifted properties.`);
    process.exit(1);
  }
  console.log(`\n${name} Custom markup matches the live component.`);
}
