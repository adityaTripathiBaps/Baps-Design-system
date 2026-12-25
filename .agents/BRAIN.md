# BRAIN — durable project knowledge

Canonical. Read with [`RULES.md`](RULES.md) at the start of every task.

Only things that stay true across tasks belong here. No logs, no command output,
no task chatter. Replace stale entries rather than appending to them.

Per-component status is **not** here — it lives in [`STATUS.md`](../STATUS.md)
and [`packages/ui-kit-react/STATUS.md`](../packages/ui-kit-react/STATUS.md).

---

## Shape — *2026-10-08*

```
libs/tokens/            Style Dictionary. Source JSON -> generated CSS + TS
libs/ui-kit/            Angular component library (standalone PrimeNG wrappers)
libs/migration-data/    Audit docs, v17 -> v21 component mapping
packages/ui-kit-react/  React port. No Angular, no PrimeNG, at runtime
apps/storybook-host/    Storybook 8.6 — this library's only UI surface
tools/                  Guards and generators (see Verify)
```

A **wrapper library, not an application**. Consuming apps resolve `@org/ui-kit`
and `@org/tokens` out of `dist/` through a `node_modules` symlink, so a change
is only real to a consumer once it reaches `dist/`.

---

## Architecture decisions — *2026-10-08*

**Component CSS lives in a partial, never in an inline `styles:` block.**
Angular compiles an inline block into the JS bundle, so `@org/ui-kit/styles`
never ships it and no non-Angular consumer can reach it. Every component uses
`styles/components/<name>/_<name>.scss` plus `styleUrls` and
`ViewEncapsulation.None`. `scripts/build-styles.mjs` discovers the directory by
name — there is no index to register in.

**The PrimeNG preset is the Angular render.** `_button.scss` and friends only
add a delta on top of the rules PrimeNG generates at runtime; they never set a
background on `.p-button`. So when a SCSS value and `theme/*.theme.ts` disagree,
the preset is what the user actually sees. Settled this way in commit
`4b1bd05`-era work on Sampark secondary.

**InputNumber uses kit-owned native spinner buttons for accessibility.**
PrimeNG v21 renders its built-in spinner buttons with `tabindex="-1"` and
`aria-hidden="true"`, so `BapsInputNumber` disables that button rendering and
provides two keyboard-reachable native buttons instead. Their visible glyphs
are the decorative 12px kit `plus` / `minus` icons; `aria-label="Increase
value"` and `aria-label="Decrease value"` provide the accessible names.
Measured in the `Brands` story on 2026-10-14, the button group exactly follows
the adjacent kit input: MyBKY is 36px high with the 99px input radius, Sampark
is 32px high with the 4px input radius. In both brands it is 32px wide, splits
into equal half-height buttons with zero padding and no gap, and keeps the 12px
icon. The custom buttons are therefore an accessibility substitution, not a
different non-colour treatment.

**Menu overlay carries brand on panelClass.**
The popup panel portals to `<body>`, so a host class binding never reaches it.
`BapsMenu` provides a `panelClass` getter forwarding `baps-ds-sampark` and
`baps-menu-sampark` directly onto PrimeNG's `.p-menu` container, matching the
pattern established by `popover` and `toast`.

**ConfirmDialog wraps BapsDialog with imperative service.**
`BapsConfirmDialog` is built on `baps-dialog` so it inherits the modal shell,
backdrop mask, focus trapping, focus restoration, and brand theming. It listens
to `BapsConfirmationService` through an internal callback channel, so the kit
does not expose an observable surface or need its own RxJS peer declaration. In
React, `BapsConfirmProvider` pairs with the `useConfirm()` hook to provide
promise-based confirmation resolution.

**Routes A / B / C.** A: a standalone `baps-*` partial written from tokens, with
a drift guard — raw markup works outside Angular. B: markup and style intent
only. C: Angular-only, because the design lives in PrimeNG's own DOM. Route is
decided by whether a partial can be written from tokens, **not** by reading the
current PrimeNG-shaped CSS.

**`ramp.ts` has no dependencies on purpose.** Its palette algorithm was
recovered by measurement and asserted identical to `@primeuix/themes`'
`palette()` across eleven colours at zero channel error, so the dependency was
removed rather than added.

**A per-component stylesheet is self-contained.** `@org/ui-kit/styles/x`
carries x plus everything x composes, so importing it alone renders x
correctly. users-dropdown.css is 120 kB because the component draws an avatar,
an icon, an input and menu items; datepicker.css is 164 kB because it builds on
select. The cost is duplication when a consumer imports several of these; the
bundle entry is unaffected, because Sass loads each module once per
compilation. Chosen deliberately on 2026-10-08 over trimming the `@use` lines,
which would have broken every consumer importing one file today. Documented in
`docs/snippet-setup.ts`.

*Next major:* revisit as peer imports — the per-component file would carry only
its own rules and name its dependencies, which is cleaner but is a breaking
change for those consumers.

**A React component that cannot be rendered in a test exports its logic.**
`BapsDrawer` always `createPortal`s into `document.body` — `appendTo: null`
falls back to it — so `renderToStaticMarkup` throws "document is not defined"
and Drawer, Dialog and Popover have no React tests at all. Rather than shim a
DOM or weaken the component, those components export the logic worth pinning
from their own module and the tests import it from the component file —
`getColumnConfigBuckets`, `getAvailableSortFields`, `getApplicableSortRows`,
`flattenTreeTableRows`. The module barrels are explicit for this reason, so a
test helper never becomes a supported API. Pagination set the
precedent with `getPaginationPages`. A jsdom test environment would fix the
whole class and is a new dependency, so it needs approval.

**React mirrors PrimeNG's class names, deliberately.** The canonical
stylesheets target them — table.css alone keys off 19 `.p-datatable-*`
selectors — so a React component that renamed them would render unstyled.
Measure the stylesheet before writing the markup.

**The React package forks nothing.** `copy-shared-styles.mjs` copies the
canonical `@org/ui-kit` CSS; there is no React-local design stylesheet, and
`verify-build.mjs` fails if Angular, PrimeNG or rxjs appears in the output.

**Table collapsible groups are an Angular projected-template contract.**
`BapsTable` keeps `collapsedGroupKeys` as controlled state and supplies
`collapsed` plus a stable `toggleGroup` callback to projected `groupheader`
templates. The consumer owns the native toggle button and its
`aria-expanded`; the wrapper suppresses only matching `body` templates so the
group header remains available to reopen. React has no approved grouping or
PrimeNG virtual-scroller contract, so GAP-01 does not create look-alike React
props with different semantics.

**Projected table headers use native drag markers, not PrimeNG's directive.**
`pReorderableColumn` injects its parent `Table`, so it throws NG0201 when the
header template is owned by a `BapsTable` consumer. With
`reorderableColumns=true`, put native `draggable="true"` only on movable
projected `<th>` elements. `BapsTable` handles the browser drag events and
emits the existing typed `colReorder` indices; the consumer remains responsible
for reordering its own column array. This preserves per-column opt-out without
adding another public input or weakening the element-injector rule.

---

## Things that mislead — *2026-10-08*

**Never run a Storybook build while the guard suite is running.** Both read and
write `dist/`, so the guard run becomes invalid — not merely slower. It does
not announce itself as a collision either: a guard mid-sweep sees files being
replaced underneath it and reports a component failure. Measured:
`check-brand-scope` died on `components-internalnavbar--docs` with
`TimeoutError: page.waitForSelector: Timeout 60000ms exceeded`, which reads
exactly like a broken page. Finish one, then start the other; a suite that
overlapped a build has to be re-run from the start.

**`className` does not reach a custom element in React.** Measured: `class` came
back `null` while an inline `style` landed fine. Set it with a ref callback —
and if the class depends on state, put that state in the dependency list, or the
class is written once on mount and never updates. Nothing errors either way.

**A gradient is `background-image`, so `background-color` cannot override it.**
MyBKY's primary button is a gradient. A brand scope that sets only
`background-color` leaves the MyBKY gradient painted on top at matching
specificity. Clear the image explicitly.

**`build-styles.mjs` writes to `dist/libs/ui-kit-stage`.** The publish step
copies stage → `dist/libs/ui-kit`. Running the style build alone updates nothing
a consumer reads.

**A bare page has no `box-sizing: border-box`.** Storybook supplies it and no
ui-kit partial does, so raw markup drifts by exactly one border width per
element until the reset is added. See `rules/app-shell-host-page.md`.

**Counting bare hex by line over-reports by roughly eight to one.** A first
pass found 237 "violations"; 176 were inside comments documenting Figma values,
36 were `var(--token, #fallback)` fallbacks that Prettier had split across
lines so a line-based regex could not see the `var(`, and 2 were nested
gradients. The real figure is ~30 declarations. Strip comments and collapse
newlines before matching.

**A flat-config `files` glob needs a `**` prefix.** Nx runs eslint from the
workspace root, so `files: ['fixtures/**/*.tsx']` in a package config matches
nothing. `ui-kit-react` carried a correct `enforce-module-boundaries` override
for its consumer fixtures that had never once applied — invisible because the
project had no lint target to run it.

**`git blame` on `.storybook/main.ts` or `toast.stories.ts` can land on merge
`d1e161c`.** That merge of `chore/storybook-noise` is not clean: on top of both
parents it reformats those two files with Prettier — line wraps and trailing
commas, no logic change, verified by diffing the merge against `f999d3a`. The
real changes are `25f17cd` (toast) and `f999d3a` (baseline list). The merge
message does not mention the reformat.

**A snippet is a backtick-delimited string.** A nested template literal inside
one ends it early and interpolates at build time. Use concatenation.
`tools/check-styles-literals.mjs` guards this.

**`control: false` deletes the arg before render** *(2026-12-09)*.
`@storybook/angular`'s cleanArgsDecorator keeps only args whose argType has a
truthy `control` or an action. The store still shows the arg, so it looks
wired; the template binds `undefined`, which beats the input default. Measured
on Dialog: `appendTo: 'body'` arrived undefined, PrimeNG fell back to `'self'`,
and on the Docs page the fixed mask stayed inside the transformed preview box
and the dialog opened clipped to ~86px. An unset `brand` arg does the same and
drops the component to MyBKY in the Sampark view. Hide a control with
`control: { disable: true }` (preview.ts `quietArgTypes` now rewrites both), and
overlay wrappers coalesce `appendTo ?? 'body'` so a consumer's undefined does
not leak either.

---

## Verify — *2026-10-08*

Run what the change touches. Check the **exit code**, not filtered output.

```bash
node tools/check-snippets.mjs              # snippet guard
node tools/check-styles-literals.mjs       # no backticks inside style literals
node tools/gen-component-status.mjs --check

pnpm nx run ui-kit:build
pnpm nx run ui-kit:lint
pnpm nx run ui-kit:test                    # worker limits are in jest.config.cts

pnpm nx run ui-kit-react:build             # includes typecheck
pnpm nx run ui-kit-react:test
pnpm nx run ui-kit-react:verify-consumers  # strict React + Next fixtures + purity

pnpm nx run storybook-host:typecheck
pnpm nx run storybook-host:build-storybook # minimizer parallel=1 in main.ts
```

The eleven browser guards no longer need a Storybook you started yourself:

```bash
node tools/with-storybook.mjs          # all eleven, against one server
node tools/with-storybook.mjs a11y-audit
pnpm nx run storybook-host:guards      # the same, for CI
```

It reuses a server already on `:4400` and leaves that one alone; it only
tears down one it started itself. All eleven pass as of 2026-10-09.

**Five of them were silently dead before that runner existed**, and this is
the thing to remember: not one was failing honestly. `check-tag-drift` and
`check-pagination-drift` crashed parsing snippets files that had been
refactored underneath them; `check-toggle-switch-drift` crashed on a Route B
component that has never had a Custom tab; `check-standalone` waited 120s for
a story renamed long ago. The rest exited 1 on a connection error, which reads
exactly like a finding.

**Two more reported findings and exited 0**, so the runner printed "ok" over
them: `check-standalone` (3 of 7 standalone) and `a11y-audit` (two CRITICAL
rules). Both now gate — check-standalone against a written
`STANDALONE_NOT_REQUIRED` list, a11y-audit against a `KNOWN` baseline whose
counts are ceilings meant to ratchet down. **Check what a guard actually
printed; an exit code from this suite was not evidence.**

**Memory.** Both suites used to die on a machine with little free RAM, and
NODE_OPTIONS does not reach worker threads, so raising the parent heap never
helped. Fixed at the source instead: `workerIdleMemoryLimit` + `maxWorkers` in
`libs/ui-kit/jest.config.cts`, and `parallel = 1` on the Storybook minimizer.
Neither hides a failure — a real test or compile error still fails.

---

## Known open issues — *re-measured 2026-12-04*

What is still open. Each line was measured against the working tree on
`feat/sampark-spm-parity` on 2026-12-04, uncommitted files included.

| # | Issue | Note |
|---|---|---|
| 4 | CI runs; browser guards red on Linux | `.github/workflows/ci.yml` runs on every push. Green on GitHub (2026-12-04): install, the four static guards, Angular + React tests, `verify-consumers`, Compodoc + `storybook-host:typecheck`. Lint red by design (#6). Browser guards: 10/16 pass; open findings below. Raw job logs need a sign-in, so failing steps run through `tools/ci-run.sh`, which posts the output as an annotation the public API serves. Fixes it took: pnpm 11 `allowBuilds` for `@swc/core`/`nx`; Compodoc before typecheck (`documentation.json` is gitignored); `tokens:typecheck` after `generate` (TS6305); React package built before the guards. |
| 4a | Browser-guard findings, CI runner 2026-12-04, measured locally 2026-12-17 | Local run on a fresh Storybook (`STORYBOOK_PORT=4410 STORYBOOK_URL=http://[::1]:4410 node tools/with-storybook.mjs`): 13 of 16 pass, including check-brand-scope (124/124, 0 leaks) and all four drift guards. **a11y-audit:** color-contrast 76 nodes (KNOWN ceiling 52, unchanged since 12-04), aria-valid-attr-value 11 (was 26), aria-allowed-attr 6, aria-required-parent 5 [critical] (was 20; SpeedDial only), and rules new since 12-04 from components added after it: aria-command-name + aria-prohibited-attr (Editor), button-name [critical] (Tree), aria-input-field-name (PickList), aria-required-attr [critical] (Splitter); also new, on a component that predates 12-04: aria-required-children [critical] (Stepper, Angular markup, unchanged by the 12-17 stepper commit, which touched React and SCSS only). **check-sampark-overlays:** select selected option bg `248,229,229` + bar 1, expected `246,245,245` + bar 0. **check-interactions:** 56/61; form-field focus (known), chips-input Remove (known order poisoning), input-number spinbutton "Attendance" not found, inputotp `expect(6).toBe(6)`, drawer Sampark overlay `expect(<div#pn_id_3_list>).toBeInTheDocument()`. A run against a Storybook that was up while files changed fails every story with "story never rendered": restart the server, do not read it as a regression. |
| 5 | Status table under-reports per-framework columns | `check-snippets.mjs --report` reads keys from object literals only, so files that build sets through a helper (`set(react, primeng)`: input-mask, knob, rating…) show `—` in the react/next/primeng columns. Coverage itself is complete: **463 of 463 examples, 74 of 74 components** (2026-12-04). |
| 6 | InputMask `keydown` output until the next major | `@Output() keydown` trips `@angular-eslint/no-output-native`. User chose deprecate-first (2026-12-04): `inputKeydown` added, `keydown` kept. Since 2026-12-17 a scoped eslint-disable on that line keeps `ui-kit:lint` at 0 errors; delete the output and the disable together in the next major. |
| 7 | Not re-measured 2026-12-04 | The form-field late-focus question and the Storybook build OOM below both need a browser or a full build, and were not re-run. Still open. |

**Closed by the 2026-12-04 re-measure:**

- **#1 bare hex.** Measured the same way as 2026-10-09: 167 SCSS files and
  inline `styles:` blocks, with comments, `--token:`/`$var:` definitions and
  nested `var(--token, #fallback)` excluded. Result: **2**, both the approved
  `.baps-tag--primary` exception. The old "~30" was counting fallbacks. The
  navbar menu-button literals are token *definitions*, so this count leaves
  them out; they are still open as a design question under *Open design decisions*.
- **#3 React tests.** Each of the 17 components listed on 2026-10-08 now has
  its own `tests/<name>.test.mjs`, and so does every folder in
  `src/lib/`. `form-field/` is covered per component (float-label,
  ifta-label, input-icon, input-text, key-filter, message, textarea);
  IconField is asserted in `float-label.test.mjs`.
- **#3b deleted Custom tabs.** `check-snippets.mjs` rule 2b now fails a
  Custom block that was in HEAD but is gone, unless the file gives a Route B
  reason. file-upload has its 2 back. breadcrumb and tabs give a Route B
  reason instead.
- **Stale branches.** The four listed under *Status* on 2026-10-08 no
  longer exist locally or on `origin`.
- **Snippet coverage.** The 11 missing snippets files and 39 missing
  entries are written (f24321f); confirm-popup got its docs page; 23 stories
  that no page rendered got sections, so `check-inventory` passes.
  `baps-button` has no `onClick` output, so `(onClick)` in snippets never
  fired: they bind `(click)` now.
- **ui-kit-react verify-consumers and lint.** Both were failing: strict
  `noUncheckedIndexedAccess` errors in input-mask/knob, regex escapes in
  key-filter, and listbox markers the shared `:is(...)` selectors had
  outgrown (85bfce3).
- **Eight of nine ui-kit/storybook-host lint errors** (7906179). The ninth
  is #6.
- **#2 Angular specs.** All 72 component folders now have a spec. The last
  one was `confirm-popup.component.spec.ts`, 6 tests: key/target routing,
  field mapping, close, unsubscribe on destroy, and the Sampark styleClass.
- **#3a Custom tab reasons.** All 65 snippet files now have either a Custom
  tab or a written reason. `editor` (Quill renders at runtime) and
  `input-otp` (cell behaviour) are Route B. `priority` is standalone and now
  has a Custom tab (Playground + Levels). The markup keeps the
  `<baps-priority>` tag because `_priority.scss` targets the element, not a
  class. It has a `check-standalone.mjs` case (`components-priority--levels`).

Closed 2026-10-08: react/react-dom mismatch (pinned to 19.2.7),
`ui-kit-react` lint target (added), Angular Jest OOM (worker limits),
Storybook build OOM (minimizer parallelism), `check-inventory` failure
(leading-underscore stories are not examples), per-component CSS duplication
(documented as self-contained rather than changed).

## Open design decisions — *2026-10-08*

Blocked on design, not on implementation. Never invent these.

- **The canonical React sheets and the Angular render disagree** (measured
  2026-12-18, Custom-tab batch 1). Batch 2 (18db1ed) wrote
  framework-free partials for badge, chip, divider, progress-bar, radio and
  checkbox, but Angular still takes its look from the PrimeNG preset and
  Storybook never loads those partials (`styles.scss` loads
  `badge-sampark` only). Replaying the live DOM on a page with only tokens and
  the kit bundle differs in design values, not just layout: badge radius 99px
  vs 50%, success rgb(64,191,132) vs rgb(76,175,80), Sampark badge blue vs
  red; chip icon colour and remove-icon size; radio/checkbox radius and
  border; progress-bar track 0px tall. **Decided 2026-12-21 (user): the
  Angular render is the design**; the React/Custom partials are to follow it
  and the six pages then drop `hideCustom`. Until that lands, those six pages set `hideCustom` with the measured
  reason in their snippet headers. skeleton and toggle-switch replay exactly
  and have Custom tabs with drift guards.
- **Storybook docs example frame: two Untitled UI values have no token**
  (*2026-12-21*). The docs restyle takes Untitled UI's example anatomy (tab
  row above, inset-ring preview frame, code block below) from
  `apps/storybook-host/src/_docs-shell.scss`, but two of its values have no
  token and are not applied:

  | reference value | closest token today | gap |
  | --- | --- | --- |
  | frame radius 20px | `--radius-mybky-md` 8px (largest non-pill) | no `lg`/`xl` radius step |
  | frame min-height 320px | `calc(var(--space-16) * 5)` | no sizing/dimension tokens at all |
  | page container 1280px (2026-12-24) | literal `1280px` on `.sbdocs-content` | no layout-width token |

  The frame uses `--radius-mybky-md`. The min-height is space-ramp arithmetic
  and the container is a literal until design decides whether these become
  tokens (and whether Sampark gets its own docs radius).
- **Featured icon: one contrast gap, one missing size step** (2026-12-21,
  `baps-featured-icon`). (a) Sampark has no warning step darker than
  `warning-80` #e08705: the icon measures 2.53:1 on `warning-10` (light
  theme) and 2.75:1 under white (dark theme), under the 3:1 a meaningful
  graphic needs. Every other severity passes in both brands and both
  schemes. (b) The space ramp has `--space-12` (3rem) and `--space-16` but
  no 3.5rem step, so the xl box is a literal. sm/md/lg use `--space-8/10/12`
  and the outline rings `--border-width-2`. Both gaps are marked in
  `_featured-icon.scss`; the docs page states (a).

- **An indeterminate progress bar still advertises a position.** PrimeNG puts
  `role="progressbar"` on the `<p-progressbar>` host and binds
  `attr.aria-valuenow` unconditionally, so axe reports `aria-allowed-attr`
  and `aria-valid-attr-value` on every indeterminate bar. Measured, neither
  lever in our wrapper works:

  | attempt | result |
  | --- | --- |
  | `[attr.aria-valuenow]="null"` on `<p-progressbar>` | PrimeNG's host binding wins; still `40` |
  | `[value]="undefined"` when indeterminate | renders `NaN` — worse |

  Fixing it needs either a PrimeNG change or imperative DOM surgery in
  `ngAfterViewChecked`, which is the kind of workaround that rots. A spec
  pins the current behaviour so the day PrimeNG fixes it, the test fails and
  says to delete itself.

  PrimeNG 21.2 also writes the non-existent `aria-level` attribute as a
  percentage on every determinate progress bar. Measured in the Table grouped
  story on 2026-10-20, axe reports both `aria-allowed-attr` and
  `aria-valid-attr-value` for each rendered bar even though its valid
  `role="progressbar"`, `aria-valuenow`, min, max and label are present. This is
  an upstream host binding, not a Table/collapse defect; do not raise the axe
  ceiling or hide it with a Table-specific workaround.

  `aria-progressbar-name` IS fixed: the wrapper gained an `ariaLabel` input
  (PrimeNG binds no name, and a template binding for an attribute PrimeNG
  does NOT bind does land). Adding the input was not enough on its own — the
  playground story binds `[ariaLabel]` and had no arg, so it rendered nameless
  until the arg was supplied too.

## Designer rulings — *2026-12-04*

The user is the designer and ruled on every item that was listed here. What
shipped, and what stays as it was:

| Item | Ruling | Where |
| --- | --- | --- |
| Link rest colour (AA fail) | Rest moves to the old hover step (MyBKY `primary-hover` 6.15:1, Sampark `primary-hover` 5.57:1). Hover goes one step darker plus underline, active keeps the darker step | `_link.scss` |
| Status links (AA fail) | New `color.*.success.text` / `warning.text` steps, same hue with lower lightness: MyBKY #248458 (4.65) / #9e691c (4.68), Sampark #07854b (4.70) / #a76404 (4.70). For text only; fills keep the Figma values. MyBKY was failing too (3.47 / 3.21) | `color.tokens.json`, `_link.scss` |
| Sampark progress bar default | Stays 8px. 4px only with `labelLayout` | no change |
| `--avatar-sampark-info-*` | info.10 / .40 / .60, the same values the Angular fallbacks already used | `component.tokens.json`, `_avatar.scss` |
| `--button-sampark-danger-*` | Primary maroon, which formalises what SPM dev ships. The preset keeps the `--color-sampark-primary-*` vars so the accent re-point still reaches it | tokens, `_button.scss` |
| `--button-sampark-warning-*` | warning.60 fill, hover/active warning.80, Mono/100 ink (9.59 / 6.69:1). Wired as preset `warn` + standalone `--warn` | tokens, `sampark.theme.ts`, `_button.scss` |
| Navbar menu button literals | `navbar.menuButton.background / hoverBackground / textColor`, same values | tokens, `_navbar.scss` |
| `--space-12`, `--space-16` | Added (48 / 64px). Chips-input slot uses `--space-16`. The 150px `--field-label-width` and the 200px menu `min-width` stay literal (layout, not spacing) | `spacing.tokens.json`, `_chips-input.scss` |
| 150ms motion | `--motion-duration-base` already exists (150ms) and is now used | `_chips-input.scss` |
| MyBKY dropdown shadow | `--shadow-mybky-dropdown` | `shadow.tokens.json`, `_menu.scss` |
| Submenu header 0.04em | `--font-letter-spacing-wide` | `typography.tokens.json`, `_menu.scss` |
| TreeSelect 2px line / radius | `--border-width-2`, `--radius-sampark-xs`. Indent stays `--space-5` | `spacing.tokens.json`, `_select-sampark.scss` |
| 13px (addon, chip, paginator, message) | No 13px step. Stays on the 12/14 scale | no change |
| Message 1440px breakpoint | No. The compact size applies at every width | no change |
| Sampark scrim, menu radius/shadow, accordion header, input icon | Kit/Figma values stay | no change |
| Drawer shadow, disabled input text, tree-select selected bg, disabled text button | Figma rulings are final. spm-ui's `styles.scss:17-27` override is for the spm-ui side to drop (spm-ui CSS freeze) | no kit change |
| MyBKY input-group + input-number | Integrated in both brands (the 2b1f628 scope is lifted for the input-number block only; `.w-auto` stays Sampark) | `_input-group.scss`, story |
| Sampark dark mode | Stays off. No Sampark dark palette for now | no change |
| Image avatar hover (2026-12-25) | Neutral grey lift (`--shadow-mybky-tooltip`), never the status colour glow | `avatar.component.ts`, `_avatar.scss` |
| MyBKY accordion + filters drawer (2026-12-25) | MyBKY Figma yY5bmcEifXbcCwhauoiy6Y 25317:119689: accordion header is a 40px pill (`--radius-mybky-pill`), count cell 40px on new token `--color-mybky-mono-alpha4` (Figma "Mono/20% Black" #2B2F320A), no divider, rows 36px. Supersedes an interim md (8px) pick made before the node was found. Sampark stays 4px/32px (node 17512:84432). Node 25317:119681: drawer header gap 12px (`--drawer-mybky-header-gap` = space-3), all four corners 32px (was flat on the anchored edge). Story: drawer MyBkyFilters | `_accordion.scss`, `_drawer.scss`, tokens |
| Checkbox vs Untitled UI (2026-12-25) | Untitled file zXcpCj6tGToI8RVYKsSZll page 1097:63638 (sm 16 / md 20, label 14/20 or 16/24, gap 8/12, hint under label, 4px focus ring). Taken: `hint` (aria-describedby) and `ariaLabel` on Angular + React, Base and "With label and hint" stories. Not taken: sizes stay BAPS 16/22 (BAPS Figma 13197:89044), checked box stays white with coloured border, focus ring stays the 2px hover ring with border change, Untitled purple never. MyBKY resting checkbox and radio border was #e4ecf1 (1.2:1, fails WCAG 1.4.11) in the shared scss against the preset Mono/60; now Mono/60. Indeterminate now sets the native property (PrimeNG drew the minus but SR read "not checked") | `checkbox.component.ts`, `_checkbox.scss`, `_radio.scss`, React checkbox |
| Checkbox card (2026-12-25) | New baps-checkbox-card (Angular + React) after Untitled zXcpCj6tGToI8RVYKsSZll page 122:3484 "Checkbox group item": native hidden input, whole card is its label, selected styling via :has(input:checked) so browser-unchecked radios restyle without a framework write. Types checkbox/radio, indicator leading (box/dot) or trailing (filled check circle), sizes sm 16 / md 22 control (BAPS checkbox sizes, not Untitled 20), media slot (icon input, bapsCardMedia, React media), default slot under the hint. Not taken: brand-tinted title/hint on select (hint drops under 4.5:1), Untitled 4px ring (kit 2px accent outline), Icon card and Payment icon as variants (built from slots). Card border is decorative; control border carries 1.4.11. Selected card flips the featured icon fill to the card surface, else it vanishes into the tint | checkbox-card.component.ts, _checkbox-card.scss, React checkbox-card |
| MyBKY terminal radius (2026-12-25) | The preset's 99px pill clipped text on the multi-line box; panel radius `--radius-mybky-md` | `_terminal.scss` |
| Portalled body copy (2026-12-25) | Drawer content and confirm-popup message take `--font-size-sm`, as the dialog does; they inherited the page's 16px | `_drawer*.scss`, `_confirm-popup.scss` |

Still open, upstream rather than design: the Angular indeterminate progress
bar (PrimeNG host binding), recorded above.


## Approved token exceptions — *2026-10-08*

- `var(--token, #fallback)` fallbacks. Defensive, not hardcoding.
- `0`, `100%`, `50%` and other technical values.
- 1px borders and hairlines.
- SVG `viewBox` and path data.
- **`.baps-tag--primary`'s `background-color` and `color` in
  `components/tag/_tag.scss`.** The only two bare hex left anywhere, and
  deliberate: they are baked to match the preset's own literals so the live
  component and the preset cannot disagree, with `check-tag-drift.mjs` as the
  thing that notices if they do. They become token references again when
  bucket B migrates tag off the preset literals. The reasoning is written
  above the rule itself.
- **Landing page fonts (`apps/storybook-host/static/landing/index.html`),
  approved by the user 2026-11-26.** Inter Tight, Instrument Serif and Geist
  Mono load from Google Fonts for that one marketing page only, with the kit's
  `--font-family-*` as fallbacks. No kit component, story or app uses them;
  colour, spacing, radius and motion there are still kit tokens.

**Measured 2026-10-09, over the whole styles tree and every component's inline
`styles:` block, with comments, `--token:` definitions and nested
`var(--token, #fallback)` fallbacks excluded: 2 bare hex, both the tag
exception above.** Earlier counts of "22 in `_input.scss`" and similar were
counting fallbacks, which this list has always permitted — there was never
anything there to fix. Worth re-measuring the same way before trusting any
future count.

---

## Status — *re-measured 2026-12-04*

Branches: only `main` and `feat/sampark-spm-parity`, local and on `origin`.
The four stale branches listed on 2026-10-08 and the screenshot stash are gone.

Counts, if they are useful as a tripwire rather than a source of truth:
`node tools/check-snippets.mjs --report` shows 74 components, all 74 with a
snippets file, **463 of 463 examples** covered (its per-framework columns
under-report, see open issue #5). **Angular 984/984 across 84 suites**
(`nx test ui-kit`). **React 193/193** (`nx test ui-kit-react`).

Component-level truth stays in the STATUS files.

## ChipsInput PrimeNG replacement — *2026-10-14*

PrimeNG 21.1.3 has no `primeng/chips` package export. PrimeNG removed Chips in
v18 and its migration guidance names AutoComplete with `multiple` enabled and
`typeahead` disabled as the replacement. The installed v21 AutoComplete owns
the required Enter, empty-input Backspace, separator and CVA behavior, while a
wrapper-owned sibling list renders every committed string through `baps-chip`.
The AutoComplete's duplicate internal chip nodes are presentation-hidden; its
input and value model remain the behavior source of truth.

PrimeNG does not label its multiple-value container, and its `listbox` / nested
`option` / `combobox` roles fail axe's nested-interactive rule. Wrapping this
control in a native `label` would also nest every chip remove action.
Use a visible label with an `id` and put the standard `aria-labelledby`
attribute on `baps-chips-input`. The wrapper forwards it to the combobox and
turns PrimeNG's containing list into a named non-interactive `group` after view
initialisation; this is internal a11y wiring, not an extra component input.
Chips are tracked by value so PrimeNG's hide-on-remove animation state cannot
be reused for the next visible chip.

The public Angular API remains the approved `placeholder`, `disabled`, `size`,
`brand`, `separator` and `string[]` CVA surface. React maps that same form value
contract to `value`/`onChange`; no blur-add, duplicate-policy, maximum-count,
ARIA-label or style escape-hatch API was approved or added.

**Recheck this on every PrimeNG upgrade.** The wrapper writes no key handling
of its own — searching `chips-input.component.ts` for `Backspace` finds
nothing, and that is correct rather than a gap. Empty-input Backspace,
Enter-to-commit and separator splitting all come from AutoComplete's own
value model, which still runs because its internal chip nodes are only
*presentation-hidden* (`.p-autocomplete-chip-item { display: none }`) rather
than removed from the DOM. A PrimeNG release that stops rendering those
nodes, or that changes where the key handling lives, silently removes
behaviour this wrapper never implemented.

Two tests guard it and are the thing that will fail first — keep them:
`chips-input.component.spec.ts` *"removes the final value with Backspace when
the input is empty"* and `tests/chips-input.test.mjs` *"removes the last value
with Backspace on empty input"*.

## Versioning and consumption decisions — *2026-10-15*

`docs/VERSIONING-AND-UPGRADE.md` is the single compatibility matrix and release
policy. The kit remains on 0.x until spm-ui integrates successfully. An
intentional default visual change is minor; a spec-alignment visual fix is
patch; removing or renaming a public API, CSS class or token is major.
Deprecate first, remove in the next major, and maintain `CHANGELOG.md` manually.
Supported consumers use the current Angular 21 / PrimeNG 21 line; older apps
take the upgrade-first route rather than a compatibility shim.

The legacy path keeps an application's wrapper APIs stable, upgrades its
framework/PrimeNG first, then swaps wrapper internals to the kit one component
family at a time with baseline screenshots and designer colour/contrast
sign-off.

`@org/tokens` stays a separate package. The current external delivery route is
matched tokens + kit tarballs; a private registry is a future team decision,
not current infrastructure. Source manifests retain `workspace:*` for local
development, while the build/pack path rewrites it to the exact token version.
Consumer setup and proof requirements live in
`docs/CONSUMER-INTEGRATION-GUIDE.md`.

## Open question — something focuses the form-field input late — *2026-10-15*

`components-form-controls--label-and-typing-interaction` fails at
`expect(<input#pg>).toHaveFocus()` and is documented as a known
pre-existing failure. It fails on `main` as well; no branch has touched
`form-field`.

**The unexplained part, measured:** roughly 9 seconds after the story
loads, **with no interaction at all**, `document.activeElement` is already
`INPUT#pg`. At play-function time it is not. Something focuses that input
later, and until it is identified the story cannot be fixed honestly.

Candidates, none confirmed:

- an `autofocus` somewhere in the Playground template or a directive,
- a Storybook manager or docs effect restoring focus to the preview,
- another story's play function reaching across (the guard now isolates
  each story in its own browser context, which did **not** change this),
- Angular restoring focus after a late change-detection pass.

Already ruled out by direct measurement, so do not re-test these:

| Hypothesis | Result |
| --- | --- |
| duplicate `id="pg"` | no — one input, one label, in both the iframe and manager views |
| broken label association | no — `for`/`id` match; `findByLabelText` resolves through it |
| `userEvent` synthetic click cannot focus via a label | no — dispatching the exact pointer/mouse sequence focuses `INPUT#pg` |
| input disabled or readonly | no — both false |
| tab order | the original `userEvent.tab()` assertion was impossible — the first five tabbables are buttons and anchors — and was replaced in `9221553` |

**It also poisons the story that runs after it.** Measured:
`chips-input--keyboard-interaction` passes when it runs BEFORE
form-controls and fails when it runs AFTER, in both orders, repeatedly. So
a single genuine failure here shows up as two, and the second one looks
like flakiness. When reading an interactions run, check what ran
immediately before a surprising failure.

## The Storybook build OOM is not closed — *2026-10-15*

*Closed 2026-10-08* above lists "Storybook build OOM (minimizer
parallelism)" as fixed. **It recurs.** Measured 2026-10-15 with 4.2 GB free
of 19.8 GB:

```
DataCloneError: Data cannot be cloned, out of memory.
Emitted 'error' event on Worker instance
```

It is a worker-thread failure, so `NODE_OPTIONS=--max-old-space-size=8192`
does not reach it — that flag still matters for the Angular Jest run, but
it will not save this build.

It is also **not a code error**, and reads like one: the log ends mid-way
through parsing component files with no TypeScript diagnostic. The same
build succeeded on an immediate retry with no source change.

Before any Storybook build:

1. Kill leftover guard processes — Playwright Chrome
   (`CommandLine -match 'ms-playwright|--headless'`) and any node still
   running `check-*`, `with-storybook` or `http-server`. **Never kill the
   developer's own Chrome**; match on the command line, not the image name.
2. Keep `NODE_OPTIONS=--max-old-space-size=8192` set.
3. If it fails this way anyway, retry once before looking for a cause.

A browser check against a stale `dist/storybook/storybook-host` is worse
than no check, so confirm the build actually exited 0 before serving it.
