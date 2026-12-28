/**
 * Writes the Custom tab for every example that has a React block and no
 * authored Custom markup.
 *
 * The Custom tab is "the component without a framework": the kit's CSS plus
 * markup. @org/ui-kit-react already renders exactly that markup — PrimeNG's
 * class structure inside a baps-* host, styled only by the canonical partials,
 * with no PrimeNG or Angular at runtime. So the honest Custom markup for an
 * example is what its own React block renders, and this script renders it:
 * each React snippet is compiled, rendered once with react-dom/server, and the
 * static HTML is written to <name>.custom.generated.ts next to the snippets.
 *
 * What it does not do: authored `custom` strings are never replaced, and the
 * components listed in SKIP are left alone (see the reason beside each).
 *
 * Whether that markup really matches the Angular component is a separate
 * question, answered by tools/check-custom-drift.mjs.
 *
 *   NX_NO_CLOUD=true npx nx run ui-kit-react:build --exclude-task-dependencies
 *   node tools/gen-custom-snippets.mjs            # all components
 *   node tools/gen-custom-snippets.mjs tabs menu  # only these
 *   node tools/gen-custom-snippets.mjs --check    # fail if a file is stale
 */
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve('libs/ui-kit/src/lib/components');
const REACT_PKG = resolve('packages/ui-kit-react');
const req = createRequire(join(REACT_PKG, 'package.json'));
const ts = req('typescript');
const prettier = (await import(pathToFileURL(req.resolve('prettier')).href)).default;
// A real DOM before React's DOM renderer loads: overlays portal into
// document.body, and an open panel is only markup once it has been opened.
await import(pathToFileURL(join(REACT_PKG, 'tests/dom.mjs')).href);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
// A fixed "today": the date picker marks today's cell, so a live clock would
// make its generated markup stale every day.
const FIXED_NOW = new Date(2026, 5, 15, 12).getTime();
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...a) {
    super(...(a.length ? a : [FIXED_NOW]));
  }
  static now() {
    return FIXED_NOW;
  }
};
// jsdom has no layout, so it has no observers either; markup does not need them.
class NoObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
for (const name of ['ResizeObserver', 'IntersectionObserver', 'MutationObserver']) {
  globalThis[name] ??= NoObserver;
  window[name] ??= NoObserver;
}
window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
window.HTMLElement.prototype.scrollIntoView ??= function () {};
window.HTMLElement.prototype.scrollTo ??= function () {};
const { createElement, act } = req('react');
const { createRoot } = req('react-dom/client');

/* Components whose example is a trigger and a panel. The Angular preview shows
   the trigger; the Custom tab shows both, so the panel's markup is there to
   copy. The first button in the example opens it. */
const OPEN_ON_CLICK = new Set(['popover', 'dialog', 'drawer', 'confirm-dialog', 'confirm-popup']);

/* Left alone on purpose. */
const SKIP = new Map([
  // Custom tabs owned by another work stream (2026-12-18); six of them are
  // hideCustom pending a design decision recorded in .agents/BRAIN.md.
  ['badge', 'owned elsewhere'],
  ['chip', 'owned elsewhere'],
  ['divider', 'owned elsewhere'],
  ['progress-bar', 'owned elsewhere'],
  ['radio', 'owned elsewhere'],
  ['checkbox', 'owned elsewhere'],
  ['skeleton', 'owned elsewhere'],
  ['toggle-switch', 'owned elsewhere'],
  // Quill builds the toolbar and text area at runtime and cannot run under
  // jsdom; the pre-Quill markup is not an editor, so Editor has no Custom tab.
  ['editor', 'Quill renders at runtime'],
]);

const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const only = new Set(args.filter((a) => !a.startsWith('--')));

/* Bare specifiers a compiled snippet may import, resolved from the React package. */
const SPECIFIERS = {
  '@org/ui-kit-react': pathToFileURL(join(REACT_PKG, 'dist/index.js')).href,
  react: pathToFileURL(req.resolve('react')).href,
  'react/jsx-runtime': pathToFileURL(req.resolve('react/jsx-runtime')).href,
};

const tmp = mkdtempSync(join(tmpdir(), 'gen-custom-'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));
let n = 0;

/* A snippet may import a relative data module (app-store-badge's art map,
   icon-set): transpile it, and what it imports, into tmp so the specifier
   resolves. */
function transpileSiblings(src, file) {
  return src.replace(/from ['"](\.\.?\/[^'"]+)['"];/g, (_, spec) => {
    const sib = resolve(file, '..', `${spec}.ts`);
    const out = join(tmp, `r-${sib.replace(/[^\w]+/g, '-')}.mjs`);
    if (!existsSync(out)) {
      const code = transpileSiblings(readFileSync(sib, 'utf8'), sib);
      writeFileSync(out, ts.transpileModule(code, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
      }).outputText);
    }
    return `from '${pathToFileURL(out).href}';`;
  });
}

async function load(file) {
  const src = transpileSiblings(readFileSync(file, 'utf8'), file).replace(
    /^import \{[^}]*\} from '\.\.\/\.\.\/docs\/snippet-setup';$/m,
    "const setupFor = () => '';",
  );
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const path = join(tmp, `s${n++}.mjs`);
  writeFileSync(path, js);
  const mod = await import(pathToFileURL(path).href);
  const entry = Object.entries(mod).find(([, v]) => v && typeof v === 'object' && !Array.isArray(v));
  return entry;
}

/** Compile one React snippet and render its example component once. */
async function render(tsx, open) {
  const code = tsx
    // CSS imports are the consumer's bundler's job.
    .replace(/^import\s+'[^']+';\s*$/gm, '')
    .replace(/^'use client';\s*$/m, '');
  let js = ts.transpileModule(code, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
  js = js.replace(/from\s+(['"])([^'"]+)\1/g, (m, q, spec) => {
    if (SPECIFIERS[spec]) return `from '${SPECIFIERS[spec]}'`;
    throw new Error(`snippet imports ${spec}; add it to SPECIFIERS or skip the example`);
  });
  const path = join(tmp, `e${n++}.mjs`);
  writeFileSync(path, js);
  const mod = await import(pathToFileURL(path).href);
  const Comp = mod.default ?? Object.values(mod).find((v) => typeof v === 'function');
  if (!Comp) throw new Error('snippet exports no component');
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  // Let effects that wait a frame (scroll-panel bars, measured overlays)
  // settle, so the output is the same on every run.
  const settle = () => act(async () => new Promise((r) => setTimeout(r, 50)));
  await act(async () => root.render(createElement(Comp)));
  await settle();
  if (open) {
    const trigger = host.querySelector('button');
    if (trigger) {
      await act(async () => trigger.click());
      await settle();
    }
  }
  // The example, then whatever it portalled into <body>.
  const portals = [...document.body.children].filter((el) => el !== host);
  let html = host.innerHTML + portals.map((el) => el.outerHTML).join('');
  await act(async () => root.unmount());
  host.remove();
  for (const el of portals) el.remove();
  // Positions are measured at open time against a real trigger; jsdom has no
  // layout, so its zeros are not a design value.
  html = html
    .replace(/\b(top|left|inset-inline-start|inset-block-start): [^;"]+;? ?/g, '')
    .replace(/ class=""/g, '')
    .replace(/ style=""/g, '');
  // useId output is per-render noise; give it stable, readable ids. Some
  // components strip its punctuation first (pn_id_r4h, baps_r2o).
  const ids = new Map();
  html = html.replace(/_[Rr]_[0-9a-zA-Z]+_|[«:]r[0-9a-z]+[»:]|\b(?:pn_id_|baps_)r[0-9a-z]+(?=[_"\s])/g, (id) => {
    if (!ids.has(id)) ids.set(id, `baps-id-${ids.size + 1}`);
    return ids.get(id);
  });
  // data-baps-framework="react" stays: the partials key their framework-free
  // structure off it (no PrimeNG runtime CSS), which is a Custom page too.
  return html;
}

const NOTE =
  '<!-- Markup and styles only: opening, keyboard and focus need your own script. -->\n';

const pascal = (s) => s.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase());

let stale = 0;
let written = 0;
const report = [];
for (const dir of readdirSync(ROOT).sort()) {
  if (only.size && !only.has(dir)) continue;
  if (SKIP.has(dir)) continue;
  const file = join(ROOT, dir, `${dir}.snippets.ts`);
  if (!existsSync(file)) continue;
  const loaded = await load(file);
  if (!loaded) continue;
  const [, set] = loaded;
  const out = {};
  for (const [story, snip] of Object.entries(set)) {
    if (!snip || typeof snip.react !== 'string' || typeof snip.custom === 'string') continue;
    try {
      const html = await render(snip.react, OPEN_ON_CLICK.has(dir));
      const pretty = await prettier.format(html, { parser: 'html', printWidth: 100, htmlWhitespaceSensitivity: 'ignore' });
      out[story] = (snip.interactive ? NOTE : '') + pretty.trim();
    } catch (e) {
      report.push(`${dir}.${story}: ${(e?.message ?? String(e)).split('\n')[0] || e?.stack?.split('\n')[1]}`);
    }
  }
  const target = join(ROOT, dir, `${dir}.custom.generated.ts`);
  if (!Object.keys(out).length) continue;
  const name = `${pascal(dir).replace(/^./, (c) => c.toLowerCase())}CustomSnippets`;
  const body =
    `/* GENERATED by tools/gen-custom-snippets.mjs from the React blocks in\n` +
    `   ${dir}.snippets.ts. Do not edit: change the React block or the component,\n` +
    `   then run the script again. */\n\n` +
    `export const ${name}: Record<string, string> = {\n` +
    Object.entries(out)
      // Invisible characters (a zero-width strut, a no-break space) are
      // written as \u escapes: same string, but lint's no-irregular-whitespace
      // and a reviewer can see them.
      .map(([k, v]) => `  ${k}: \`${v.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/[\u00A0\u200B-\u200D\u2060\uFEFF]/g, (c) => `\\u${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`)}\`,`)
      .join('\n') +
    `\n};\n`;
  const prev = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (prev === body) continue;
  if (CHECK) {
    stale++;
    report.push(`${dir}: ${dir}.custom.generated.ts is stale`);
    continue;
  }
  writeFileSync(target, body);
  written++;
  console.log(`${dir}: ${Object.keys(out).length} example(s)`);
}

/* One module the docs blocks import: component folder -> story id part ->
   markup. Keyed by Storybook's id rather than the export name because that
   is what a docs block knows about the story it renders. */
if (!only.size || written) {
  const files = readdirSync(ROOT)
    .filter((d) => existsSync(join(ROOT, d, `${d}.custom.generated.ts`)))
    .sort();
  const names = files.map((d) => [d, `${pascal(d).replace(/^./, (c) => c.toLowerCase())}CustomSnippets`]);
  const agg =
    `/* GENERATED by tools/gen-custom-snippets.mjs. Do not edit. */\n` +
    names.map(([d, nm]) => `import { ${nm} } from '../components/${d}/${d}.custom.generated';`).join('\n') +
    `\n\n/** Storybook's id for a story export: startCase, then kebab. */\n` +
    `export const storyIdPart = (exportName: string): string =>\n` +
    `  exportName\n` +
    `    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')\n` +
    `    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')\n` +
    `    .replace(/([a-zA-Z])([0-9])/g, '$1 $2')\n` +
    `    .trim()\n` +
    `    .toLowerCase()\n` +
    `    .replace(/[^a-z0-9]+/g, '-');\n\n` +
    `const byId = (set: Record<string, string>) =>\n` +
    `  Object.fromEntries(Object.entries(set).map(([k, v]) => [storyIdPart(k), v]));\n\n` +
    `/** component folder -> story id part -> Custom markup */\n` +
    `export const GENERATED_CUSTOM: Record<string, Record<string, string>> = {\n` +
    names.map(([d, nm]) => `  '${d}': byId(${nm}),`).join('\n') +
    `\n};\n`;
  const aggPath = resolve('libs/ui-kit/src/lib/docs/custom-snippets.generated.ts');
  if (!existsSync(aggPath) || readFileSync(aggPath, 'utf8') !== agg) {
    if (CHECK) {
      stale++;
      report.push('custom-snippets.generated.ts is stale');
    } else writeFileSync(aggPath, agg);
  }
}

if (report.length) console.log(`\n${report.join('\n')}`);
if (CHECK && stale) process.exit(1);
console.log(`\n${written} file(s) written.`);
