# Untitled UI React vs BAPS kit — gap audit

Date: 2026-12-21. Source: https://www.untitledui.com/react/docs/introduction and
the component index at https://www.untitledui.com/react/components.
Kit side: `libs/ui-kit/src/lib/components` (91 folders), `patterns/`, `foundations/`.

Untitled UI React is MIT (open-source tier). PRO adds more application UI and the
full page examples. Its look is Tailwind v4 with a purple brand (#7F56D9). We take
**component coverage and docs-page anatomy** from it, never its brand colours:
every value stays a BAPS token (RULES.md: Design values).

**Caveat (2026-12-21):** ✓ means the component exists, not that its variants
match. Untitled UI variant parity has been checked only for Progress steps.
**Baseline:** the kit side was read on `feat/sampark-spm-parity`. `main` lacks
16 of those folders: block-ui, button-group, carousel, context-menu, dock,
image, image-compare, inplace, mega-menu, menubar, meter-group, panel-menu,
scroll-top, steps, terminal, tiered-menu.

Legend: ✓ covered · ~ partly covered · ✗ missing

## Base components

| Untitled UI | Kit | Note |
| --- | --- | --- |
| Avatars | ✓ avatar (+ group) | |
| Badge groups | ✗ | Pill badge + message text inline ("New · Read the changelog →") |
| Badges | ✓ badge, tag | |
| Button groups | ✓ button-group | |
| Buttons | ✓ button | |
| Checkboxes | ✓ checkbox | |
| Context menus | ✓ context-menu | |
| Credit cards | ✗ | Niche; skip unless a BAPS app needs payments |
| Dropdowns | ✓ menu, tiered-menu, users-dropdown | |
| Featured icons | ~ in progress (component tab, untracked) | Icon in tinted circle/square, sizes + colours. Used by empty states, modals, alerts |
| Illustrations | ✗ | Asset set, not a component |
| Inputs | ✓ form-field, input-group, input-mask | |
| Mobile app store buttons | ✗ | Marketing-only |
| Progress indicators | ~ progress-bar, meter-group, knob | No circular progress |
| QR codes | ✗ | Needs a dependency (approval) |
| Radio buttons | ✓ radio | |
| Radio groups | ~ radio, segmented | No selectable card-style radio group |
| Rating | ✓ rating | |
| Select / Multi-select | ✓ select, multi-select, autocomplete | |
| Sliders | ✓ slider | |
| Social buttons | ✗ | Marketing / login-only |
| Tags | ✓ tag, chip, chips-input | |
| Text editors | ✓ editor | |
| Textarea | ✓ form-field textarea | |
| Toggles | ✓ toggle-switch | |
| Tooltips | ✓ tooltip | |
| Utility buttons | ✓ button icon-only | |
| Verification code inputs | ✓ input-otp | |
| Video players | ✗ | Native `<video>` covers most needs |

## Application UI

| Untitled UI | Kit | Note |
| --- | --- | --- |
| Activity feeds | ~ timeline | No avatar + action + timestamp feed item |
| Activity gauges | ✗ | Radial progress rings |
| Alerts | ✓ alert, message | |
| Breadcrumbs | ✓ breadcrumb | |
| Calendars (event month/week view) | ✗ | datepicker is a picker, not an event calendar |
| Card headers | ✗ | Title + supporting text + actions row for a card |
| Carousels | ✓ carousel | |
| Code snippets | ✗ | Code block with copy button |
| Color pickers | ✓ color-picker | |
| Command menus (⌘K) | ✗ | |
| Content dividers | ✓ divider | |
| Date pickers | ✓ datepicker | |
| Empty states | ✗ | Only ad-hoc in data-management pattern |
| File uploaders | ✓ file-upload | |
| Filter bars | ~ toolbar + date-filter pattern | No component |
| Gradient pickers | ✗ | Niche |
| Header navigations | ✓ navbar, menubar, mega-menu | |
| Image pickers | ~ file-upload | |
| Inline CTAs | ✗ | |
| Line & bar / Pie / Radar charts | ✗ | `dashboard.mdx` states "no chart component in the kit"; `chart.js` 4.6.3 already in package.json, unused |
| Loading indicators | ✓ spinner, skeleton, block-ui | |
| Messaging (chat) | ✗ | |
| Metrics (stat cards) | ✗ | Dashboard pattern draws them ad hoc |
| Modals | ✓ dialog, confirm-dialog | |
| Notifications | ✓ toast | |
| Page headers | ✗ | Title + breadcrumb + actions + tabs |
| Paginations | ✓ pagination | |
| Progress steps | ~ stepper, steps | Horizontal only. Missing: description, vertical orientation, sm/md size, featured-icon type, connector toggle, and the Minimal / MinimalConnected / TextWithLine variants |
| Section headers / footers | ✗ | |
| Sidebar navigations | ~ panel-menu, internal-navbar | No app-shell sidebar component |
| Drawers | ✓ drawer | |
| Tables | ✓ table, tree-table, data-view | |
| Tabs | ✓ tabs | |
| Tree views | ✓ tree | |

Page examples (dashboards, settings, login, 404…) — kit has `patterns/` for
login, dashboard, CRUD form, data management; settings page and 404 are missing.
Marketing sections — out of scope for an internal-app kit.

## Recommended additions, by value

1. **Featured icon** — small, token-only, unblocks 2–4.
2. **Empty state** (featured icon + title + text + actions).
3. **Page header** (breadcrumb + title + description + actions).
4. **Metric / stat card** (+ card header).
5. **Charts** wrapper over existing `chart.js` (PrimeNG `p-chart`) — no new dependency.
6. **Badge group**, **Code snippet** (copy), **Command menu**, **Activity feed item**.
7. Lower: circular progress, card radio group, sidebar nav, event calendar.

Skip: credit cards, app-store/social buttons, QR (dependency), gradient picker,
video player, illustrations, marketing sections.

Each addition needs Angular + React + story + docs + tests per RULES.md, and any
missing token goes to BRAIN.md *Open design decisions*.

## Storybook docs-site design: what Untitled UI does differently

- Every example in a preview/code tab block: preview frame `radius 20px`, 1px
  inset ring, `min-height 320px`, generous padding; copy button on code.
- Install step as numbered Steps + package-manager tabs (pnpm/npm/yarn).
- Neutral page chrome, brand colour only on active nav + links.
- Sidebar grouped: Docs → Integrations → Base → Application → Examples.
- Class-based dark mode (`.dark-mode`), not OS-only.

Our Storybook already has a custom manager theme (`chrome-theme.ts`,
`manager.tsx`) and DemoCard/showcase blocks, so this is a restyle, not a rebuild.
