/**
 * AI "Copy prompt" — shared by every surface that offers one:
 *
 *   - every Canvas on every docs page, through Storybook's own
 *     `parameters.docs.canvas.additionalActions` (wired in preview.ts), so
 *     each example — Playground, Sizes, Shapes, Group… — copies a prompt
 *     carrying THAT example's code;
 *   - each card on Components › Overview (CopyPrompt, used by showcase.tsx).
 *
 * The example's code comes from, in order:
 *   1. the snippet Storybook's Angular sourceDecorator emits when the story
 *      renders (SNIPPET_RENDERED) — the exact text "Show code" displays, run
 *      through the same paste-ready transform preview.ts gives Show code;
 *   2. the story's authored `parameters.docs.source.code`;
 *   3. the story's own render output, for a story that has not rendered yet
 *      (a gallery card nobody has hovered).
 * React / Next.js / Custom markup comes from the page's SnippetSet, which
 * DemoCard registers per story.
 *
 * Kept free of the Foundations blocks and their token JSON so preview.ts can
 * import it without pulling those into the main bundle. It also avoids
 * react-dom: that is not a direct dependency of this workspace, so the one
 * floating menu (opened from a Canvas strip) is built with plain DOM.
 */
import React, { useEffect, useRef, useState } from 'react';
// Same generated file preview.ts hands to setCompodocJson, so webpack bundles
// it once. It gives each component's real selector and inputs, which keeps the
// prompt honest (`baps-toggleswitch`, not a guessed `baps-toggle-switch`).
import docJson from '../../../../documentation.json';

/* ── Compodoc lookup ───────────────────────────────────────────────────────
   Story ids are pinned per component (`components-toggleswitch`), and class
   names follow `Baps<Name>`, so the two meet once both are reduced to bare
   lowercase letters. The aliases cover the few pages named after the concept
   rather than the class. */
type DocInput = { name: string; type?: string };
type DocDeclaration = {
  name: string;
  selector?: string;
  inputsClass?: DocInput[];
  rawdescription?: string;
  description?: string;
};
const ALIASES: Record<string, string> = {
  pagination: 'paginator',
  accordion: 'accordionwrapper',
  stepper: 'stepperwrapper',
  input: 'inputtext',
};
const bare = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
const doc = docJson as {
  components?: DocDeclaration[];
  directives?: DocDeclaration[];
};
/* Directive-based pages (Tooltip, Tabs, Input, KeyFilter) document a
   directive, not a component: same API and description, but no element
   selector to write as `<tag />`. */
const describe = (c: DocDeclaration, directive = false) => ({
  key: bare(c.name.replace(/^Baps/, '')),
  className: c.name,
  // A selector list (`baps-picklist, baps-pick-list`) names one tag per
  // entry; the first is the one the docs write.
  selectors: (directive ? '' : (c.selector ?? ''))
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean),
  selector: directive ? undefined : c.selector?.split(',')[0].trim(),
  inputs: (c.inputsClass ?? []).map((i) => i.name),
  api: (c.inputsClass ?? []).map(
    (i) => `${i.name}: ${(i.type ?? 'unknown').replace(/\s+/g, ' ')}`,
  ),
  // The class's own doc comment, first paragraph only — the text compodoc
  // shows for it.
  about: (c.rawdescription ?? c.description ?? '')
    .replace(/<[^>]+>/g, '')
    .trim()
    .split(/\n\s*\n/)[0]
    ?.replace(/\s+/g, ' ')
    .slice(0, 400),
});
const components = (doc.components ?? []).map((c) => describe(c));
const directives = (doc.directives ?? []).map((c) => describe(c, true));
export const lookup = (idOrName: string) => {
  const key = bare(idOrName.replace(/^components-/, ''));
  const k = ALIASES[key] ?? key;
  return (
    components.find((c) => c.key === k) ?? directives.find((c) => c.key === k)
  );
};

/* Which classes a piece of markup needs in its `imports` array: every
   <baps-*> element by its component selector, and every attribute directive
   (bapsInputText, bapsTooltip…) by the attribute its selector names. */
const byElement = new Map(
  components.flatMap((c) =>
    c.selectors.map((sel) => [sel, c.className] as [string, string]),
  ),
);
const byAttribute = new Map(
  (doc.directives ?? []).flatMap((d) =>
    [...(d.selector ?? '').matchAll(/\[([\w-]+)\]/g)].map(
      (m) => [m[1].toLowerCase(), d.name] as [string, string],
    ),
  ),
);
export const importsFor = (code: string) => {
  const found = new Set<string>();
  for (const m of code.matchAll(/<(baps-[\w-]+)/g)) {
    // documentation.json is regenerated only when Storybook starts, so a
    // component added since has no entry yet; its class follows the tag.
    found.add(byElement.get(m[1]) ?? pascal(m[1]));
  }
  for (const [attr, cls] of byAttribute) {
    if (new RegExp(`\\s${attr}(\\s|=|>|/)`, 'i').test(code)) found.add(cls);
  }
  return [...found].sort();
};

/* PrimeNG elements the kit uses unwrapped (a baps directive or stylesheet on
   PrimeNG's own element: primeng-wrapper.md § When NOT to wrap). Tag →
   [module, class], read from primeng 21.1.3's own selectors. */
const PRIMENG: Record<string, [string, string]> = {
  'p-accordion': ['accordion', 'Accordion'],
  'p-accordion-panel': ['accordion', 'AccordionPanel'],
  'p-accordion-header': ['accordion', 'AccordionHeader'],
  'p-accordion-content': ['accordion', 'AccordionContent'],
  'p-tabs': ['tabs', 'Tabs'],
  'p-tablist': ['tabs', 'TabList'],
  'p-tab': ['tabs', 'Tab'],
  'p-tabpanels': ['tabs', 'TabPanels'],
  'p-tabpanel': ['tabs', 'TabPanel'],
  'p-stepper': ['stepper', 'Stepper'],
  'p-step-list': ['stepper', 'StepList'],
  'p-step': ['stepper', 'Step'],
  'p-step-panels': ['stepper', 'StepPanels'],
  'p-step-panel': ['stepper', 'StepPanel'],
  'p-select': ['select', 'Select'],
  'p-multiselect': ['multiselect', 'MultiSelect'],
  'p-inputgroup': ['inputgroup', 'InputGroup'],
  'p-inputgroup-addon': ['inputgroupaddon', 'InputGroupAddon'],
  'p-datepicker': ['datepicker', 'DatePicker'],
  'p-metergrouplabel': ['metergroup', 'MeterGroupLabel'],
  'p-button': ['button', 'Button'],
  'p-table': ['table', 'Table'],
};

/** PrimeNG classes the markup needs, grouped by module. */
export const primengImportsFor = (code: string) => {
  const byModule = new Map<string, Set<string>>();
  for (const m of code.matchAll(/<(p-[\w-]+)/g)) {
    const hit = PRIMENG[m[1]];
    if (hit)
      byModule.set(hit[0], (byModule.get(hit[0]) ?? new Set()).add(hit[1]));
  }
  return [...byModule]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mod, set]) => [mod, [...set].sort()] as const);
};

/* ── Prompt ────────────────────────────────────────────────────────────────
   Follows this Storybook's own component page, in the same order and words:
   the component's description, Setup (Getting Started › Installation), Usage
   (this example's code, as a standalone component), API (the inputs table),
   then the page's own Accessibility and When Not to Use sections, the rules,
   and what to ask before coding. The React / Next.js / Custom prompts follow
   the FrameworkTabs and *.snippets.ts approach: inputs become classes.

   SELF-CONTAINED ON PURPOSE. The prompt is pasted into an AI tool that cannot
   open this Storybook (localhost is the reader's own machine) or read this
   repository, so everything it needs travels inside the prompt. A docs link
   is added only when the Storybook is served from a real host.

   One prompt per framework, named exactly as FrameworkTabs names its tabs. */
export type PromptFramework = 'primeng' | 'custom' | 'react' | 'next';
export const PROMPT_FRAMEWORKS: Array<[PromptFramework, string]> = [
  ['primeng', 'PrimeNG-Angular'],
  ['custom', 'Custom'],
  ['react', 'React'],
  ['next', 'Next.js'],
];
const FRAMEWORK_LABEL = Object.fromEntries(PROMPT_FRAMEWORKS) as Record<
  PromptFramework,
  string
>;

/** Same shape as SnippetSet in index.tsx, restated to avoid an import cycle. */
export type PromptSnippets = {
  react?: string;
  next?: string;
  primeng?: string;
  custom?: string;
  interactive?: boolean;
  /** Set by FrameworkTabs: the page's Custom tab shows the live Angular
   *  source (a non-wrapper, so that markup works as plain HTML). */
  customIsSource?: boolean;
};

/**
 * One sentence, in one place, for every React and Next example whose component
 * gets its behaviour from Angular. Lives here (index.tsx re-exports it) so the
 * tab and the Copy prompt send the same words.
 */
export const INTERACTIVE_NOTE =
  'Markup and styles only — opening, keyboard and focus need a React implementation (not provided yet).';

export const storybookUrl = (path: string) => {
  // The docs page lives in the preview iframe; links should point at the
  // manager so they open with the sidebar.
  const origin = window.top?.location.origin ?? window.location.origin;
  return `${origin}/?path=${path}`;
};

/** A link an AI tool (or a teammate) could actually open: not this machine. */
const publicDocsUrl = (path?: string) => {
  if (!path) return undefined;
  const host = (window.top?.location.hostname ?? window.location.hostname)
    .toLowerCase()
    // An IPv6 host comes bracketed: `[::1]`.
    .replace(/^\[|\]$/g, '');
  const local =
    host === 'localhost' ||
    host === '::1' ||
    host.endsWith('.local') ||
    /^127\.|^0\.0\.0\.0$|^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(
      host,
    );
  return local ? undefined : storybookUrl(path);
};

const fence = (lang: string, code: string) => [
  '```' + lang,
  code.trim(),
  '```',
];
const words = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
const pascal = (s: string) =>
  words(s)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join('');
const kebab = (s: string) =>
  words(s)
    .map((w) => w.toLowerCase())
    .join('-');
const indent = (code: string, pad: string) =>
  code
    .trim()
    .split('\n')
    .map((l) => (l ? pad + l : l))
    .join('\n');

/* Template properties the example binds but does not define, e.g.
   [(ngModel)]="checked" — the generated component must declare them. */
const boundNames = (code: string) => {
  const names = new Set<string>();
  for (const m of code.matchAll(/\[\(?[\w.-]+\)?\]="([^"]*)"/g)) {
    // Identifiers in the binding expression, ignoring string literals and
    // member access (`user.name` needs `user`, not `name`).
    const expr = m[1].replace(/'[^']*'|`[^`]*`/g, ' ');
    for (const id of expr.matchAll(/(?<![.\w$])[A-Za-z_$][\w$]*/g))
      names.add(id[0]);
  }
  return [...names].filter(
    (n) =>
      !['true', 'false', 'null', 'undefined', 'this', '$event'].includes(n),
  );
};

/* A section of the docs page the example sits on, as plain text — the page's
   own Accessibility and When Not to Use sections, so the prompt says what the
   page says. Tables become "cell — cell" lines; canvases and code are skipped.
   Only read when the example belongs to the page being viewed. */
const pageSection = (
  storyId: string,
  id: string,
  max = 1500,
): string | undefined => {
  const pageId = new URLSearchParams(window.location.search).get('id') ?? '';
  if (pageId.split('--')[0] !== storyId.split('--')[0]) return undefined;
  const heading = document.getElementById(id);
  if (!heading || heading.tagName !== 'H2') return undefined;
  const out: string[] = [];
  for (
    let n = heading.nextElementSibling;
    n && n.tagName !== 'H2';
    n = n.nextElementSibling
  ) {
    const nodes = [n, ...Array.from(n.querySelectorAll('*'))].filter((el) =>
      el.matches('h3, h4, p, li, tr'),
    );
    for (const el of nodes) {
      if (el.closest('.docs-story, pre')) continue;
      if (el.matches('p') && el.closest('li')) continue;
      const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
      if (!text) continue;
      if (el.matches('h3, h4')) out.push(`${text}:`);
      else if (el.matches('li')) out.push(`- ${text}`);
      else if (el.matches('tr')) {
        // The header row once, as a legend for the rows under it.
        if (el.querySelector('th')) {
          out.push(
            `(${Array.from(el.children)
              .map((c) => (c.textContent ?? '').trim())
              .join(' — ')})`,
          );
          continue;
        }
        out.push(
          `- ${Array.from(el.children)
            .map((c) => (c.textContent ?? '').trim())
            .join(' — ')}`,
        );
      } else out.push(text);
    }
  }
  const text = out.join('\n').trim();
  return text
    ? text.length > max
      ? `${text.slice(0, max).trim()}…`
      : text
    : undefined;
};

/* Rules every prompt carries: the design system standard, condensed from
   .agents/rules/ — design-language, content-voice, styling-tokens,
   brand-theming and accessibility. A rule here that an example contradicts
   says so and names which wins, so the reader is never left to pick. */
const RULES = [
  '## Rules — the design system standard',
  '- Design tokens only (the --color-*, --space-*, --radius-* CSS variables). No hard-coded colour, spacing, radius, shadow, font size or duration. A token with a fallback, var(--token, value), is fine. The one exception is the html base rule in Setup.',
  "- Inline styles on the example's own wrapper (max-width, gap, padding) lay out the docs page. In the app, lay out with your own layout and --space-* tokens, not those literals.",
  '- One brand per app. MyBKY is the default and needs no class. A Sampark app sets class="baps-ds-sampark" on <html> (not on a subtree: overlays are appended to <body>) and never uses MyBKY presets, tokens or brand="mybky". Fix a wrong-brand colour with the root class or the brand input, never with app CSS.',
  '- Dark mode is the class baps-dark on <html>, never a media query.',
  '- Keep the native elements and ARIA the docs show: a button stays a <button>, disabled uses the disabled attribute. Every field has a label wired to it (a wrapping <label> or for/id). An icon-only button gets an aria-label saying what it does ("Configure fields", not "sliders icon"); a control with a visible label needs none.',
  '- Surfaces: hairline borders separate content. A card at rest has no shadow; use the kit card, not a hand-rolled panel. Shadows only on floating elements (menus, dialogs, toasts).',
  '- Motion: 120ms hover, 220ms transitions, easing cubic-bezier(0.16, 1, 0.3, 1). No bounce, no scale or shadow jump on hover, no auto-playing animation. No glassmorphism, no gradients in chrome.',
  "- Icons: a new icon is Lucide through the kit's icon component (stroke-width 1.75): 16px in dense tables, 20px in nav, 24px in tab bars, 32px in empty states. Where a component's icon input takes a PrimeIcons class (pi pi-*), as the example shows, keep that class: the kit ships both, and the example wins.",
  '- Copy: sentence case, no exclamation marks, no emoji. Dates day-first (25 April 2026), times 12-hour with a space (6:30 PM), currency with Indian grouping (₹ 2,100). An error says what is wrong ("This PAN already exists on record"), never "Something went wrong".',
  '- No Tailwind, no CSS-in-JS, no other UI library.',
];

const ASK = [
  '## Before writing code, ask me',
  '- What data or inputs will this receive?',
  '- Which brand does the screen run under: MyBKY (the default) or Sampark?',
  '- Which loading, empty and error states are needed?',
  '- Where in the app does it belong?',
];

/* The app's own base rules, outside Angular (snippet-setup.ts explains why
   both feature-settings lines matter), and the font file the kit's
   stylesheet pulls in. */
const BASE_CSS = [
  "- The base rules are the app's own; no kit stylesheet applies them. In the global stylesheet:",
  '```css',
  'html {',
  '  font-size: 16px;',
  '  font-family: var(--font-family);',
  '  font-feature-settings: var(--font-feature-settings);',
  '}',
  '*, ::before, ::after { box-sizing: border-box; }',
  'button, input, textarea, select { font-family: inherit; font-feature-settings: inherit; }',
  '```',
];

const ANGULAR_SETUP = [
  '## Setup (once per app — skip what is already there)',
  'From the design system docs, Getting Started › Installation.',
  '- Angular 21 (standalone components), PrimeNG 21.1.3, @primeuix/themes 2.0.3, primeicons 7.',
  '- @org/ui-kit gives the <baps-*> components and the MyBky / Sampark presets; @org/tokens gives tokens.css. Check how this app resolves @org/ui-kit (an npm dependency, or a path alias to the design system build). If it does not resolve, stop and ask me — do not recreate the components.',
  '```ts',
  '// app.config.ts',
  "import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';",
  "import { providePrimeNG } from 'primeng/config';",
  "import { MyBky } from '@org/ui-kit'; // a Sampark app: Sampark, and provideBapsBrand below",
  '',
  'providers: [',
  '  provideAnimationsAsync(), // not provideAnimations()',
  "  // Sampark app only: provideBapsBrand('sampark'), so every kit brand input defaults to Sampark.",
  '  providePrimeNG({',
  '    ripple: true,',
  '    theme: {',
  '      preset: MyBky,',
  "      options: { darkModeSelector: '.baps-dark', cssLayer: { name: 'primeng', order: 'theme, base, components, primeng, utilities, app-styles' } },",
  '    },',
  '  }),',
  ']',
  '```',
  '- Global styles: load tokens.css (from the @org/tokens build) and primeicons/primeicons.css, and set the rem baseline. Both rules are required; without the unlayered one everything renders at 87.5%:',
  '```scss',
  'html { font-size: 16px; }',
  '@layer app-styles { html { font-size: 14px; } }',
  '```',
];

export const buildPrompt = ({
  storyId,
  name,
  example,
  selector,
  api,
  about,
  code,
  snippets,
  docsPath,
  framework = 'primeng',
}: {
  storyId?: string;
  /** The component, e.g. "Avatar". */
  name: string;
  /** The example the reader copied from, e.g. "Sizes". */
  example?: string;
  selector?: string;
  /** Inputs with their types, from compodoc — the page's API table. */
  api?: string[];
  /** The component's own doc comment, first paragraph. */
  about?: string;
  /** That example's Angular markup, paste-ready. */
  code?: string;
  snippets?: PromptSnippets;
  docsPath?: string;
  framework?: PromptFramework;
}) => {
  const docs = publicDocsUrl(docsPath);
  const title = example ? `${name} — ${example}` : name;
  const slug = kebab(
    example && !/^(playground|default|basic)$/i.test(example)
      ? `${name} ${example}`
      : name,
  );
  const accessibility = storyId
    ? pageSection(storyId, 'accessibility')
    : undefined;
  const notFor = storyId
    ? pageSection(storyId, 'when-not-to-use', 900)
    : undefined;
  // A Brands example sets both brands side by side, which only the docs may.
  const shown = [
    code,
    snippets?.primeng,
    snippets?.react,
    snippets?.next,
    snippets?.custom,
  ].join('\n');
  const bothBrands =
    /brand[=:]\s*["'{]*mybky/.test(shown) &&
    /brand[=:]\s*["'{]*sampark/.test(shown);
  const pageNotes = [
    ...(bothBrands
      ? [
          '',
          'This example shows both brands side by side for comparison, which only the docs do. The app renders one brand: keep the half for the brand I name and drop the other.',
        ]
      : []),
    ...(accessibility ? ['', '## Accessibility', accessibility] : []),
    ...(notFor ? ['', '## When not to use', notFor] : []),
    // Both sections come from the Angular docs page.
    ...((accessibility || notFor) && framework !== 'primeng'
      ? [
          '',
          `The two sections above are from the Angular docs: <baps-*> tags and inputs such as ariaLabel are Angular names. ${framework === 'custom' ? 'In plain HTML they become the classes and attributes the markup above shows.' : 'Use the matching props of the component in this stack.'}`,
        ]
      : []),
  ];
  const head = [
    `# ${title}`,
    `BAPS Design System · ${FRAMEWORK_LABEL[framework]}`,
    ...(about ? ['', about] : []),
  ];
  let lines: string[];

  if (framework === 'primeng') {
    const markup = (
      snippets?.primeng ??
      code ??
      (selector ? `<${selector} />` : '')
    ).trim();
    const imports = importsFor(markup);
    const primeng = primengImportsFor(markup);
    const usesNgModel = /ngModel/.test(markup);
    const bound = boundNames(markup);
    const file = [
      "import { Component } from '@angular/core';",
      ...(usesNgModel ? ["import { FormsModule } from '@angular/forms';"] : []),
      ...(imports.length
        ? [`import { ${imports.join(', ')} } from '@org/ui-kit';`]
        : []),
      ...primeng.map(
        ([mod, classes]) =>
          `import { ${classes.join(', ')} } from 'primeng/${mod}';`,
      ),
      '',
      '@Component({',
      `  selector: 'app-${slug}',`,
      `  imports: [${[...(usesNgModel ? ['FormsModule'] : []), ...imports, ...primeng.flatMap(([, c]) => c)].join(', ')}],`,
      '  template: `',
      indent(markup, '    '),
      '  `,',
      '})',
      ...(bound.length
        ? [
            `export class ${pascal(slug)} {`,
            '  // The template binds these; replace with real values and types from your data.',
            ...bound.map((n) => `  ${n}: any;`),
            '}',
          ]
        : [`export class ${pascal(slug)} {}`]),
    ].join('\n');

    lines = [
      ...head,
      '',
      'Task: add this example to the Angular app, using the design system component — not a copy of it.',
      '',
      ...ANGULAR_SETUP,
      '',
      `## Usage — ${example ?? name}`,
      `A standalone component (for example src/app/components/${slug}/${slug}.component.ts). Every <baps-*> element, baps* directive and p-* element the template uses is in its imports array.`,
      ...fence('ts', file),
      ...(api?.length
        ? [
            '',
            '## API',
            `${name} inputs, from the component source:`,
            ...api.map((x) => `- ${x}`),
          ]
        : []),
      ...pageNotes,
      '',
      ...RULES,
      "- Use the <baps-*> wrapper wherever the kit has one; never swap one for its PrimeNG original. A few components are PrimeNG's own element styled by a baps directive or the kit stylesheet (Tabs, Accordion, Stepper): keep that p-* markup as the example writes it, imported from primeng/*.",
      "- Replace example image paths with the app's own assets.",
      '',
      ...ASK,
      ...(docs ? ['', `Docs: ${docs}`] : []),
    ];
  } else if (framework === 'custom') {
    const markup =
      snippets?.custom ?? (snippets?.customIsSource ? code : undefined);
    lines = [
      ...head,
      '',
      'Task: add this example to a page that does not use Angular (plain HTML and CSS).',
      '',
      '## Setup (once per page)',
      '- Load two stylesheets once: @org/tokens/css (the tokens) and @org/ui-kit/styles (the whole kit, with the Inter font).',
      `- Only this component: @org/ui-kit/styles/${kebab(name)} instead of the whole kit. It carries ${kebab(name)} and what it composes, but not the font, so the page supplies the typeface.`,
      '- A page with no bundler links the files from the installed packages: node_modules/@org/tokens/build/css/tokens.css and node_modules/@org/ui-kit/styles/index.css. If the packages are not installed, ask me for them — do not rewrite the stylesheets.',
      ...BASE_CSS,
      '- Linked directly, the stylesheet finds its fonts folder beside it. Through a bundler, the bundler must handle .ttf files.',
      '- Sampark page: class="baps-ds-sampark" on <html>.',
      '',
      ...(markup
        ? [
            `## Usage — ${example ?? name} (Custom, plain HTML)`,
            ...fence('html', markup),
            '',
            'Inputs become classes: each Angular input is written as the class it would have added (for example severity="primary" → class="baps-button--primary"). Keep the classes exactly as written.',
          ]
        : [
            `## Usage — ${example ?? name}`,
            `This example has no Custom (plain HTML) version, so ${name} needs Angular here. Tell me that and suggest the Angular version — do not recreate it.`,
            ...(code
              ? [
                  '',
                  'The Angular markup, for reference only:',
                  ...fence('html', code),
                ]
              : []),
          ]),
      ...pageNotes,
      '',
      ...RULES,
      '',
      ...ASK,
      ...(docs ? ['', `Docs: ${docs}`] : []),
    ];
  } else {
    const next = framework === 'next';
    const own = next ? snippets?.next : snippets?.react;
    const stack = next ? 'Next.js (App Router)' : 'React';
    const entry = next
      ? 'app/layout.tsx'
      : 'the app entry (for example src/main.tsx)';
    // A snippet that still styles plain markup from @org/ui-kit/styles (no
    // React component yet) carries its own setup comment; the package setup
    // would contradict it.
    const usesPackage = !own || own.includes('@org/ui-kit-react');
    lines = [
      ...head,
      '',
      `Task: add this example to a ${stack} app, using the design system's React package — not a copy of it.`,
      '',
      '## Setup (once per app — skip what is already there)',
      ...(usesPackage
        ? [
            '- @org/ui-kit-react gives the Baps* React components (no Angular, no PrimeNG at runtime); @org/tokens gives the tokens. If @org/ui-kit-react does not resolve in this app, stop and ask me — do not recreate the components or add another UI library.',
            `- In ${entry}:`,
            '```tsx',
            "import '@org/tokens/css';",
            "import '@org/ui-kit-react/styles';",
            '```',
            ...BASE_CSS,
            '- The kit stylesheet loads the Inter font from .ttf files, so the bundler must handle font files (Vite and Next do; esbuild needs a file loader for .ttf).',
          ]
        : [
            `- Follow the setup comment at the top of the code below, in ${entry}. If @org/tokens or @org/ui-kit does not resolve in this app, stop and ask me — do not rewrite the stylesheets.`,
          ]),
      `- Sampark app: the class baps-ds-sampark on <html>${next ? ' (className in app/layout.tsx)' : ' (in index.html)'}, and brand="sampark" on every Baps* component that takes a brand prop. Some props exist only for one brand, so the type checker enforces it.`,
      ...(next
        ? [
            "- Add 'use client' only to a module that supplies event handlers, state or effects.",
          ]
        : []),
      '',
      ...(own
        ? [
            `## Usage — ${example ?? name} (${FRAMEWORK_LABEL[framework]})`,
            ...fence('tsx', own),
            '',
            'Keep the imports, props and every className exactly as written. Do not add Tailwind or another UI library.',
            ...(usesPackage
              ? [
                  `For other variants, read the props in @org/ui-kit-react's type declarations (the Baps* component's .d.ts) — do not invent props or add classes.`,
                ]
              : []),
            ...(snippets?.interactive ? ['', `Note: ${INTERACTIVE_NOTE}`] : []),
          ]
        : [
            `## Usage — ${example ?? name}`,
            `This example has no ${FRAMEWORK_LABEL[framework]} code yet. Check whether @org/ui-kit-react exports Baps${pascal(name)}; if it does, use it with its own props. If it does not, tell me before building anything — do not recreate it with another UI library.`,
            ...(code
              ? [
                  '',
                  'The Angular markup, for reference only:',
                  ...fence('html', code),
                ]
              : []),
          ]),
      ...(!own && api?.length
        ? [
            '',
            '## API',
            `${name} inputs in the Angular component, for reference — check the React component's own props:`,
            ...api.map((x) => `- ${x}`),
          ]
        : []),
      ...pageNotes,
      '',
      ...RULES,
      '',
      ...ASK,
      ...(docs ? ['', `Docs: ${docs}`] : []),
    ];
  }

  // Drop the empty optional lines without leaving double blank lines.
  return lines
    .filter((l, i) => l !== '' || (i > 0 && lines[i - 1] !== ''))
    .join('\n')
    .trim();
};

export const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The docs iframe is not always granted clipboard-write; the textarea
    // route works without the permission.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
};

/* The chosen framework is remembered per viewer and shared by every prompt
   control on the page, so choosing React once makes every button copy a React
   prompt. localStorage can throw (private windows, blocked storage); the
   default then simply stands. */
const FRAMEWORK_KEY = 'baps-docs-prompt-framework';
const readFramework = (): PromptFramework => {
  try {
    const v = window.localStorage.getItem(FRAMEWORK_KEY);
    return PROMPT_FRAMEWORKS.some(([k]) => k === v)
      ? (v as PromptFramework)
      : 'primeng';
  } catch {
    return 'primeng';
  }
};
let currentFramework: PromptFramework | undefined;
const frameworkListeners = new Set<(f: PromptFramework) => void>();
const getFramework = () => (currentFramework ??= readFramework());
/** Also called by FrameworkTabs: picking a tab picks the prompt's framework,
 *  so the React tab copies a React prompt and the PrimeNG-Angular tab an
 *  Angular one. */
export const setFramework = (f: PromptFramework) => {
  currentFramework = f;
  try {
    window.localStorage.setItem(FRAMEWORK_KEY, f);
  } catch {
    /* not persisted; still applies for this page */
  }
  frameworkListeners.forEach((l) => l(f));
};
export const useFramework = () => {
  const [f, setF] = useState<PromptFramework>(getFramework);
  useEffect(() => {
    frameworkListeners.add(setF);
    return () => {
      frameworkListeners.delete(setF);
    };
  }, []);
  return f;
};

/* ── Example code registry ─────────────────────────────────────────────── */
type SourceTransform = (
  code: string,
  ctx: { args?: Record<string, unknown> },
) => string;
let transform: SourceTransform = (code) => code;
/** preview.ts hands over the same transform "Show code" uses. */
export const setSourceTransform = (fn: SourceTransform) => {
  transform = fn;
};

/* A story template written inside a template literal carries the story
   file's indentation on every line but the first. Strip the indent the later
   lines share, so the code reads as it would in an app. */
const dedent = (code: string) => {
  const lines = code.replace(/^\n+|\s+$/g, '').split('\n');
  const rest = lines.slice(1).filter((l) => l.trim());
  if (!rest.length) return lines.join('\n');
  const indent = Math.min(...rest.map((l) => l.match(/^[ \t]*/)![0].length));
  return [
    lines[0].trim(),
    ...lines
      .slice(1)
      .map((l) => l.slice(Math.min(indent, l.match(/^[ \t]*/)![0].length))),
  ].join('\n');
};

const sources = new Map<string, string>();
/** Called with every SNIPPET_RENDERED — from this page's channel (preview.ts)
 *  and from gallery previews (showcase.tsx). */
export const rememberSource = (
  id: string,
  source: string,
  args?: Record<string, unknown>,
) => {
  if (!id || typeof source !== 'string' || !source.trim()) return;
  try {
    sources.set(id, dedent(transform(source, { args })));
  } catch {
    sources.set(id, dedent(source));
  }
};

const snippetsById = new Map<string, PromptSnippets>();
export const registerSnippets = (storyId: string, snippets: PromptSnippets) => {
  snippetsById.set(storyId, snippets);
};

/* Every component's *.snippets.ts, read directly. Registration above only
   covers examples whose page renders FrameworkTabs; 22 pages have snippets
   for examples shown as a bare <Canvas>, and their React / Next.js prompts
   used to say "no React tab". Keyed `<component folder>/<bare export name>`:
   a story id ends in its export name kebab-cased, so both sides reduce to
   the same bare letters. webpack resolves require.context at build time; the
   cast only gives Node's `require` type the member webpack adds. */
type SnippetContext = {
  keys(): string[];
  (key: string): Record<string, unknown>;
};
const snippetFiles = (
  require as unknown as {
    context: (dir: string, deep: boolean, re: RegExp) => SnippetContext;
  }
).context(
  '../../../../libs/ui-kit/src/lib/components',
  true,
  /\.snippets\.ts$/,
);
const snippetsByFile = new Map<string, PromptSnippets>();
for (const file of snippetFiles.keys()) {
  const folder = file.split('/').at(-2);
  for (const record of Object.values(snippetFiles(file))) {
    if (!record || typeof record !== 'object') continue;
    for (const [exportName, set] of Object.entries(record)) {
      if (set && typeof set === 'object')
        snippetsByFile.set(
          `${folder}/${bare(exportName)}`,
          set as PromptSnippets,
        );
    }
  }
}
const fileSnippetsFor = (storyId: string, fileName?: string) => {
  const folder = fileName?.split('/').at(-2);
  const exportId = storyId.split('--')[1];
  return folder && exportId
    ? snippetsByFile.get(`${folder}/${bare(exportId)}`)
    : undefined;
};

/** The Storybook preview the docs page runs in. Typed loosely on purpose: this
 *  reads two long-stable members (loadStory, getStoryContext) and nothing
 *  else, and falls back quietly if either moves. */
type LooseStory = {
  id: string;
  name: string;
  title: string;
  component?: { ɵcmp?: { selectors?: unknown[][] } };
  parameters?: { fileName?: string; docs?: { source?: { code?: string } } };
  unboundStoryFn?: (ctx: unknown) => {
    template?: string;
    props?: Record<string, unknown>;
  };
};
type LooseStore = {
  loadStory: (o: { storyId: string }) => Promise<LooseStory>;
  getStoryContext: (s: LooseStory) => { args?: Record<string, unknown> };
};
const store = (): LooseStore | undefined =>
  (
    window as unknown as {
      __STORYBOOK_PREVIEW__?: { storyStoreValue?: LooseStore };
    }
  ).__STORYBOOK_PREVIEW__?.storyStoreValue;

/* A component-only story (no template) as markup: literal attributes for
   strings, bindings for numbers and booleans — the same shape the paste-ready
   transform produces. Objects and functions are left out. */
const fromComponent = (
  selector: string,
  props: Record<string, unknown> = {},
) => {
  const attrs = Object.entries(props)
    .filter(
      ([k, v]) =>
        v !== undefined &&
        v !== null &&
        k !== 'brand' &&
        typeof v !== 'function' &&
        typeof v !== 'object',
    )
    .map(([k, v]) =>
      typeof v === 'string' ? `${k}="${v}"` : `[${k}]="${String(v)}"`,
    );
  return attrs.length
    ? `<${selector} ${attrs.join(' ')} />`
    : `<${selector} />`;
};

export type ResolvedExample = {
  storyId: string;
  name: string;
  example?: string;
  selector?: string;
  inputs?: string[];
  api?: string[];
  about?: string;
  code?: string;
  snippets?: PromptSnippets;
  docsPath: string;
};

export const resolveExample = async (
  storyId: string,
): Promise<ResolvedExample> => {
  let story: LooseStory | undefined;
  try {
    story = await store()?.loadStory({ storyId });
  } catch {
    story = undefined;
  }
  const title = story?.title ?? '';
  const name =
    title.split('/').pop() ||
    storyId.split('--')[0].replace(/^components-/, '');
  const meta = lookup(name) ?? lookup(storyId.split('--')[0]);
  const cmpSelector = story?.component?.ɵcmp?.selectors?.[0]?.[0];
  const selector =
    (typeof cmpSelector === 'string' ? cmpSelector : undefined) ??
    meta?.selector;

  let code = sources.get(storyId) ?? story?.parameters?.docs?.source?.code;
  if (!code && story?.unboundStoryFn) {
    try {
      const ctx = store()!.getStoryContext(story);
      const out = story.unboundStoryFn(ctx) ?? {};
      const raw =
        out.template ??
        (selector ? fromComponent(selector, out.props ?? ctx.args) : undefined);
      if (raw) code = dedent(transform(raw, { args: ctx.args }));
    } catch {
      /* a render that needs the live story context; the prompt goes without code */
    }
  }

  return {
    storyId,
    name,
    example: story?.name,
    selector,
    inputs: meta?.inputs,
    api: meta?.api,
    about: meta?.about,
    code: code?.trim(),
    snippets:
      snippetsById.get(storyId) ??
      fileSnippetsFor(storyId, story?.parameters?.fileName),
    docsPath: `/docs/${storyId.split('--')[0]}--docs`,
  };
};

export const promptFor = async (
  storyId: string,
  framework: PromptFramework,
) => {
  const ex = await resolveExample(storyId);
  return buildPrompt({ ...ex, framework });
};

/* ── Status (Copied / Copy failed), per story ─────────────────────────── */
const statusListeners = new Map<string, Set<(s: string) => void>>();
const flash = (storyId: string, text: string) => {
  statusListeners.get(storyId)?.forEach((l) => l(text));
  window.setTimeout(
    () => statusListeners.get(storyId)?.forEach((l) => l('')),
    1600,
  );
};
const useStatus = (storyId: string | undefined) => {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!storyId) return undefined;
    const set = statusListeners.get(storyId) ?? new Set();
    set.add(setStatus);
    statusListeners.set(storyId, set);
    return () => {
      set.delete(setStatus);
    };
  }, [storyId]);
  return status;
};

const copyFor = async (storyId: string, what: PromptFramework | 'code') => {
  let text: string;
  if (what === 'code') {
    text = (await resolveExample(storyId)).code ?? '';
  } else {
    setFramework(what);
    text = await promptFor(storyId, what);
  }
  const ok = text ? await copy(text) : false;
  flash(storyId, ok ? 'Copied' : 'Copy failed');
};

const Check = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const ChevronDown = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/** The menu body, shared by CopyPrompt and the Canvas action. */
const PromptMenu = ({
  storyId,
  framework,
  onDone,
  style,
  floating,
}: {
  storyId: string;
  framework: PromptFramework;
  onDone: () => void;
  style?: React.CSSProperties;
  floating?: boolean;
}) => {
  const pick = (e: React.MouseEvent, what: PromptFramework | 'code') => {
    e.preventDefault();
    e.stopPropagation();
    onDone();
    void copyFor(storyId, what);
  };
  return (
    <div
      className={`baps-docs-prompt__menu${floating ? ' baps-docs-prompt__menu--floating' : ''}`}
      role="menu"
      style={style}
    >
      <span className="baps-docs-prompt__label">Copy prompt for</span>
      {PROMPT_FRAMEWORKS.map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="menuitemradio"
          aria-checked={framework === key}
          onClick={(e) => pick(e, key)}
        >
          <span>{label}</span>
          {framework === key ? <Check /> : null}
        </button>
      ))}
      <span className="baps-docs-prompt__divider" role="separator" />
      <button type="button" role="menuitem" onClick={(e) => pick(e, 'code')}>
        Copy code only
      </button>
    </div>
  );
};

/* ── CopyPrompt — the split button, for a gallery card ──────────────────── */
export const CopyPrompt = ({
  storyId,
  size = 'md',
}: {
  storyId: string;
  size?: 'sm' | 'md';
}) => {
  const framework = useFramework();
  const status = useStatus(storyId);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node))
        setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div ref={root} className={`baps-docs-prompt baps-docs-prompt--${size}`}>
      <button
        type="button"
        className="baps-docs-prompt__main"
        title={`Copy an AI prompt for this example (${FRAMEWORK_LABEL[framework]})`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void copyFor(storyId, framework);
        }}
      >
        <span aria-live="polite">{status || 'Copy prompt'}</span>
        {!status ? (
          <span className="baps-docs-prompt__fw">
            {FRAMEWORK_LABEL[framework]}
          </span>
        ) : null}
      </button>
      <button
        type="button"
        className="baps-docs-prompt__more"
        aria-label="Choose the framework for the prompt"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <ChevronDown />
      </button>
      {open ? (
        <PromptMenu
          storyId={storyId}
          framework={framework}
          onDone={() => setOpen(false)}
        />
      ) : null}
    </div>
  );
};

/* ── The Canvas action — one per example on every docs page ────────────────
   Registered in preview.ts as `parameters.docs.canvas.additionalActions`,
   which Storybook's Canvas renders in the strip beside "Show code". The
   action object is shared by every Canvas, so it finds its own story from the
   DOM: the inline story root is `#story--<id>` (blocks' storyBlockIdFromId). */
const storyIdFrom = (el: Element | null): string | undefined => {
  const root = el?.closest('.docs-story')?.querySelector('[id^="story--"]');
  return root?.id
    .replace(/^story--/, '')
    .replace(/-inner$/, '')
    .replace(/--primary$/, '');
};

let menuEl: HTMLDivElement | undefined;
const closeMenu = () => {
  menuEl?.remove();
  menuEl = undefined;
  document.removeEventListener('mousedown', onOutside, true);
  document.removeEventListener('keydown', onEsc, true);
};
const onOutside = (e: MouseEvent) => {
  if (menuEl && !menuEl.contains(e.target as Node)) closeMenu();
};
const onEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu();
};
const CHECK_SVG =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

/* Same markup and classes as <PromptMenu>, built with the DOM because it
   lives outside any React tree (the strip button cannot contain it). */
const openMenu = (anchor: HTMLElement, storyId: string) => {
  closeMenu();
  const current = getFramework();
  const el = document.createElement('div');
  el.className = 'baps-docs-prompt__menu baps-docs-prompt__menu--floating';
  el.setAttribute('role', 'menu');
  const label = document.createElement('span');
  label.className = 'baps-docs-prompt__label';
  label.textContent = 'Copy prompt for';
  el.appendChild(label);
  const item = (
    text: string,
    what: PromptFramework | 'code',
    role: string,
    checked?: boolean,
  ) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', role);
    if (role === 'menuitemradio')
      b.setAttribute('aria-checked', String(!!checked));
    const t = document.createElement('span');
    t.textContent = text;
    b.appendChild(t);
    if (checked) b.insertAdjacentHTML('beforeend', CHECK_SVG);
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
      void copyFor(storyId, what);
    });
    el.appendChild(b);
  };
  PROMPT_FRAMEWORKS.forEach(([key, text]) =>
    item(text, key, 'menuitemradio', key === current),
  );
  const sep = document.createElement('span');
  sep.className = 'baps-docs-prompt__divider';
  sep.setAttribute('role', 'separator');
  el.appendChild(sep);
  item('Copy code only', 'code', 'menuitem');

  const r = anchor.getBoundingClientRect();
  el.style.right = `${Math.max(8, window.innerWidth - r.right)}px`;
  // Inside .sbdocs-wrapper, so the docs-shell rules (all scoped there) apply.
  (document.querySelector('.sbdocs-wrapper') ?? document.body).appendChild(el);
  // Fixed, so it cannot scroll into view: near the bottom of the viewport it
  // opens above the button instead of below the fold.
  const below = r.bottom + 6;
  el.style.top = `${
    below + el.offsetHeight > window.innerHeight - 8
      ? Math.max(8, r.top - 6 - el.offsetHeight)
      : below
  }px`;
  menuEl = el;
  (el.querySelector('[aria-checked="true"]') as HTMLElement | null)?.focus();
  // Next tick, so the click that opened it does not close it.
  window.setTimeout(() => {
    document.addEventListener('mousedown', onOutside, true);
    document.addEventListener('keydown', onEsc, true);
  });
};

const CanvasPromptLabel = () => {
  const framework = useFramework();
  const ref = useRef<HTMLSpanElement>(null);
  const [storyId, setStoryId] = useState<string | undefined>(undefined);
  useEffect(() => setStoryId(storyIdFrom(ref.current)), []);
  const status = useStatus(storyId);
  return (
    <span ref={ref} className="baps-docs-canvas-prompt__inner">
      <span aria-live="polite">{status || 'Copy prompt'}</span>
      {!status ? (
        <span className="baps-docs-canvas-prompt__fw">
          {FRAMEWORK_LABEL[framework]}
        </span>
      ) : null}
      <span
        className="baps-docs-canvas-prompt__chevron"
        title="Choose the framework"
      >
        <ChevronDown />
      </span>
    </span>
  );
};

export const canvasPromptAction = {
  title: <CanvasPromptLabel />,
  className: 'baps-docs-canvas-prompt',
  onClick: (e: React.MouseEvent<HTMLElement>) => {
    const button = e.currentTarget as HTMLElement;
    const storyId = storyIdFrom(button);
    if (!storyId) return;
    // The chevron opens the framework menu; anywhere else copies straight
    // away with the remembered framework, like 21st.dev's split button.
    if ((e.target as Element).closest('.baps-docs-canvas-prompt__chevron'))
      openMenu(button, storyId);
    else void copyFor(storyId, getFramework());
  },
};

/* DemoCard renders this when it has snippets, so a React / Next.js / Custom
   prompt for that example carries the page's authored markup. */
export const useRegisterSnippets = (
  storyId: string | undefined,
  snippets: PromptSnippets | undefined,
) => {
  useEffect(() => {
    if (storyId && snippets) registerSnippets(storyId, snippets);
  }, [storyId, snippets]);
};
