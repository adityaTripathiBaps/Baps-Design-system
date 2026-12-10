# BAPS Design System — React conversion status

Only real, reusable, typed components exported by `@org/ui-kit-react` count as
implemented. Documentation snippets do not count.

**Tracked total: 100 components — DONE: 70 — PARTIAL: 1 — NOT STARTED: 29 — BLOCKED: 0.**

Re-counted from source 2026-12-10: every Angular component folder in
`libs/ui-kit/src/lib/components` checked for a `packages/ui-kit-react/src/lib`
directory. The 2026-12-07 count (84) predates the 16 wrappers added since
(ButtonGroup through Carousel), listed below as NOT STARTED.

## Batch 2

**26 components — DONE: 25 — PARTIAL: 1.**

- DONE: Icon, Button, Avatar, AvatarGroup, Badge, OverlayBadge, Indicator, Tag,
  Alert, Card, Divider, Spinner, Skeleton, FloatLabel, IconField, InputIcon,
  Message, InputText, Textarea, Checkbox, Radio, Toggle Switch, Input Group,
  Segmented.
- PARTIAL: Link — the `color-contrast` blocker is fixed in the shared CSS by
  designer ruling 2026-12-04: rest is now MyBKY #4c6095 (6.15:1) / Sampark
  #b44141 (5.57:1), and success/warning links use new AA `text` steps. The
  ratios are computed, not yet axe-verified. Mark DONE after a clean
  `a11y-audit` run against Storybook.
- DONE (React) / open (Angular): Progress Bar. The REACT component is clean on
  all three findings and asserted in tests — its own markup omits
  `aria-value*` when indeterminate, which is the PrimeNG defect, and
  `aria-label` reaches the element carrying the role.
  The ANGULAR wrapper keeps two: `aria-allowed-attr` and
  `aria-valid-attr-value`, because PrimeNG binds `aria-valuenow` on its own
  host whatever the mode and neither wrapper lever overrides it.
  `aria-progressbar-name` is fixed on both, verified by a clean axe run.

## Batch 3

**14 components — DONE: 14.**

- DONE: Navbar, Internal Navbar, Toolbar, Breadcrumb, Tabs, Accordion, Stepper,
  Menu Item, Popover, Tooltip, Dialog, Drawer, Toast, Split Button.

## Batch 4

**15 components — DONE: 15.**

| Order | Component           | Status      |
| ----: | ------------------- | ----------- |
|     1 | Select              | DONE        |
|     2 | Multi Select        | DONE        |
|     3 | Listbox             | DONE        |
|     4 | Tree Select         | DONE        |
|     5 | Datepicker          | DONE        |
|     6 | Slider              | DONE        |
|     7 | Chip                | DONE        |
|     8 | Users Dropdown      | DONE        |
|     9 | File Upload         | DONE        |
|    10 | Pagination          | DONE        |
|    11 | Table               | DONE        |
|   11a | SortIcon            | DONE        |
|    12 | Table Column Config | DONE        |
|    13 | Table Sort Config   | DONE        |
|    14 | Tree Table          | DONE        |

## Gap-fill (feat/kit-gap-fill)

**4 components — DONE: 4.**

- DONE: InputNumber, Menu, ConfirmDialog, ChipsInput.

## PrimeNG coverage (feat/sampark-spm-parity)

**12 components — DONE: 12.**

- DONE: Rating, ToggleButton, Fieldset, Panel, Timeline, Knob, ScrollPanel,
  Splitter, IftaLabel, KeyFilter, InputMask, Password.

## Angular only — no React port

**29 components — NOT STARTED: 29.** Each has an Angular wrapper, spec,
story, docs page and snippets, but no React directory, export or test.

- NOT STARTED: AutoComplete, CascadeSelect, ColorPicker, ConfirmPopup,
  DataView, Editor, InputOtp, OrderList, OrgChart, PickList, SpeedDial, Tree,
  Priority.
- NOT STARTED (wrappers added 2026-12-07 – 12-10): Inplace, MeterGroup,
  BlockUI, ScrollTop, Image, ImageCompare, Terminal, ButtonGroup, Steps,
  TieredMenu, ContextMenu, Menubar, MegaMenu, PanelMenu, Dock, Carousel.

### Current verified checkpoint

- Select, Multi Select, Listbox, Tree Select, Datepicker, Slider, Chip, Users
  Dropdown, File Upload and Pagination are real typed exports with
  controlled/uncontrolled state where applicable, keyboard behavior, accessible
  semantics, shared BAPS CSS/tokens, portal overlays where applicable, both
  brands, and dark-mode scope.
- Pagination was listed NOT STARTED in both STATUS files while
  packages/ui-kit-react/src/lib/pagination/pagination.tsx already existed: 327
  lines, exporting BapsPagination, BapsPaginationProps, BapsPageEvent,
  getPaginationPages and formatPaginationReport, re-exported from src/index.ts
  and covered by a test asserting page truncation and accessible controls. The
  code was right and the status was stale; corrected here.
- React typecheck and ESLint pass: 0 errors, 7 pre-existing warnings.
- 165/165 React tests pass, across 58 per-component files.
- Strict React consumer and Next.js client/server fixtures pass.
- Angular build/typecheck and 765/765 Angular tests across 54 suites pass;
  every component family now carries a spec.
- Storybook host typecheck and static production build pass (8 GB Node heap;
  no memory failure).
- Snippet guard, style-literal guard, React build/style parity guard, and
  `git diff --check` pass.

## Explicitly out of scope

- `react-app-shell-sampark` migration has not started.
- App-local `Table.tsx` helpers have not been replaced.
- No Batch 3/4 Angular public API has been removed or renamed.
- This branch must not be pushed until the final Batch 4 review is approved.
