/**
 * Drift guard for the GENERATED Custom tabs (<name>.custom.generated.ts, written
 * by tools/gen-custom-snippets.mjs).
 *
 * Same method as the hand-written check-<name>-drift.mjs guards (drift-lib.mjs):
 * the live Angular story and the Custom markup on a bare file:// page with only
 * tokens, the kit CSS, Inter and primeicons, compared property by property in
 * both brands. What differs is how the parts are chosen. A generated tab has no
 * author to name its parts, so every PrimeNG or kit class in the markup is one:
 * `.p-tab`, `.p-tab-active`, `.baps-button`… Each match is compared by index.
 *
 * Width is left out: it follows the container (a docs canvas, a bare body) and
 * is not part of the design. Everything else in drift-lib's PROPS is compared.
 *
 *   node tools/check-custom-drift.mjs                 # every generated file
 *   node tools/check-custom-drift.mjs tabs menu       # only these
 *   node tools/check-custom-drift.mjs --verbose
 *
 * STORYBOOK_URL defaults to http://localhost:4400.
 */
import { chromium } from '@playwright/test';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { PROPS, kitCss } from './drift-lib.mjs';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const BASE = process.env.STORYBOOK_URL ?? 'http://localhost:4400';
const VERBOSE = process.argv.includes('--verbose');
const only = new Set(process.argv.slice(2).filter((a) => !a.startsWith('--')));
const ROOT = 'libs/ui-kit/src/lib/components';
const FONT = 'libs/ui-kit/src/lib/styles/layout/fonts/Inter-VariableFont_opsz,wght.ttf';
const COMPARED = PROPS.filter((p) => p !== 'width');

/* drift-lib's measure, plus one rule: a part that holds other parts takes its
   height from its content, and a React example's content (labels, row count)
   is not always the story's, so its height is not compared. A leaf's is. */
function measure([parts, props]) {
  const out = {};
  for (const [name, sel] of parts) {
    out[name] = [...document.querySelectorAll(sel)].map((el) => {
      const s = getComputedStyle(el);
      const container = !!el.querySelector('[class*="p-"], [class*="baps-"]');
      return Object.fromEntries(props.filter((k) => !(container && k === 'height')).map((k) => [k, s[k]]));
    });
  }
  return out;
}

/* Classes that name a transient or structural state rather than a part. They
   still take part in a selector's match, just not as parts of their own. */
const NOT_A_PART = /^(p-component|p-ripple|p-icon|baps-sampark|baps-dark)$/;

/* Per component: `skip` lists part.prop (or part) names left out, each with the
   reason beside it. Keep it short; a skip is a known difference. */
const SKIP = {};

const index = await (await fetch(`${BASE}/index.json`)).json();

/* One temp folder for the run, removed on exit: every page inlines the whole
   kit CSS, so a full sweep otherwise leaves hundreds of MB behind. */
const tmp = mkdtempSync(join(tmpdir(), 'custom-drift-'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));

async function loadGenerated(file) {
  const js = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const path = join(tmp, `${basename(file, '.ts')}.mjs`);
  writeFileSync(path, js);
  const mod = await import(pathToFileURL(path).href);
  return Object.values(mod)[0];
}

/* Storybook's id for an export: startCase then kebab. */
const toId = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/([a-zA-Z])([0-9])/g, '$1 $2')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

function storyId(dir, exportName) {
  const want = `--${toId(exportName)}`;
  const hit = Object.values(index.entries).find(
    (e) => e.type === 'story' && e.importPath.endsWith(`/${dir}/${dir}.stories.ts`) && e.id.endsWith(want),
  );
  return hit?.id;
}

const partsOf = (markup) =>
  [...new Set([...markup.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))]
    .filter((c) => /^(p|baps)-/.test(c) && !NOT_A_PART.test(c))
    .map((c) => [c, `.${c}`]);

const css = kitCss();
const font = pathToFileURL(resolve(FONT)).href;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.route('**/__webpack_hmr*', (r) => r.abort());

let failures = 0;
const contentNotes = [];
const missing = [];
const errors = [];
for (const dir of readdirSync(ROOT).sort()) {
  if (only.size && !only.has(dir)) continue;
  const file = join(ROOT, dir, `${dir}.custom.generated.ts`);
  if (!existsSync(file)) continue;
  const generated = await loadGenerated(file);
  const skips = SKIP[dir] ?? [];
  for (const [story, markup] of Object.entries(generated)) {
    const id = storyId(dir, story);
    if (!id) {
      missing.push(`${dir}.${story}`);
      continue;
    }
    const parts = partsOf(markup);
    for (const brand of ['mybky', 'sampark']) {
      const page = await ctx.newPage();
      const raw = await ctx.newPage();
      try {
      await page.goto(`${BASE}/iframe.html?viewMode=story&id=${id}${brand === 'sampark' ? '&globals=designSystem:sampark' : ''}`, { timeout: 60000 });
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
      await page.mouse.move(1, 1);
      await page.waitForTimeout(700);
      const env = await page.evaluate(() => {
        const s = getComputedStyle(document.body);
        return `font-family:${s.fontFamily};font-size:${s.fontSize};line-height:${s.lineHeight};color:${s.color};font-feature-settings:${s.fontFeatureSettings}`;
      });
      const angular = await page.evaluate(measure, [parts, COMPARED]);

      const html = join(tmp, `${dir}-${story}-${brand}.html`);
      writeFileSync(
        html,
        `<!doctype html><html${brand === 'sampark' ? ' class="baps-ds-sampark"' : ''}><style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url('${font}') format('truetype')}${css} *,*::before,*::after{box-sizing:border-box} body{margin:0;padding:16px;${env}} button,input,textarea,select{font-family:inherit;font-feature-settings:inherit}</style><body>${markup}</body></html>`,
      );
      await raw.goto(pathToFileURL(html).href);
      await raw.evaluate(() => document.fonts.ready);
      await raw.waitForTimeout(200);
      const custom = await raw.evaluate(measure, [parts, COMPARED]);
      rmSync(html, { force: true });

      const diffs = [];
      const notes = [];
      for (const [part] of parts) {
        if (skips.includes(part)) continue;
        const a = angular[part];
        const c = custom[part];
        if (!a.length) {
          notes.push(`${part} (only in the React example)`);
          continue;
        }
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
      if (notes.length) contentNotes.push(`${dir}.${story} ${brand}: ${notes.join(', ')}`);
      console.log(`${diffs.length ? 'FAIL' : 'ok  '} ${dir}.${story} ${brand}${diffs.length ? `\n  ${diffs.slice(0, 25).join('\n  ')}${diffs.length > 25 ? `\n  … ${diffs.length - 25} more` : ''}` : ''}`);
      } catch (e) {
        /* One slow or broken story must not end the sweep: report it and go on. */
        errors.push(`${dir}.${story} ${brand}: ${e.message.split('\n')[0]}`);
        console.log(`ERR  ${dir}.${story} ${brand}`);
      } finally {
        await page.close();
        await raw.close();
      }
    }
  }
}
await browser.close();
if (contentNotes.length && VERBOSE) console.log(`\nContent the story does not show:\n${contentNotes.join('\n')}`);
if (missing.length) console.log(`\nNo story found for: ${missing.join(', ')}`);
if (errors.length) console.log(`\nCould not measure:\n${errors.join('\n')}`);
if (failures || errors.length) {
  console.error(`\n${failures} drifted properties, ${errors.length} stories not measured.`);
  process.exit(1);
}
console.log('\nGenerated Custom markup matches the live components.');
