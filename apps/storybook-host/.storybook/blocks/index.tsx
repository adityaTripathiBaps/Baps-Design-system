/**
 * Reusable documentation blocks for the component pages.
 *
 * Scope note: this file deliberately does NOT reimplement what addon-docs
 * already ships. `<Canvas>` already renders a bordered demo frame with a
 * show-code toggle and a copy button; `<ArgTypes>` already renders a props
 * table from the Angular metadata. Rebuilding either would mean maintaining a
 * worse copy, so PropsTable is a re-export and DemoCard/CodeBlock are thin
 * wrappers that add the parts addon-docs has no opinion about — a titled,
 * anchorable section and a filename header.
 *
 * Only three blocks here are genuinely new: ResourceTabs, TokensTable and
 * KeyboardTable.
 *
 * Every colour comes from the `--baps-docs-*` tier defined in
 * ../../src/_docs-shell.scss, so these blocks follow both the light/dark toggle
 * and the brand switcher without knowing either exists.
 */
import React, { useEffect, useState } from 'react';
import { Canvas, Controls, Source, useOf } from '@storybook/blocks';
import { CopyPrompt, INTERACTIVE_NOTE, setFramework, useFramework, useRegisterSnippets, type PromptFramework } from './prompt';
import { GENERATED_CUSTOM } from '../../../../libs/ui-kit/src/lib/docs/custom-snippets.generated';

/** Source only accepts the languages Prism is loaded for, so mirror its type. */
type SourceLanguage = React.ComponentProps<typeof Source>['language'];

/** Storybook's own props table. Re-exported so pages have one vocabulary. */
export { ArgTypes as PropsTable, Controls } from '@storybook/blocks';

const mono = "var(--font-family-mono, ui-monospace, 'JetBrains Mono', monospace)";

/* ── ResourceTabs ──────────────────────────────────────────────────────────
   PrimeNG splits Features / Theming / API / Passthrough across separate
   ROUTES. A Storybook docs page is a single scrolling document, so real tabs
   would mean hiding content the "On this page" nav still links to, and
   breaking in-page anchors. These are anchors styled as a tab strip: same
   affordance, no hidden content, and deep links keep working.

   A tab renders only if its target heading is actually on the page, so a
   component with no Theming section shows no dead tab. */
export const ResourceTabs = ({
  sections = ['Usage', 'Examples', 'Theming', 'API', 'Accessibility'],
}: {
  sections?: string[];
}) => {
  const [present, setPresent] = useState<string[]>([]);

  useEffect(() => {
    const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    // The headings are rendered by MDX in the same pass, so wait a frame.
    const id = requestAnimationFrame(() =>
      setPresent(sections.filter((s) => document.getElementById(slug(s)))),
    );
    return () => cancelAnimationFrame(id);
  }, [sections]);

  if (present.length < 2) return null;

  return (
    <nav
      aria-label="Sections on this page"
      style={{
        display: 'flex',
        gap: '0.25rem',
        flexWrap: 'wrap',
        borderBottom: '1px solid var(--baps-docs-divider)',
        margin: '0 0 1.5rem',
        paddingBottom: '0.5rem',
      }}
    >
      {present.map((s) => (
        <a
          key={s}
          href={`#${s.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          style={{
            padding: '0.35rem 0.75rem',
            borderRadius: '0.375rem',
            fontSize: '0.85rem',
            fontWeight: 500,
            textDecoration: 'none',
            color: 'var(--baps-docs-text)',
          }}
        >
          {s}
        </a>
      ))}
    </nav>
  );
};

/* The example's Copy prompt, in the card's header row beside Preview | Code.
   A component of its own because useOf cannot run conditionally, and only a
   card with `of` has a story to build a prompt from. */
const DemoCardPrompt = ({ of }: { of: unknown }) => {
  const resolved = useOf(of as never) as { type?: string; story?: { id: string } };
  return resolved.type === 'story' && resolved.story ? <CopyPrompt storyId={resolved.story.id} size="sm" /> : null;
};

/* ── DemoCard ──────────────────────────────────────────────────────────────
   One example, as on the Untitled UI docs: a header row (heading, one sentence
   of context, a Preview | Code segmented toggle) over one
   frame. Both panes stay mounted and the inactive one is `hidden`, so the
   Copy prompt registration in FrameworkTabs and the docs-preview guard see
   every example whichever pane is showing. `of` goes straight to Canvas. */
export const DemoCard = ({
  title,
  description,
  of,
  controls,
  snippets,
  hideCustom,
  centre,
  children,
}: {
  title: string;
  description?: string;
  of?: unknown;
  controls?: boolean;
  snippets?: SnippetSet;
  /** Passed to FrameworkTabs; see there. */
  hideCustom?: boolean;
  /** Centre a demo whose own layout fills the frame from the left (a
      padded wrapper, a grid, a column stack, a full-width component).
      Set per card, only where the stage measured off-centre and shrinking
      the story root to its content narrowed nothing. 'host' is for a
      root that is an inline element (a demo component's own host), where
      a width does nothing: it becomes a centring column instead. */
  centre?: boolean | 'host';
  /** With `of`, the description as MDX (inline markdown renders); without
      `of`, the card's own content. */
  children?: React.ReactNode;
}) => {
  const [pane, setPane] = useState<'preview' | 'code'>('preview');
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const hasCode = Boolean(of);

  return (
    <section
      className={
        centre === 'host'
          ? 'baps-example baps-example--centre-host'
          : centre
            ? 'baps-example baps-example--centre'
            : 'baps-example'
      }
      aria-labelledby={id}
    >
      <div className="baps-example__head">
        <div className="baps-example__title">
          <h3 id={id}>{title}</h3>
          {description ? <p>{description}</p> : null}
          {of && children ? <div className="baps-example__desc">{children}</div> : null}
        </div>
        {hasCode ? (
          <div className="baps-example__actions">
            <DemoCardPrompt of={of} />
            <div className="baps-segmented" role="group" aria-label={`${title} view`}>
              {(['preview', 'code'] as const).map((p) => (
                <button key={p} type="button" aria-pressed={pane === p} onClick={() => setPane(p)}>
                  {p === 'preview' ? 'Preview' : 'Code'}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      {of ? (
        <>
          <div className="baps-example__pane" hidden={pane !== 'preview'}>
            <Canvas of={of as never} sourceState="none" withToolbar={false} />
            {controls ? (
              <details className="baps-example__controls">
                <summary>Controls</summary>
                <Controls of={of as never} />
              </details>
            ) : null}
          </div>
          <div className="baps-example__pane" hidden={pane !== 'code'}>
            {snippets ? <FrameworkTabs of={of} snippets={snippets} hideCustom={hideCustom} /> : <Source of={of as never} />}
          </div>
        </>
      ) : (
        children
      )}
    </section>
  );
};

/* The header row CodeBlock and PackageManagerTabs share. _docs-shell.scss's
   [data-baps-codeblock] rules join it to the <Source> below and lift that
   source's Copy button into it. */
const codeHeader: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  /* Fixed rather than derived from the padding, because the Copy button
     is absolutely positioned against this same height. */
  minHeight: '2rem',
  fontFamily: mono,
  fontSize: '0.75rem',
  color: 'var(--baps-docs-muted)',
  background: 'var(--baps-docs-code-ground)',
  border: '1px solid var(--baps-docs-divider)',
  borderBottom: 'none',
  borderRadius: '0.5rem 0.5rem 0 0',
  padding: '0 0.75rem',
};

/* ── Steps ─────────────────────────────────────────────────────────────────
   Numbered setup steps, as on the Untitled UI installation page. An <ol>, so
   the numbering is real list semantics; _docs-shell.scss draws the number
   badge and the connecting rail. Each title is an h3 with an id, so the
   "On this page" list picks the steps up. */
export const Steps = ({ children }: { children: React.ReactNode }) => (
  <ol className="baps-docs-steps">{children}</ol>
);

export const Step = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <li>
    <h3 id={title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>{title}</h3>
    {children}
  </li>
);

/* ── PackageManagerTabs ────────────────────────────────────────────────────
   One install command in pnpm, npm and yarn spellings. The repository itself
   uses pnpm, so it is first and the default. Copy comes from <Source>'s own
   button, which CodeBlock's styles lift into the tab row. */
const PACKAGE_MANAGERS = [
  ['pnpm', 'pnpm add'],
  ['npm', 'npm install'],
  ['yarn', 'yarn add'],
] as const;

export const PackageManagerTabs = ({ packages }: { packages: string }) => {
  const [current, setCurrent] = useState(0);
  return (
    <div data-baps-codeblock style={{ margin: '0 0 1.25rem' }}>
      <div role="group" aria-label="Package manager" style={{ ...codeHeader, gap: 2, padding: '0 0.25rem' }}>
        {PACKAGE_MANAGERS.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={current === i}
            onClick={() => setCurrent(i)}
            style={{
              appearance: 'none',
              alignSelf: 'stretch',
              background: 'transparent',
              border: 'none',
              borderBottom: `2px solid ${current === i ? 'var(--baps-docs-heading)' : 'transparent'}`,
              color: current === i ? 'var(--baps-docs-heading)' : 'var(--baps-docs-muted)',
              font: 'inherit',
              fontWeight: current === i ? 'var(--font-weight-semibold, 600)' : 'var(--font-weight-medium, 500)',
              padding: '0 0.5rem',
              cursor: 'pointer',
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <Source code={`${PACKAGE_MANAGERS[current][1]} ${packages}`} language="bash" />
    </div>
  );
};

/* ── CodeBlock ─────────────────────────────────────────────────────────────
   Storybook's <Source> with a filename strip above it. The strip is what makes
   a snippet actionable — it says which file the code belongs in. */
export const CodeBlock = ({
  filename,
  code,
  // No default: Source only accepts the languages Prism is registered for, and
  // its union does not include the 'ts' shorthand. Callers pass 'typescript',
  // 'html', and so on.
  language,
}: {
  filename?: string;
  code: string;
  language?: SourceLanguage;
}) => (
  /* data-baps-codeblock is the handle _docs-shell.scss needs to treat the strip
     and the <Source> below it as one card: it closes the 25px addon-docs puts
     between them and lifts the source's own Copy button into this header row.
     A data attribute rather than a class because the inline styles here and the
     stylesheet there are already split that way. */
  <div data-baps-codeblock style={{ margin: '0 0 1.25rem' }}>
    {filename ? <div style={codeHeader}>{filename}</div> : null}
    <Source code={code} language={language} />
  </div>
);

const cell: React.CSSProperties = {
  padding: '0.5rem 0.75rem',
  borderBottom: '1px solid var(--baps-docs-divider)',
  textAlign: 'left',
  verticalAlign: 'top',
};

const Table = ({ head, children }: { head: string[]; children: React.ReactNode }) => (
  <div style={{ overflowX: 'auto', margin: '0 0 1.5rem' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
      <thead>
        <tr>
          {head.map((h) => (
            <th
              key={h}
              style={{
                ...cell,
                fontSize: '0.72rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--baps-docs-muted)',
                whiteSpace: 'nowrap',
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

const Swatch = ({ value }: { value?: string }) =>
  value ? (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: mono }}>
      <span
        aria-hidden="true"
        style={{
          width: '0.9rem',
          height: '0.9rem',
          borderRadius: '3px',
          background: value,
          boxShadow: 'inset 0 0 0 1px rgba(128,128,128,.45)',
          flex: 'none',
        }}
      />
      {value}
    </span>
  ) : (
    <span style={{ color: 'var(--baps-docs-muted)' }}>&mdash;</span>
  );

/* ── TokensTable ───────────────────────────────────────────────────────────
   The design tokens a component consumes, with both modes side by side. Shown
   together on purpose: a token whose dark column is empty is exactly the
   parity gap this documentation is meant to surface. */
export const TokensTable = ({
  tokens,
}: {
  tokens: { token: string; light?: string; dark?: string; description?: string }[];
}) => (
  <Table head={['Token', 'Light', 'Dark', 'What it controls']}>
    {tokens.map((t) => (
      <tr key={t.token}>
        <td style={{ ...cell, fontFamily: mono, whiteSpace: 'nowrap' }}>{t.token}</td>
        <td style={cell}>
          <Swatch value={t.light} />
        </td>
        <td style={cell}>
          <Swatch value={t.dark} />
        </td>
        <td style={cell}>{t.description ?? ''}</td>
      </tr>
    ))}
  </Table>
);

/* ── KeyboardTable ─────────────────────────────────────────────────────────
   Replaces the hand-written markdown tables, so every page presents keys the
   same way and a key renders as a <kbd> rather than backticked prose. */
export const KeyboardTable = ({ rows }: { rows: { key: string; action: string }[] }) => (
  <Table head={['Key', 'Function']}>
    {rows.map((r) => (
      <tr key={r.key}>
        <td style={{ ...cell, whiteSpace: 'nowrap' }}>
          {r.key.split(/\s*\+\s*/).map((k, i, all) => (
            <React.Fragment key={k}>
              <kbd
                style={{
                  fontFamily: mono,
                  fontSize: '0.78rem',
                  background: 'var(--baps-docs-code-ground)',
                  border: '1px solid var(--baps-docs-control)',
                  borderRadius: '4px',
                  padding: '0.1rem 0.4rem',
                }}
              >
                {k}
              </kbd>
              {i < all.length - 1 ? <span style={{ margin: '0 0.3rem' }}>+</span> : null}
            </React.Fragment>
          ))}
        </td>
        <td style={cell}>{r.action}</td>
      </tr>
    ))}
  </Table>
);

/* ── BrandOnly ─────────────────────────────────────────────────────────────
   One brand at a time, on docs pages.

   The sidebar filter in manager.tsx hides stories that do not belong to the
   selected brand. A docs page is not the sidebar: MDX mounts whatever
   `<Canvas of={…}>` it names, filter or no filter, so a Sampark-pinned example
   kept rendering on a MyBKY page — and, worse, the PROSE explaining it kept
   rendering too, leaving a paragraph about Sampark above a MyBKY canvas.

   Wrap both the prose and the canvas in one of these and the pair travels
   together:

       <BrandOnly brand="sampark">
         Text about the Sampark behaviour…
         <Canvas of={CheckboxStories.Sampark} />
       </BrandOnly>

   `brand="comparison"` is for content that shows BOTH brands side by side.
   It stays hidden until the "Show brand comparisons" toolbar toggle is on,
   matching how the sidebar treats `ds:comparison` stories.

   The switching itself is CSS, in preview-head.html — no JS, no globals
   subscription, and it reacts to the toolbar the moment the class on <body>
   changes. This component only marks the block. */
export const BrandOnly = ({
  brand,
  children,
}: {
  brand: 'mybky' | 'sampark' | 'comparison';
  children: React.ReactNode;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  // The CSS above hides the BLOCK. It cannot hide the block's entries in the
  // "On this page" list, because a `.toc-link` lives in a different branch of
  // the document from the heading it points at — there is no selector that
  // relates them. Left alone, a MyBKY page hid seven Sampark sections and then
  // listed all seven in its table of contents.
  //
  // So each block syncs its own entries: read the ids of the headings inside
  // it, find the `.toc-link` whose href matches, and hide that list item
  // exactly when the block itself is hidden. Keyed off the rendered display
  // value rather than the brand prop, so it stays correct no matter which rule
  // did the hiding.
  React.useEffect(() => {
    const sync = () => {
      const el = ref.current;
      if (!el) return;
      const hidden = getComputedStyle(el).display === 'none';
      el.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6').forEach((h) => {
        if (!h.id) return;
        const link = document.querySelector(`a.toc-link[href="#${CSS.escape(h.id)}"]`);
        const item = link?.closest('li');
        if (item instanceof HTMLElement) item.hidden = hidden;
      });
    };

    sync();
    // The toolbar switch re-renders the preview and re-toggles the brand class
    // on <body>/<html>; the table of contents is rendered by Storybook and may
    // arrive after this effect. Watching both covers the two orderings without
    // polling.
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-baps-comparison'] });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [brand]);

  return (
    <div ref={ref} data-brand={brand}>
      {children}
    </div>
  );
};

/* ── FrameworkTabs ─────────────────────────────────────────────────────────
   One use-case, four frameworks, one tab strip.

   The Custom tab is NOT authored. It renders Storybook's own source for the
   story, which means it stays correct for free: change the story and the
   snippet changes with it. The other three are written by hand in the
   component's `*.snippets.ts` and keyed by story export name — see
   `SnippetSet` below.

   Why hand-authored at all: decision D1 is a code-only viewer. There is no
   React build of this design system, so React/Next snippets are documentation
   of the intended markup, not generated output. `tools/check-snippets.mjs`
   guards the part that can be checked mechanically — that they use design-system
   classes and tokens rather than raw hex.

   Tab order runs least-familiar to most: a reader who came for React finds it
   first, and the two Angular flavours sit together at the end. */
/* INTERACTIVE_NOTE lives in prompt.tsx so the tab and the Copy prompt share
   one string; re-exported here for pages that import it from the blocks. */
export { INTERACTIVE_NOTE };

export type SnippetSet = {
  react?: string;
  next?: string;
  primeng?: string;
  /* The React and Next snippets reproduce the look, not the behaviour.
   *
   * An interactive component gets opening and closing, focus management, focus
   * trapping, positioning, keyboard navigation and state from Angular and
   * PrimeNG. CSS carries none of that across, so a reader who pastes the markup
   * gets something that looks right and does nothing.
   *
   * Setting this renders one shared sentence under the tab, and sends the same
   * sentence to the Copy prompt, so the warning cannot drift from page to page
   * the way a hand-written note on each would.
   * tools/check-snippets.mjs fails a set whose markup carries behaviour —
   * onClick, useState, aria-expanded, role="dialog" — without it. */
  interactive?: boolean;
  /* Overrides the Custom tab.
   *
   * Left unset (Card, Alert), the Custom tab renders Storybook's own source for
   * the story, which stays correct for free. That works because neither
   * component wraps PrimeNG: their live Angular markup IS copyable into a plain
   * HTML page.
   *
   * Button is the first component where it is not. `<baps-button>` renders
   * `<p-button>` inside it, so its live source pasted outside Angular is an
   * empty custom element — nothing to style, nothing to click. Such a component
   * supplies hand-written raw HTML here instead, and pairs it with a standalone
   * partial that styles it (see button.snippets.ts and _button.scss).
   *
   * An authored Custom tab loses the "correct for free" property, so it needs
   * its own guard: tools/check-button-drift.mjs renders both this markup and the
   * Angular component and diffs them property by property. */
  custom?: string;
};

const TAB_LABELS: Array<[PromptFramework, string]> = [
  ['react', 'React'],
  ['next', 'Next.js'],
  ['primeng', 'PrimeNG-Angular'],
  ['custom', 'Custom'],
];

const LANGUAGE: Record<string, SourceLanguage> = {
  react: 'jsx',
  next: 'jsx',
  primeng: 'html',
  custom: 'html',
};

/* What the Custom tab says where hideCustom is set: the framework-free
   stylesheet and the Angular render are not proven equal for this example. */
const CUSTOM_IN_REVIEW = `<!-- Custom HTML/CSS for this example is in parity review.
     The framework-free markup and stylesheet do not yet match the Angular
     render exactly, so none is published here. Use the PrimeNG (Angular) or
     React tab until it is. -->`;

export const FrameworkTabs = ({
  of,
  snippets: authored,
  hideCustom,
}: {
  of: unknown;
  snippets?: SnippetSet;
  /* The live Angular source is not copyable here. The tab shows the generated
     (or authored) Custom markup when there is one, else a parity-review note. Needed because the tab is otherwise unconditional, and its unset
     behaviour — render the live Angular source — is the WRONG fallback for a
     PrimeNG wrapper: `<baps-tag value="Grey" />` outside Angular is an empty
     custom element.

     The rule this encodes: a wrapper's colour is delivered by the PrimeNG
     preset, so a PrimeNG-free Custom tab is a second implementation of the
     same design, and two implementations drift. Until the token migration
     (bucket B) makes the preset unnecessary, wrappers get the three tabs that
     document intent and skip the one that claims to BE the component.

     Non-wrappers don't need this: their partial keys off the `baps-*` element
     selector and ships globally, so the live source IS copyable. */
  hideCustom?: boolean;
}) => {
  /* Registering here, not in DemoCard, is what makes the Copy prompt work for
     every example rather than most of them. It used to live in a sibling
     <RegisterSnippets> that only DemoCard rendered, so a page written as
     <Canvas> + <FrameworkTabs> — spinner's four examples, and others — showed
     the tab strip and handed the Copy prompt nothing, with no symptom on the
     page to say so. Both call sites end up here now, so the two cannot drift.

     useOf returns the resolved doc entry; a non-story target registers
     nothing, which is also what happens when snippets is undefined. */
  const resolved = useOf(of as never) as {
    type?: string;
    story?: { id: string; parameters?: { fileName?: string } };
  };
  /* An example with a React block and no authored Custom markup gets the
     markup its React block renders (tools/gen-custom-snippets.mjs; drift
     checked by tools/check-custom-drift.mjs). Authored markup always wins. */
  const snippets = React.useMemo(() => {
    if (!authored || authored.custom !== undefined || resolved.type !== 'story') return authored;
    const dir = resolved.story?.parameters?.fileName?.match(/components\/([^/]+)\/[^/]+\.stories\.ts$/)?.[1];
    const custom = dir ? GENERATED_CUSTOM[dir]?.[resolved.story?.id.split('--')[1] ?? ''] : undefined;
    return custom ? { ...authored, custom } : authored;
  }, [authored, resolved]);
  const registered = React.useMemo(
    () => snippets && { ...snippets, customIsSource: !hideCustom && !snippets.custom },
    [snippets, hideCustom],
  );
  useRegisterSnippets(resolved.type === 'story' ? resolved.story?.id : undefined, registered);

  /* The selected tab IS the Copy prompt's framework, shared page-wide: the
     React tab copies a React prompt, PrimeNG-Angular an Angular one, and a
     framework picked from a prompt menu selects that tab here. */
  const active = useFramework();
  const setActive = setFramework;
  // The Custom tab has no authored string to copy, so Copy reads the rendered
  // source out of the DOM — scoped to THIS strip. A document-wide query would
  // hand every strip on the page the first block on it.
  const wrap = React.useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // The Custom tab stays in the strip even with hideCustom: a missing tab
  // reads as a broken page, so it says why there is no markup instead.
  const available = TAB_LABELS.filter(([key]) =>
    key === 'custom' ? true : snippets?.[key as keyof SnippetSet],
  );
  // A use-case with no authored snippets is not a broken tab strip — it is a
  // use-case that has only its live Angular source, so show that alone rather
  // than a strip with one tab.
  // Falls back to the first tab that exists.
  const current = available.some(([k]) => k === active) ? active : (available[0]?.[0] ?? 'custom');
  // `null` means "render the live Angular source". An authored `custom` string
  // replaces it — for a PrimeNG wrapper the live source is not copyable.
  const code =
    current === 'custom'
      ? (snippets?.custom ?? (hideCustom ? CUSTOM_IN_REVIEW : null))
      : // `interactive` is a flag on the same object, never a tab’s code
        ((snippets?.[current as 'react' | 'next' | 'primeng' | 'custom'] as string | undefined) ?? '');

  useEffect(() => {
    if (!copied) return undefined;
    const id = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);

  if (available.length < 2) return <Source of={of as never} />;

  return (
    /* data-baps-framework-tabs: _docs-shell.scss pulls this block up under its
       preview frame and hides <Source>'s own Copy, since the strip has one. */
    <div ref={wrap} data-baps-framework-tabs style={{ margin: '0 0 1.5rem' }}>
      <div
        role="group"
        aria-label="Framework"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          borderBottom: '1px solid var(--baps-docs-divider)',
        }}
      >
        {available.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={current === key}
            onClick={() => setActive(key)}
            style={{
              appearance: 'none',
              background: 'transparent',
              border: 'none',
              // Neutral selected state: brand colour is kept for links and the
              // active nav item, as on the Untitled UI docs.
              borderBottom: `2px solid ${current === key ? 'var(--baps-docs-heading)' : 'transparent'}`,
              color: current === key ? 'var(--baps-docs-heading)' : 'var(--baps-docs-muted)',
              fontFamily: 'inherit',
              fontSize: 'var(--font-size-sm, 0.875rem)',
              fontWeight: current === key ? 'var(--font-weight-semibold, 600)' : 'var(--font-weight-medium, 500)',
              lineHeight: 1.2,
              padding: '0.5rem 0.75rem',
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => {
            const text = code ?? wrap.current?.querySelector('.docblock-source pre')?.textContent ?? '';
            void navigator.clipboard?.writeText(text).then(() => setCopied(true));
          }}
          style={{
            marginLeft: 'auto',
            appearance: 'none',
            background: 'transparent',
            border: '1px solid var(--baps-docs-divider)',
            borderRadius: 4,
            color: 'var(--baps-docs-muted)',
            font: `400 0.75rem/1.2 ${mono}`,
            padding: '0.3rem 0.6rem',
            cursor: 'pointer',
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {code === null ? (
        <Source of={of as never} />
      ) : (
        <Source code={code} language={LANGUAGE[current]} />
      )}
      {snippets?.interactive && (current === 'react' || current === 'next') && (
        <p
          style={{
            margin: '-0.5rem 0 0',
            padding: '0.5rem 0.75rem',
            borderRadius: 4,
            background: 'var(--baps-docs-note-bg, rgba(43, 47, 50, 0.04))',
            color: 'var(--baps-docs-muted)',
            font: `400 0.8125rem/1.4 ${mono}`,
          }}
        >
          {INTERACTIVE_NOTE}
        </p>
      )}
    </div>
  );
};
export * from './foundations';
// CopyPrompt, ComponentGallery, ThemePreview — see the header of showcase.tsx.
export * from './showcase';
// PageHeader, PageNav — see the header of page.tsx.
export * from './page';
