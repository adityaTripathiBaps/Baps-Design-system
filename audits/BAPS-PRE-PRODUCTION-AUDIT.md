# BAPS Design System — Pre-Production Audit

*2026-12-28 · branch `feat/untitled-ui-parity` @ `dec6c08` (plus 3 uncommitted files: `splitter.mdx`, `stepper.mdx`, `tiered-menu.component.ts`) · audit only, no source changed.*

**Audience:** design-system owners and engineers deciding whether the kit ships to production apps (MyBKY events-ui, Sampark spm-ui).

---

## 1. Executive summary

The kit is **broad, consistent and well-engineered at the surface**. It has 125 component pages, 1188 stories and Angular/React parity. Every story renders in both brands with **zero render errors and zero console errors** (2376 story×brand loads). Brand isolation is clean: 157/157 docs pages, 0 leaks. Lint, the type check and the static guards all pass.

It is **not production-ready on accessibility**. A full axe-core WCAG 2.2 AA sweep found violations in **85 of 136 story titles**, **8 distinct critical rules in 18 components**, and **1955 colour-contrast nodes**. The repo's own a11y gate passes ("no regressions"), but it scans **one story per component in one brand**. That is about 6% of what this audit scanned, and its ceilings already accept four critical rules. The most serious individual issues:

1. Sampark **primary buttons** use white 14px text on `#c96868`, which measures **3.71:1** (AA needs 4.5:1). MyBKY **warning buttons** measure **2.15–3.21:1**. axe cannot see the warning gradient, so no gate catches it.
2. **Image avatars have no text alternative**, and `baps-avatar` exposes no `alt`/`ariaLabel` input, so a consumer cannot fix it (WCAG 1.1.1).
3. **Form-field boundaries** are 1.20:1 (MyBKY) and 1.32:1 (Sampark) against white. The MyBKY focus border is 2.22:1 and the Sampark focus halo is near-white. This affects every text field, select and multiselect (WCAG 1.4.11).
4. **Sampark muted text** (`--color-sampark-mono-60`, `#9f9c9c`) is 2.72:1 on white. It is the single biggest contrast source (208 nodes).

Secondary themes:

- **Mobile responsiveness:** Date Picker range, Input OTP, Pick List, Stepper, Pagination bar and Users Dropdown overflow a 375px viewport.
- **Touch targets:** 28 components have targets under 24px.
- **API inconsistency:** three size vocabularies, 233 `any` lint warnings, mixed close-event names, and one component that defaults to Sampark.
- **Architecture drift:** 26 components keep CSS in inline `styles:` blocks, against the repo's own rule.
- **Documentation gaps:** 43 pages have no API section, 113 have no do's and don'ts, and 49 of 125 Overview cards show "No preview yet".

**Overall score: 61 / 100. Verdict: NOT READY FOR PRODUCTION.** Critical issues are unresolved (§14).

---

## 2. Overall score

| Category | Weight | Score | Evidence (short) |
|---|---:|---:|---|
| Design Foundations | 15 | **9** | 816 tokens, two brand ramps, motion and reduced-motion in place. No breakpoint tokens, no MyBKY z-index tokens, `radius-sampark-lg` (6px) < `md` (8px), 27 tokens read but never defined, 130 literal colours / 308 type / 308 spacing literals, three brand text/primary tokens fail AA |
| Component Completeness | 20 | **15** | 125 components, 99/100 React parity, rich variants. No `alt` on avatar, size vocabulary split, 3 overlay components not wrapped (Galleria, DynamicDialog, Scroller), Users Dropdown wrong brand default |
| Visual Quality | 15 | **11** | 0 render failures. Coherent in both brands at desktop. 51 components overflow at 320px and 29 at 375px (most story layout, 8 component-level). Overview page shows 49 empty cards |
| UX & Interaction | 15 | **9** | 73/78 interaction tests pass (5 failures open since 2026-12-17). Only 52 of 123 component folders have any interaction test. Escape/focus return verified on Dialog. 28 components have <24px targets |
| Accessibility | 15 | **4** | 18 components with critical axe rules, 1955 contrast nodes, primary buttons fail AA in both brands, form-field boundaries fail 1.4.11, gate under-samples |
| Technical Quality | 10 | **7** | Lint 0 errors, typecheck pass, static guards pass, 0 console errors. Unit tests 1339/1339 Angular + 447/447 React. 1219 `!important`, 26 inline `styles:` blocks, 1.5 MB `index.css`, Storybook dev server unstable |
| Documentation | 10 | **6** | Every component has a docs page with live examples and snippets (1085/1085). 43 have no API section, 113 have no do's and don'ts, 119 have no known-limitations section, stale known-gaps entries, stale Dialog note |
| **Total** | **100** | **61** | |

No points were given for anything not verified. See §10.4 and §17 for what was NOT VERIFIED.

---

## 3. Production readiness verdict

### **NOT READY FOR PRODUCTION**

Blocking: C-01 to C-05 (§14). Each is an accessibility failure that a consumer cannot work around. Several are token-level and need a designer ruling (brand primary, muted text, field border). Note that the designer has previously ruled to keep SPM/Figma colours (BRAIN *Designer rulings*). Those rulings make these **accepted WCAG failures, not passes**. If the release target is WCAG 2.2 AA, they block.

---

## 4. Summary table

| Metric | Result |
|---|---|
| Total components discovered | **125** component pages (29 atoms, 78 molecules, 18 organisms) + 9 patterns + 10 foundation pages + 4 guidelines + 3 docs pages + 2 getting-started pages. 148 `baps-*` selectors in code |
| Components audited | **125 / 125** (all stories, both brands, 6 widths, axe on all non-interaction stories) |
| Components passing | **26** (no render, console, axe or interaction failure, and an API section in the docs) |
| Components needing improvement | **99** (22 doc gaps only · 57 serious a11y · 17 critical a11y · 3 failing interaction tests) |
| Critical issues | **5** |
| High issues | **14** |
| Medium issues | **19** |
| Low issues | **11** |
| Overall score | **61 / 100** |
| Production ready | **No** |

---

## 5. Method and evidence

All evidence was produced on 2026-12-28 against a Storybook dev server started for this audit (port 4430, current working tree). The user's :4410 server was in a reload loop at the start: guard navigations repeated and then hit `ERR_CONNECTION_REFUSED`. It was not used.

| Check | What ran | Result |
|---|---|---|
| Inventory | `index.json` (1345 entries) | 125 component titles, 1188 stories, 157 docs |
| Render / console / responsive sweep | Playwright, every story × {MyBKY, Sampark}, widths 320/375/768/1024/1440/1920 | 2376 loads. 0 render failures (6 timeouts under load re-tested OK). 0 non-test console errors. Overflow and small-target data per story |
| Accessibility | axe-core, tags wcag2a/aa, 21a/aa, 22aa, every non-interaction story × 2 brands | 2220 runs, 4 run errors (Command Menu integrations stories) |
| Focus visibility | keyboard Tab, computed style + 2× crops | button, link, tabs, checkbox, radio, toggle, input, select, multiselect, datepicker |
| Escape / focus return | real keyboard on Dialog | Escape closes, focus returns to trigger (both brands) |
| Repo guards | `tools/with-storybook.mjs` (19 guards) | see §10 |
| Static | check-snippets, check-styles-literals, gen-component-status --check, check-inventory, audit-foundations | all exit 0 |
| Lint / types | `nx run ui-kit:lint`, `nx run storybook-host:typecheck` | 0 errors / 487 warnings; typecheck pass |
| Code scans | grep/AST-lite over `libs/ui-kit/src/lib` | `!important`, inline styles, `any`, undefined vars, size vocabularies, outputs |

Two commits landed while the audit ran (`3c7ea4b` 15:05, `dec6c08` 16:06). Every component they touch was re-scanned with axe after `dec6c08`: pick-list, tag, speed-dial, progress-bar, scroll-panel, badge-group, calendar, messaging, splitter, stepper. Results here reflect `dec6c08`. Only PickList changed (`aria-input-field-name` fixed).

---

## 6. Complete component inventory

Columns: *Variants* = story count plus variant families seen in story names. *States* = states the stories demonstrate. *Documentation* = sections present on the docs page. *MyBKY / Sampark* = worst axe impact or test failure measured in that brand. "OK" = no render error, no console error, no critical/serious axe finding. Every row was measured; nothing is NOT VERIFIED at the component level.

| Component | Category | Variants (stories) | States covered by stories | Documentation | MyBKY | Sampark | Status |
|---|---|---|---|---|---|---|---|
| App Store Badge | Atom | 6 stories; size, outline | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Avatar | Atom | 25 stories; size, variant, sampark | — | page; API, a11y, when-not | a11y critical: image-alt | a11y critical: image-alt | NEEDS WORK (a11y critical) |
| Badge Group | Atom | 7 stories; size | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Badge | Atom | 7 stories; size, variant, sampark | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Button | Atom | 18 stories; size, variant, icon, outline, sampark | disabled, loading | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| ButtonGroup | Atom | 12 stories; icon, outline, sampark | disabled | page; API, a11y | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Checkbox Card | Atom | 14 stories; size, icon | — | page; API, a11y, when-not, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Checkbox | Atom | 12 stories; size, sampark | disabled | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | OK | NEEDS WORK (a11y serious) |
| Chip | Atom | 6 stories; icon | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Credit Card | Atom | 18 stories; size, variant, dark | — | page; API, a11y, when-not | OK | OK | PASS |
| Divider | Atom | 11 stories; sampark | — | page; API, a11y, when-not, do/don't | a11y serious: color-contrast nested-interactive | a11y serious: color-contrast nested-interactive | NEEDS WORK (a11y serious) |
| Featured Icon | Atom | 7 stories; size, variant | — | page; API, a11y, when-not | OK | OK | PASS |
| Icon | Atom | 6 stories; size | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Illustration | Atom | 16 stories; — | — | page; API, a11y, when-not | OK | OK | PASS |
| Indicator | Atom | 6 stories; icon | — | page; API, a11y, when-not | OK | OK | PASS |
| Link | Atom | 5 stories; size, variant | disabled | page; API, a11y, when-not, do/don't, keyboard | OK | OK | PASS |
| Priority | Atom | 3 stories; — | — | page; examples only | OK | OK | PASS w/ doc gaps |
| Progress Bar | Atom | 7 stories; variant | — | page; API, a11y, when-not, do/don't | OK | OK | PASS |
| Progress Circle | Atom | 5 stories; size | — | page; API, a11y, when-not | OK | OK | PASS |
| QR Code | Atom | 6 stories; — | — | page; API, a11y, when-not | OK | OK | PASS |
| Radio | Atom | 8 stories; size, sampark | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Skeleton | Atom | 6 stories; — | — | page; API, a11y, when-not | OK | OK | PASS |
| Slider | Atom | 9 stories; size | disabled | page; API, a11y, when-not, keyboard | a11y critical: aria-required-attr | a11y critical: aria-required-attr | NEEDS WORK (a11y critical) |
| Social Button | Atom | 14 stories; size, icon, outline | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Spinner | Atom | 8 stories; size, variant | — | page; API, a11y, when-not | OK | OK | PASS |
| Tag | Atom | 17 stories; size, variant, icon, sampark | — | page; API, a11y, when-not, do/don't | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Toggle Switch | Atom | 12 stories; size, sampark | disabled, readonly | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Tooltip | Atom | 8 stories; variant, sampark | disabled | page; API, a11y, when-not, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Utility Button | Atom | 11 stories; size, outline, dark | disabled | page; API, a11y, when-not | OK | OK | PASS |
| Accordion | Molecule | 11 stories; sampark | disabled | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Activity Feed | Molecule | 7 stories; — | — | page; API, a11y, when-not | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Activity Gauge | Molecule | 5 stories; size | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Alert | Molecule | 22 stories; variant, outline, sampark | error | page; API, a11y, when-not, do/don't, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| AutoComplete | Molecule | 15 stories; size, icon | selected | page; a11y | OK | OK | PASS w/ doc gaps |
| Avatar Label Group | Molecule | 5 stories; size | selected | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Bar Chart | Molecule | 5 stories; — | — | page; API, a11y, when-not | OK | OK | PASS |
| BlockUI | Molecule | 5 stories; — | — | page; a11y, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Breadcrumb | Molecule | 10 stories; variant, icon, outline | — | page; API, a11y, when-not | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Card Header | Molecule | 5 stories; — | — | page; API, a11y, when-not | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Card | Molecule | 8 stories; — | selected | page; API, a11y, when-not, do/don't, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| CascadeSelect | Molecule | 9 stories; size | loading, selected | page; a11y, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Chips Input | Molecule | 7 stories; dark | disabled | page; API, a11y, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Code Snippet | Molecule | 7 stories; dark | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| ColorPicker | Molecule | 15 stories; — | disabled, selected | page; a11y, keyboard | OK | OK | PASS w/ doc gaps |
| Confirm Dialog | Molecule | 7 stories; sampark | — | page; API, a11y, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| ConfirmPopup | Molecule | 3 stories; — | — | page; a11y | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| ContextMenu | Molecule | 7 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| DataView | Molecule | 7 stories; — | loading, empty | page; a11y | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Date Picker | Molecule | 15 stories; icon, sampark | — | page; API, a11y, when-not, keyboard | a11y critical: label | a11y critical: label | NEEDS WORK (a11y critical) |
| Dock | Molecule | 5 stories; icon | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Editor | Molecule | 9 stories; size, sampark | — | page; do/don't, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Empty State | Molecule | 10 stories; size, icon | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Fieldset | Molecule | 4 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| File Upload | Molecule | 10 stories; size | disabled | page; API, a11y, when-not | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Gradient Picker | Molecule | 6 stories; — | disabled | page; API, a11y, when-not | OK | OK | PASS |
| IftaLabel | Molecule | 5 stories; — | error | page; a11y, when-not, do/don't | a11y serious: color-contrast aria-input-field-name | a11y serious: aria-input-field-name | NEEDS WORK (a11y serious) |
| Image Picker | Molecule | 8 stories; — | disabled | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Image | Molecule | 6 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| ImageCompare | Molecule | 5 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Inline CTA | Molecule | 8 stories; — | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Inplace | Molecule | 6 stories; — | — | page; a11y, keyboard | OK | OK | PASS w/ doc gaps |
| Input Group | Molecule | 19 stories; outline, sampark | error | page; API, a11y, when-not, keyboard | a11y critical: label | a11y critical: label | NEEDS WORK (a11y critical) |
| Input Number | Molecule | 18 stories; size, icon | disabled, error, readonly | page; API, a11y, keyboard | interaction test fails | interaction test fails | FAIL |
| Input OTP | Molecule | 8 stories; size, variant, sampark | disabled, error | page; examples only | OK | OK | PASS w/ doc gaps |
| Input | Molecule | 25 stories; size, icon, outline, sampark | disabled, error | page; a11y, when-not, do/don't | a11y critical: label | interaction test fails; a11y critical: label | FAIL |
| InputMask | Molecule | 14 stories; size | disabled, error, selected | page; a11y | OK | OK | PASS w/ doc gaps |
| KeyFilter | Molecule | 5 stories; — | — | page; a11y, when-not, do/don't | OK | OK | PASS w/ doc gaps |
| Knob | Molecule | 13 stories; size | disabled, selected, readonly | page; a11y | OK | OK | PASS w/ doc gaps |
| Line Chart | Molecule | 6 stories; — | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Listbox | Molecule | 15 stories; — | disabled, error, empty | page; a11y, when-not, keyboard | a11y critical: label aria-required-parent | a11y critical: label aria-required-parent | NEEDS WORK (a11y critical) |
| Menu Item | Molecule | 6 stories; variant | — | page; a11y, when-not | a11y critical: aria-required-parent label | a11y critical: aria-required-parent label | NEEDS WORK (a11y critical) |
| Menu | Molecule | 19 stories; icon, outline, sampark | — | page; API, a11y, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| MeterGroup | Molecule | 9 stories; icon | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Metric | Molecule | 7 stories; icon | — | page; API, a11y, when-not | OK | OK | PASS |
| Multi Select | Molecule | 16 stories; size, icon, sampark | disabled | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| OrderList | Molecule | 5 stories; — | — | page; a11y | a11y serious: scrollable-region-focusable | a11y serious: scrollable-region-focusable | NEEDS WORK (a11y serious) |
| OrgChart | Molecule | 5 stories; — | — | page; a11y | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Pagination | Molecule | 24 stories; — | — | page; API, a11y, when-not, keyboard | a11y serious: target-size | a11y serious: target-size | NEEDS WORK (a11y serious) |
| Panel | Molecule | 4 stories; — | — | page; a11y | a11y critical: button-name | a11y critical: button-name | NEEDS WORK (a11y critical) |
| PanelMenu | Molecule | 5 stories; — | — | page; a11y | a11y serious: list | a11y serious: list | NEEDS WORK (a11y serious) |
| Password | Molecule | 15 stories; size, icon | disabled, error, selected | page; a11y | OK | OK | PASS w/ doc gaps |
| PickList | Molecule | 3 stories; — | — | page; a11y | a11y critical: aria-valid-attr-value | a11y critical: aria-valid-attr-value | NEEDS WORK (a11y critical) |
| Pie Chart | Molecule | 5 stories; size | — | page; API, a11y, when-not | OK | OK | PASS |
| Popover | Molecule | 5 stories; — | — | page; API, a11y, when-not, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Radar Chart | Molecule | 4 stories; — | — | page; API, a11y, when-not | OK | OK | PASS |
| Rating | Molecule | 11 stories; variant | disabled, selected, readonly | page; a11y | OK | OK | PASS w/ doc gaps |
| ScrollPanel | Molecule | 4 stories; — | — | page; a11y, keyboard | a11y serious: scrollable-region-focusable | a11y serious: scrollable-region-focusable | NEEDS WORK (a11y serious) |
| ScrollTop | Molecule | 5 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Section Footer | Molecule | 5 stories; — | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Section Header | Molecule | 6 stories; — | — | page; API, a11y, when-not | a11y critical: aria-valid-attr-value | a11y critical: aria-valid-attr-value | NEEDS WORK (a11y critical) |
| Segmented | Molecule | 9 stories; — | disabled | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Select | Molecule | 17 stories; size, icon | disabled, loading | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Sidebar Card | Molecule | 13 stories; — | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| SpeedDial | Molecule | 9 stories; — | — | page; a11y | a11y critical: aria-required-parent button-name | a11y critical: aria-required-parent button-name | NEEDS WORK (a11y critical) |
| Split Button | Molecule | 6 stories; — | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Splitter | Molecule | 5 stories; size | — | page; a11y | a11y critical: aria-allowed-attr aria-required-attr | a11y critical: aria-allowed-attr aria-required-attr | NEEDS WORK (a11y critical) |
| Steps | Molecule | 5 stories; — | selected | page; a11y | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Tabs | Molecule | 8 stories; size | disabled | page; API, a11y, when-not, do/don't | a11y critical: aria-valid-attr-value | a11y critical: aria-valid-attr-value | NEEDS WORK (a11y critical) |
| Terminal | Molecule | 4 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| TieredMenu | Molecule | 5 stories; — | — | page; a11y | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Timeline | Molecule | 6 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Toast | Molecule | 14 stories; icon | error | page; API, a11y, when-not | a11y critical: image-alt | a11y critical: image-alt | NEEDS WORK (a11y critical) |
| ToggleButton | Molecule | 8 stories; size | disabled, error, selected | page; a11y | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Tree Select | Molecule | 8 stories; size | disabled | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Tree | Molecule | 10 stories; size | — | page; a11y | a11y critical: button-name label | a11y critical: button-name label | NEEDS WORK (a11y critical) |
| Users Dropdown | Molecule | 8 stories; — | — | page; API, a11y, when-not, keyboard | a11y critical: aria-required-children aria-required-parent | a11y critical: aria-required-children aria-required-parent | NEEDS WORK (a11y critical) |
| Video Player | Molecule | 6 stories; — | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Calendar | Organism | 9 stories; — | — | page; API, a11y, when-not, keyboard | a11y serious: target-size | a11y serious: color-contrast target-size | NEEDS WORK (a11y serious) |
| Carousel | Organism | 7 stories; — | — | page; a11y | a11y serious: target-size | a11y serious: target-size | NEEDS WORK (a11y serious) |
| Command Menu | Organism | 14 stories; variant | empty | page; a11y | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Dialog | Organism | 15 stories; — | — | page; API, a11y, when-not, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Drawer | Organism | 11 stories; sampark | — | page; API, a11y, when-not, keyboard | interaction test fails | interaction test fails | FAIL |
| Filter Bar | Organism | 8 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Internal Navbar | Organism | 16 stories; sampark | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| MegaMenu | Organism | 6 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Menubar | Organism | 4 stories; — | — | page; a11y | OK | OK | PASS w/ doc gaps |
| Messaging | Organism | 16 stories; outline | — | page; API, a11y, when-not, keyboard | OK | OK | PASS |
| Navbar | Organism | 12 stories; variant, outline, sampark | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Page Header | Organism | 7 stories; — | — | page; API, a11y, when-not | a11y critical: aria-valid-attr-value | a11y critical: aria-valid-attr-value | NEEDS WORK (a11y critical) |
| Stepper | Organism | 11 stories; sampark | selected | page; API, a11y, when-not, keyboard | a11y critical: aria-required-children | a11y critical: aria-required-children | NEEDS WORK (a11y critical) |
| Table Column Config | Organism | 5 stories; — | — | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Table Sort Config | Organism | 6 stories; — | empty | page; API, a11y, when-not, keyboard | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Table | Organism | 35 stories; variant, sampark | loading, empty | page; API, a11y, when-not, do/don't | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Toolbar | Organism | 4 stories; sampark | — | page; API, a11y, when-not | a11y serious: color-contrast | a11y serious: color-contrast | NEEDS WORK (a11y serious) |
| Tree Table | Organism | 4 stories; — | loading, empty | page; API, a11y, when-not, keyboard | OK | a11y serious: color-contrast | NEEDS WORK (a11y serious) |

**Patterns** (9): App shell, CRUD form, Dashboard, Data management, Data table listing (docs only), Date filter, Delete confirmation, Login, Single-brand project setup (docs only). All render in both brands. axe serious `color-contrast` on Data management (92 nodes), Date filter (20), Dashboard (15), Login (9). `aria-dialog-name` on Delete confirmation (repo gate). Dashboard at 375px: the bar-chart month labels collide ("MayJunJul").

**Foundations** (10 pages + 4 audit pages): Design Tokens, Colour, Typography, Spacing, Grid & Layout, Borders & Radius, Shadows, Icons, Motion, Theme Preview. Typography `foundations`/`type-scale` overflow at 320px (table 330px). Icons `in-context` nav items are 20px tall. **The Foundations/Audit/Overview snapshot is stale:** regenerating it gives a 596+/268− line diff from the committed `audit.snapshot.json`. The diff was discarded; the file is unchanged.

---

## 7. Foundation audit

### 7.1 Colour and semantic tokens

| Finding | Evidence |
|---|---|
| Sampark primary `--color-sampark-primary-60` `#c96868` carries white button text at **3.71:1** | `libs/tokens/build/css/tokens.css:57`; computed on `components-button--all-variants` (Sampark Primary/Danger bg `rgb(201,104,104)`, fg white, 14px/400). axe: 163 nodes "#ffffff on #c96868 3.7:1" |
| MyBKY primary gradient light stop `#5f78b8` = **4.32:1** with white; warning gradient **2.15→3.21:1**; danger **3.81→5.87:1** | computed from `linear-gradient(135deg, …)` on the same story. axe skips gradients, so no repo gate sees this |
| MyBKY ghost/link primary text `#5f78b8` on white **4.31:1** | axe 35 nodes (Button, ButtonGroup, Alert, Code Snippet) |
| Sampark muted text `--color-sampark-mono-60` `#9f9c9c` **2.72:1** on white, 2.54:1 on `#f8f7f7` | `tokens.css:66`; axe 208 + 64 nodes |
| Sampark status text on tint: success-80 `#089152` on `#e8fcf0` 3.78:1, warning-80 `#e08705` on `#fef4e6` 2.52:1 | axe (Tag, Checkbox Card, Card, DataView, Activity Feed, Tree) |
| PrimeNG default success `#4caf50` with white text **2.77:1** appears in Badge, Button, Toast. It is not a BAPS token | axe 10 nodes. No token resolves to `#4caf50` |
| 27 custom properties are read with a literal fallback but **never defined**, so the literal always renders. Includes all four MyBKY toast severities | `_toast.scss:46,55` (`--color-mybky-success-default` etc.), `avatar.component.ts` (`--avatar-mybky-radius-*-square`), `_select.scss` (`--card-background`, `--input-text`), `_card.scss` (`--font-size-base`), `_speed-dial.scss` (`--radius-md`), `_stepper.scss`, `_tag.scss` chevron sizes, `_step-page.scss`. Full list in §11 L-06 |
| 3 light roles have no dark counterpart | `color.mybky.surface.auth`, `color.sampark.text.placeholder`, `color.sampark.surface.disabled` (audit-foundations) |
| 130 literal colour declarations in 22 files | `_editor-quill.scss` 44, `_input.scss` 25, `_social-button.scss` 14 (approved exception), `_table-sampark.scss` 7, `_alert.scss` (rgba tints at 87, 128, 404–406) |
| 116 token values are shared by more than one token name (e.g. `#ffffff` ×32, `#e4ecf1` ×15). Mostly component aliases: expected, not duplication | `tokens.flat.json` |
| No categorical palette: chart series reuse status ramps | BRAIN open decision (charts, 2026-12-28) |

### 7.2 Typography

Scale `--font-size-2xs…5xl` (10–40px), weights 400–700, line heights tight/snug/normal/relaxed. **308 literal type declarations in 48 files** (`_table-sampark.scss` 30, `_editor-quill.scss` 27, `_select.scss` 24, `_alert.scss` 23, `_accordion.scss:119-142` …). `--font-family-mono` is read but undefined (monospace literal). JetBrains Mono and Instrument Serif are spec targets and not installed (`design-language.md`).

### 7.3 Spacing

4px ramp `--space-0-5…16` with gaps (no 3.5rem/56px, no 80px). **308 literal spacing declarations in 48 files** (`_editor-quill.scss` 36, `_table-sampark.scss` 29, `_input.scss` 16, `_internal-navbar.scss` 16). There are no sizing/dimension tokens: component sizes are `calc()` of space tokens or literals (BRAIN lists them per component).

### 7.4 Radius and borders

- `--radius-sampark-lg: 6px` is **smaller than** `--radius-sampark-md: 8px` (`tokens.css:489`). The scale names are out of order.
- MyBKY pill is 99px and "circle" is 100px; Sampark pill is 100px and circle is 50%. These are inconsistent semantics.
- MyBKY has no step above md (8px), yet the spec wants 10/14/20px (`design-language.md` "target").
- 46 literal radius declarations in 22 files (`_select.scss` 7, `_input.scss` 6, `_badge-group.scss` 4, `_alert.scss:335,342`).

### 7.5 Shadows and elevation

24 shadow tokens, all brand-scoped. Several are component-specific in the global namespace (`--shadow-mybky-switch-thumb`, `--shadow-sampark-checkbox-hover`), and `--shadow-sampark-s` equals `--shadow-mybky-switch-thumb` (comment in tokens.css). 69 literal `box-shadow` declarations, mostly focus rings built from tokens (`_featured-icon.scss` 9, `_message-thread.scss` 6).

### 7.6 Motion

`--motion-duration-fast/base/moderate` are used. The three spec tokens (`ui-transition` 220ms, `view-change` 420ms, `easing-calm`) are defined but **adopted nowhere** ("target"). **Reduced motion is good:** every partial with `@keyframes`/`animation` has a `prefers-reduced-motion` block except `styles/layout/_dashboard.scss`, which has no animation.

### 7.7 Breakpoints

**No breakpoint tokens.** The partials use 9 different widths: 767px (×5), 48rem (×4), 768px, 64rem, 40rem, 480px (container), 425px, 360px, 1024px (`_stepper.scss:826`). `48rem` and `768px` mean the same thing and are written both ways. The Storybook viewport list uses "the kit's own breakpoints", which no token encodes.

### 7.8 z-index

Only `--z-index-sampark-overlay-*` exists. MyBKY has none: the filter panel uses a literal `10` (BRAIN).

### 7.9 Icons

The `baps-icon` system exists. **20 PrimeIcons references remain in component templates** (pagination 4, table 4, table-sort-config 3, tag 3, alert 2, accordion, drawer). The spec says product icons should be `<baps-icon>`. Known icon gaps: vertical-dots, alert-circle, wifi-off (BRAIN).

### 7.10 Themes

- MyBKY light, MyBKY dark and Sampark light are shipped. Sampark dark is off by designer ruling.
- Dark-contrast guard: all pairs pass or are accepted, but **"button primary label" is skipped in both brands** ("token not resolvable — check the name"). The guard does not check the dark primary button.
- MyBKY dark field border is 4.21:1. Light field border is 1.20:1: light mode is the failure.

---

## 8. Component-by-component findings

Only components with a finding are listed. Components with no row here are in the inventory as PASS or PASS with doc gaps.

| Component | Findings (IDs → §12) |
|---|---|
| **Avatar** | C-02 image avatars have no alt (52 nodes, `avatar-types` and 7 more stories, both brands). `avatar.component.ts:68-76` passes no label to `p-avatar`, and there is no `alt`/`ariaLabel` input (`:776-777`). 638-line inline `styles:` block (`:113`) (H-10). Primary border ignores Sampark/dark (`known-gaps.mdx`) |
| **Button** | C-01 Sampark primary/danger 3.71:1, MyBKY warning 2.15–3.21:1, MyBKY primary light stop 4.32:1, ghost primary 4.31:1. 231-line inline `styles:` (H-10). Story-level overflow at 375px (`all-sizes`, `states`) |
| **Input / Form controls** | C-03 border 1.20:1 (MyBKY) / 1.32:1 (Sampark), focus border 2.22:1 (MyBKY), Sampark halo `#f2f1f0`. axe `label` critical on the hidden input in `dropdowns` / `sampark-dropdowns` stories. Interaction `label-and-typing` fails (BRAIN open question). Sampark horizontal shells overflow at 375px |
| **Select / Multi Select / Tree Select / Cascade Select** | C-03 (same field border/focus). Sampark select selected-option colour mismatch was the open overlay guard finding (§10) |
| **Date Picker** | H-06 two-month range panel is 575px wide at 375px and does not stack (`components-datepicker--range`, screenshot). axe `label` critical (`constrained`). 157 contrast nodes (disabled/other-month day text `#b6b6af` 2.03:1, Sampark mono-60) |
| **Slider** | H-02 `aria-required-attr`: the range handle lacks `aria-valuenow` (`range`, `value-tooltip`, `value-labels`, `large-size`) |
| **Tree** | H-02 `button-name` 88 nodes (unnamed toggle button) and `label` 36 (selection checkboxes unlabelled, `selection`/`checkbox-cascade`). Toggles are 20×20 (H-08) |
| **Listbox** | H-02 `label` 64 (select-all and option checkboxes), `nested-interactive` 66, `aria-required-parent` 10, `scrollable-region-focusable` 28 |
| **SpeedDial** | H-02 `aria-required-parent` 166 + `button-name` 26 (PrimeNG markup, accepted in KNOWN) |
| **Splitter** | H-02 `aria-required-attr` 12 + `aria-allowed-attr` 12 (gutter role) |
| **Stepper** | H-02 `aria-required-children` 20 (role=tablist on root). Numbered stepper overflows at 375px (H-06) |
| **Users Dropdown** | H-02 `aria-required-children`/`aria-required-parent` (role=menu panel holds a search input), `aria-input-field-name`. H-12 `brand` defaults to `'sampark'` (`users-dropdown.component.ts:136`), while 134 other components use `injectBapsBrand()`. 340px fixed width at 320px |
| **Menu Item** | `aria-required-parent` 182: standalone demos render `role=menuitem` outside a menu. **Story-level** (`all-variants*`, `sampark-slots`). Fixed widths overflow to 1024px |
| **Tabs / Page Header / Section Header** | H-02 `aria-valid-attr-value`: `aria-controls` points to tab panels that are not rendered (`sizes`, `with-slots`). BRAIN already notes the panel-less tabs |
| **PickList** | `aria-valid-attr-value` (`aria-owns` → missing id). Lists do not stack at 375px. 19 `any` in the public API |
| **Panel** | H-02 `button-name` (toggle icon button unnamed), `aria-command-name`, `nested-interactive` |
| **Toast** | `image-alt` on `avatar-notification` (inherits C-02). MyBKY severity tokens undefined (L-06). `#4caf50` success |
| **IftaLabel** | `aria-input-field-name` on `#ifta-city` |
| **Divider** | `nested-interactive` 12 (`p-divider` with focusable content) |
| **PanelMenu** | `list`: `ul` contains `role=tree` |
| **Input Group / Input Number** | stacked spinner buttons 32×15 (axe `target-size`). Interaction `spinner-keyboard` fails ("spinbutton … Attendance" not found). axe `label` in `with-input-number` |
| **Input OTP** | 6 cells are 356–420px at 375px and do not shrink. Interaction `type-interaction` fails (`expect(6).toBe(6)`) |
| **Chips Input** | interaction `keyboard` fails ("Remove" not found; known order poisoning from form-controls) |
| **Drawer** | interaction `sampark-overlay-inside-drawer` fails (`#pn_id_3_list` missing) |
| **Dialog** | M-13 the story note and `EscapeGapInteraction` claim Escape does not close. **Real keyboard Escape closes it and focus returns to the trigger** (verified both brands). The synthetic test asserts a bug that does not exist. `closable` defaults to `false` (`dialog.component.ts:366`) |
| **Tag** | close/remove targets 16×16 and 20×20 (H-08). Contrast 48 nodes. Inline `styles:` 200 lines. 2 approved bare hex |
| **Carousel / Pagination / Calendar** | axe `target-size` (dots 20×20, page segments, calendar cells). Pagination bar overflows at 375px |
| **Breadcrumb** | Home link 16×16 |
| **Gradient Picker** | stop handles 16×16 |
| **Credit Card** | fixed 316px face overflows at 320px |
| **Editor** | toolbar 478px in `sampark-states` (story uses a fixed 480px field). 44 literal colours in `_editor-quill.scss` |
| **Org Chart / Table** | wide by nature (horizontal scroll). Table `cell-types` overflows the page up to 1440px (1952px table): check that the scroll container is used. 746 contrast nodes on Table (Sampark mono-60 meta text, MyBKY mono on `#f8fafb`) |
| **Spinner** | `BapsSpinnerSize = 'small' | 'large' | 'sm' | 'md' | 'lg' | 'xl'`: two vocabularies in one type, default `'large'` (`spinner.component.ts:13,148`) |
| **Command Menu** | axe could not complete on `integrations-menu` and `integrations-menu-stacked` (both brands). NOT VERIFIED for those two stories. 84 contrast nodes |

---

## 9. Theme parity findings

| Area | MyBKY | Sampark | Parity verdict |
|---|---|---|---|
| Brand isolation | 157/157 docs pages, 0 leaks (check-brand-scope) | same | **Pass** |
| Render / console | 0 failures / 1188 stories | 0 failures / 1188 stories | **Pass** |
| Primary button contrast | 4.32:1 light stop (fails at the edge) | 3.71:1 (fails) | **Both fail**, Sampark worse |
| Warning button | white on 2.15–3.21:1 (fails) | ink 9.59:1 (passes) | **MyBKY only** |
| Field border / focus | 1.20 / 2.22:1 | 1.32 / 3.10:1, halo 1.1:1 | **Both fail 1.4.11** |
| Muted text | `#6f777d` 4.55:1 (passes by 0.05) | `#9f9c9c` 2.72:1 (fails) | **Sampark only** |
| Focus ring, buttons | 2px solid accent outline, offset 2px | **1px** outline `rgba(201,104,104,.8)`, offset 2px | Sampark thinner and translucent |
| Focus ring, checkbox / radio | grey halo + border change | grey halo + red border | weak in both (recommendation) |
| Dark mode | shipped; field border 4.21:1 | off by ruling | n/a |
| Brand default API | `injectBapsBrand()` in 134 components | Users Dropdown hard-defaults to Sampark | **Defect H-12** |
| Status/success colours | PrimeNG `#4caf50` leaks in Badge/Button/Toast | same | both |
| Responsive overflow | 316 story-runs overflow at 320px across both brands, split about evenly | — | no brand-specific breakage found |

No component was found that works in one brand and is broken (fails to render or loses function) in the other. The parity failures are contrast and focus treatment.

---

## 10. Accessibility findings

### 10.1 Actual failures (measured)

| Rule (WCAG) | Impact | Nodes | Components |
|---|---|---:|---|
| aria-required-parent (1.3.1) | critical | 420 | Menu Item (story-level, 182), SpeedDial 166, Users Dropdown 62, Listbox 10 |
| button-name (4.1.2) | critical | 120 | Tree 88, SpeedDial 26, Panel 6 |
| label (1.3.1, 4.1.2) | critical | 116 | Listbox 64, Tree 36, Input Group 8, Input 4, Date Picker 2, Menu Item 2 |
| image-alt (1.1.1) | critical | 54 | Avatar 52, Toast 2 |
| aria-required-attr (4.1.2) | critical | 28 | Slider 16, Splitter 12 |
| aria-required-children (1.3.1) | critical | 28 | Stepper 20, Users Dropdown 8 |
| aria-valid-attr-value (4.1.2) | critical | 12 | Tabs 6, PickList 2, Section Header 2, Page Header 2 |
| aria-allowed-attr (4.1.2) | critical | 12 | Splitter 12 |
| color-contrast (1.4.3) | serious | 1955 | 60+ titles; Table 746, Date Picker 157, Data management 92, Command Menu 84, Menu Item 68, Users Dropdown 64, Alert 54, Tag 48, Button 38 |
| nested-interactive (4.1.2) | serious | 84 | Listbox 66, Divider 12, Panel 6 |
| scrollable-region-focusable (2.1.1) | serious | 50 | Listbox 28, OrderList 10, ScrollPanel 8, PickList 4 (repo marks listbox as a proven false positive) |
| target-size (2.5.8) | serious | 34 | Pagination 12, Input Group 8, Calendar 8, Carousel 6 |
| aria-input-field-name | serious | 10 | Users Dropdown 8, IftaLabel 2 |
| aria-command-name, list | serious | 4 | Panel, PanelMenu |
| Non-text contrast 1.4.11 (measured, not axe) | — | — | every text field/select/multiselect in both brands (§7.1, C-03) |
| Button text on gradients 1.4.3 (measured, not axe) | — | — | MyBKY warning, primary, danger buttons |

**Gate gap.** `tools/a11y-audit.mjs` scans the first story of each title in MyBKY only (136 runs). It reports 8 rules and passes against `KNOWN` ceilings. This audit's 2220 runs found 15 rules, including `image-alt`, `label` and `aria-valid-attr-value`, which the gate never sees. `KNOWN['aria-allowed-attr'].why` still names progress-bar, but the current node is Splitter. `color-contrast` is disabled globally in the Storybook a11y panel (`preview.ts:595`), so authors never see these in the panel.

### 10.2 Verified passes

- Dialog: `role=dialog`, `aria-modal=true`, focus moves inside on open, Escape closes, focus returns to the trigger (both brands).
- Keyboard play tests pass for button, checkbox, radio, slider, toggle, tooltip (hover + focus), accordion, tabs, select, datepicker, file upload, charts, menu, table focus, drawer Escape.
- Reduced motion is respected in every animated partial.
- Tooltip shows on focus (`tooltip--focus-interaction` PASS).

### 10.3 Recommendations (not failures)

- Thicken the focus treatment: Sampark button outline 1px → 2px. Checkbox/radio halo alpha 12–15% → a 3:1 ring.
- Give the a11y gate all stories × both brands (runtime about 25 min at 2 workers), or at least every non-interaction story in MyBKY plus Sampark-tagged stories.
- Re-enable `color-contrast` in the panel once token decisions land.

### 10.4 NOT VERIFIED

Screen-reader output (NVDA/VoiceOver) was not run: only the accessibility tree via axe. Windows High Contrast / `forced-colors` (1 partial has a rule) was not checked. 200% zoom / text spacing (1.4.12) was not checked. Two Command Menu stories did not complete under axe.

---

## 11. Responsive findings

Page-level horizontal overflow (story-runs, both brands): **320px 316 (51 components) · 375px 154 (29) · 768px 19 (6) · 1024px 12 (2) · 1440px 4 (1) · 1920px 0.**

Most of this is story layout: demo rows that do not wrap (`all-sizes`, `theme-matrix`, `variants`). **Component-level** overflow at 375px, where the component itself has no mobile behaviour:

| Component | Width at 375 | Evidence |
|---|---|---|
| Date Picker (range, 2 months) | panel 575px | screenshot `v-components-datepicker--range-375-mybky` |
| Input OTP (6 cells) | 356–420px | `sizes`, `four-digits`, `disabled`, `invalid` |
| Pick List | target list pushed off | `example`, `filter` |
| Stepper (numbered) | +214px | `numbered`, `numbered-sampark`, `wrapper-numbered` |
| Pagination bar | +212px | `button-group-*`, `card-advanced` (has a 767px container query, still overflows) |
| Users Dropdown | 340px fixed | 7 stories at 320px |
| Credit Card | 316px fixed | at 320px |
| Accordion filter panel | 452px | `filter-panel` (two-column option grid + fixed date range) |

**Touch targets under 24px at 375px** (28 components). Component-level: Tag close (16/20px), Breadcrumb home (16px), Tree toggle (20px), Carousel dots (20px), Gradient Picker stops (16px), Input Number stacked spinners (32×15), Messaging reactions (23px), Calendar cells and Pagination segments (axe `target-size`). The 14px "dropdown trigger" inside Select/Table/Filter Bar sits inside a larger clickable field, so it is not counted as a failure. Inline links are exempt.

---

## 12. Technical findings

| Item | Result | Evidence |
|---|---|---|
| Angular / PrimeNG | Angular 21.2.17, PrimeNG 21.1.3, `@primeuix/themes` 2.0.3. Peer ranges match (`libs/ui-kit/package.json`) | `node_modules/*/package.json` |
| Storybook | 8.6.18 on Angular 21. Known incompatibility: the `styles` target option is silently broken (build-angular v21 vs SB 8.6). Worked around in `preview.ts`. The dev server was unstable: the :4410 instance was in a reload loop and then died | memory notes, this session |
| Lint | **0 errors, 487 warnings**: 242 `no-non-null-assertion`, 233 `no-explicit-any`, 5 unused vars, plus an unused `eslint-disable` in `dialog.component.ts:15` | `nx run ui-kit:lint` |
| Typecheck | **pass** (storybook-host + 8 deps) | `nx run storybook-host:typecheck` |
| Static guards | snippets (123 files), styles-literals (692 files), component-status, inventory (1136 stories): all exit 0 | |
| Unit tests | **Angular 1339/1339 (142 suites), React 447/447**, both exit 0 | `nx run ui-kit:test`, `nx run ui-kit-react:test` |
| Browser guards | **17/19 pass**. FAIL `check-interactions` (73/78) and FAIL `check-sampark-overlays`: Sampark select selected option `rgb(248,229,229)` + accent bar, expected `rgb(246,245,245)` with no bar (open since 2026-12-04). a11y-audit "ok" only against `KNOWN` ceilings (§10.1). All 8 drift guards, brand-scope 157/157, standalone 7/11 (4 exempt), dark-contrast pass (primary label skipped) | `tools/with-storybook.mjs` on :4430 |
| Console errors | 0 (non-test) across 2376 loads | sweep |
| `!important` | **1219** in 42 files (`_select.scss` 300, `_input.scss` 199, `_select-sampark.scss` 165, `_table-sampark.scss` 129) | grep |
| Inline `styles:` blocks | **26 components**, against BRAIN "Component CSS lives in a partial, never inline". Largest: avatar 638 lines, pagination 492, checkbox 252, button 231, segmented 206, tag 200, radio 139, toolbar 119, progress-bar 109. This CSS never ships in `@org/ui-kit/styles`, which is the likely root of several Custom-tab drifts | grep |
| `::ng-deep` | 0 | |
| Encapsulation | `ViewEncapsulation.None` in 107/126 folders (by design) | |
| API typing | 195 `any` in component sources (listbox/pick-list 19 each, tree/tree-select 13, multi-select 12, table 11). Outputs typed `EventEmitter<any>` (`listbox.component.ts:240-243`) | |
| Inputs | 1758 `@Input()` vs 6 signal `input()`; 229 `@Output()` vs 0 `output()`; OnPush in 16 folders. Consistent, but not the Angular 21 idiom | |
| Size vocabulary | `'small'|'large'` (14), `'small'|'large'|'xlarge'` (3), `'sm'|'md'|'lg'` family, `'xs'|'s'|'m'|'l'` (avatar, indicator), mixed in Spinner | grep |
| Close/dismiss outputs | `hide` (confirm-dialog, popover), `hidden` (dialog, drawer), `closed` (alert, table configs), `dismissed` (alert-floating, notification) | grep |
| Bundle | `styles/index.css` **1.5 MB** unminified, `styles/` 7.0 MB in total. Per-component files duplicate dependencies by design (pick-list.css 296 kB). `sideEffects: false` while CSS is exported; `./src/*` export exposes source | `dist/libs/ui-kit` (built 11:14 today) |
| Unused dependency | `chart.js` 4.6.3 in root deps, imported nowhere (charts are pure SVG by ruling) | grep |
| Versions | kit 0.1.0, tokens 0.0.1: pre-1.0 by policy until spm-ui integrates | `VERSIONING-AND-UPGRADE.md` |
| Foundations audit tool | false positive on the Sass-interpolated `var(--avatar-group-overlap-#{$size})` (`_avatar.scss:559`). All six tokens exist | |

---

## 13. Documentation findings

| Gap | Count | Components |
|---|---:|---|
| No API / props section (only Playground controls) | 43 | autocomplete, block-ui, carousel, cascade-select, color-picker, command-menu, confirm-popup, context-menu, data-view, dock, editor, fieldset, filter-bar, form-field, image-compare, image, inplace, input-mask, input-otp, knob, listbox, mega-menu, menu-item, menubar, meter-group, order-list, org-chart, panel-menu, panel, password, pick-list, priority, rating, scroll-panel, scroll-top, speed-dial, splitter, steps, terminal, tiered-menu, timeline, toggle-button, tree |
| No "when not to use" | 45 | (largely the same set) |
| No keyboard section | 72 | incl. carousel, context-menu, menubar, mega-menu, order-list, pick-list, tree, toast, tabs, table |
| No do's and don'ts | 113 | all except alert, card, divider, editor, form-field, link, progress-bar, table, tabs, tag |
| No known-limitations section on the page | 119 | limitations live in `Guidelines/Known gaps` instead |
| No accessibility section | 3 | editor, input-otp, priority |
| Overview cards with "NO PREVIEW YET" | **49 / 125** | all 48 Untitled-parity components + others (`apps/storybook-host/card-stills` missing). Screenshot confirmed |
| Overview TOC glues name and count | — | "Button9", "Checkbox Card14" |
| Stale content | — | `known-gaps.mdx:46` lists `--avatar-sampark-info-*` as undefined; it is now defined. Dialog Escape "known gap" is false (§8). `audit.snapshot.json` is stale. a11y `KNOWN` reasons out of date. Guidelines/Accessibility says "107 nodes across 19 of 51 components"; the real figure is 1955 nodes across 60+ components |
| Present everywhere | — | Overview/usage, live DemoCards, Angular/React/Custom snippets (1085/1085 stories previewed), events section, theming notes on 95/123 |

---

## 14. Critical and high-priority issues

### Critical

| ID | Component | Description | Expected | Actual | Evidence | File | Recommended fix |
|---|---|---|---|---|---|---|---|
| C-01 | Button (both brands) | Button label contrast fails AA | ≥4.5:1 for 14px/400 text | Sampark primary/danger 3.71:1; MyBKY warning 2.15–3.21:1; MyBKY primary light stop 4.32:1 | computed styles on `components-button--all-variants`; axe 163 nodes | `tokens.css:57`, `_button.scss`, `sampark.theme.ts`, `mybky` preset gradients | Designer ruling: Sampark fill to `primary-80` (5.57:1 as the link rest already uses) or larger/bolder text. MyBKY warning gradient darker or dark ink. Add a gradient-aware contrast guard |
| C-02 | Avatar (+Toast) | Image avatars have no text alternative and no API to add one | `<img alt>` or a named `role=img` wrapper | `<img>` without alt; `baps-avatar` has no `alt`/`ariaLabel` input | axe `image-alt` 54 nodes, 18 story-runs | `avatar.component.ts:68-76, 776-777` | Add `alt` input (default `''` + `ariaLabel` when meaningful), forward to PrimeNG `ariaLabel`/img; same in React |
| C-03 | Input, Select, MultiSelect, DatePicker, all fields | Field boundary and focus indicator below 3:1 | Border ≥3:1 vs surface; focus indicator ≥3:1 | rest 1.20:1 (MyBKY `#e4ecf1`) / 1.32:1 (Sampark `#e1e0e0`); MyBKY focus border 2.22:1 + 35% ring (1.55:1); Sampark halo `#f2f1f0` | computed styles + 2× crops | `--color-mybky-border-default`, Sampark field border token, `_input.scss`, `_select.scss` | Designer ruling on field border tokens (the checkbox was already fixed the same way, BRAIN 2026-12-25); 2px accent focus ring at ≥3:1 |
| C-04 | Tree, Listbox, Input Group, Input, Date Picker | Form controls with no accessible name | Every input named | 116 unnamed inputs (tree/listbox checkboxes, hidden inputs, input-number in group) | axe `label` critical | `tree.component.ts`, `listbox.component.ts`, `input-group`, `datepicker` stories | Forward an aria-label per row/checkbox; name the select-all; fix stories that omit `ariaLabel` (story-side where the input exists) |
| C-05 | SpeedDial, Users Dropdown, Splitter, Stepper, Slider, Panel, Tabs/Page Header/Section Header, PickList | Invalid ARIA structure exposed to assistive tech | Valid roles, required attrs and references | 8 critical rules, 640+ nodes; 4 are accepted as "PrimeNG markup" in `KNOWN` | axe full sweep | see §10.1 | Per component: wrapper-side ARIA fix or replace PrimeNG markup. Stop accepting critical rules in `KNOWN`; at minimum make them release-blocking exceptions signed off by the owner |

### High

| ID | Component | Description | Evidence | File | Fix |
|---|---|---|---|---|---|
| H-01 | System | Colour contrast: 1955 nodes. Sampark muted text 2.72:1, status-on-tint 2.5–3.8:1, `#4caf50` | axe | `tokens.css:66`, Sampark success/warning ramps | Token ruling: Sampark `text.muted` → mono-80 or darker; add `*-text` steps for tints (as MyBKY links got) |
| H-02 | Slider, Tree, Panel, Users Dropdown | Component-level ARIA defects not covered by the PrimeNG excuse (range handle `aria-valuenow`, unnamed toggles, menu role containing an input) | axe | components listed | Wrapper fixes |
| H-03 | a11y gate | Gate samples 1 story/component, MyBKY only; `color-contrast` disabled in panel | §10.1 | `tools/a11y-audit.mjs:31-41`, `preview.ts:595` | Full sweep in CI; per-brand |
| H-04 | Interactions | 5 failing play tests (form-controls focus, chips-input Remove, input-number spinbutton, input-otp, drawer Sampark overlay), open since 2026-12-17 | check-interactions 73/78 | stories | Fix or document; the input-number one suggests the spinbutton has no accessible name |
| H-05 | Test coverage | Only 52/123 component folders have an interaction (play) test; 71 have none (alert, breadcrumb, carousel, tree, toolbar, listbox, pick-list, order-list, menubar, panel-menu, tiered-menu, password, rating…) | story scan | `*.stories.ts` | Add keyboard play tests for every interactive component |
| H-06 | Date Picker, Input OTP, Pick List, Stepper, Pagination bar | No mobile layout at 375px | §11 | components listed | `numberOfMonths` responsive options, shrinking OTP cells, stacked pick list, compact stepper |
| H-07 | Users Dropdown | Wrong default brand breaks the one-brand-per-app rule in MyBKY apps | `users-dropdown.component.ts:136` | | Use `injectBapsBrand()` |
| H-08 | Tag, Breadcrumb, Tree, Carousel, Gradient Picker, Input Number, Calendar, Pagination | Targets under 24px (WCAG 2.5.8) | sweep + axe `target-size` | | Enlarge hit area (padding/pseudo-element), not the glyph |
| H-09 | System | No breakpoint tokens; 9 ad-hoc widths | §7.7 | | Add `breakpoint.*` tokens (designer call), migrate |
| H-10 | 26 components | Inline `styles:` blocks violate the partial-only architecture; CSS not shipped to non-Angular consumers | §12 | `avatar.component.ts:113` etc. | Move to `styles/components/<name>/_<name>.scss` |
| H-11 | Focus | Sampark button focus is 1px translucent; checkbox/radio focus halo 12–15% alpha | computed | `_button.scss`, `_checkbox.scss`, `_radio.scss` | 2px ring ≥3:1 per `design-language.md` |
| H-12 | Overview / docs | 49/125 Overview cards empty | §13 | `apps/storybook-host/card-stills` | Run `capture-card-stills.mjs` for the missing set |
| H-13 | Dark guard | `check-dark-contrast` silently skips the primary button label in both brands | guard output | `tools/check-dark-contrast.mjs` | Fix the token name; fail on "n/a" |
| H-14 | Storybook infra | The dev server crashed under guard load; the :4410 instance was in a reload loop | this session | | Document a supported guard-run setup; pin Storybook/Angular compat (SB 8.6 is not built for Angular 21) |

### Medium

| ID | Component | Finding | Fix |
|---|---|---|---|
| M-01 | API | Three size vocabularies; Spinner mixes two in one type | Pick `sm/md/lg/xl`, alias the old names, deprecate |
| M-02 | API | 195 `any` in public inputs/outputs (233 lint warnings) | Generic types (`T`) on list/tree/table |
| M-03 | API | Close outputs named four ways | Standardise on `closed` (+ deprecate aliases) |
| M-04 | API | Dialog `closable` defaults to `false` | Default `true`, or require a footer action in docs |
| M-05 | Tokens | `radius-sampark-lg` < `md`; pill/circle semantics differ per brand | Rename (`sm2`?) or reorder; document |
| M-06 | Tokens | 27 vars read but undefined (toast severities etc.) | Define or remove fallbacks |
| M-07 | Tokens | 130 literal colours, 308 type, 308 spacing, 46 radius, 69 shadow literals | Migrate per component |
| M-08 | Tokens | Motion spec tokens unused; no MyBKY z-index tokens; no sizing tokens | Designer decisions |
| M-09 | CSS | 1219 `!important` | Reduce with layer order (`@layer` already configured for PrimeNG) |
| M-10 | Bundle | `index.css` 1.5 MB | Minify output; consider peer imports (next major, per BRAIN) |
| M-11 | Icons | 20 PrimeIcons usages in templates | Replace with `baps-icon` |
| M-12 | Docs | 43 pages without API section | Add `<ArgTypes>`/props tables |
| M-13 | Dialog docs/test | False "Escape does not close" note + test pinning it | Remove the note; replace `EscapeGapInteraction` with a real-keyboard test |
| M-14 | Docs | 113 without do's and don'ts, 72 without a keyboard section | Template sections |
| M-15 | Docs | Stale: known-gaps avatar tokens, a11y page counts, KNOWN reasons, `audit.snapshot.json` | Regenerate / edit |
| M-16 | Contrast | PrimeNG `#4caf50` success leaks (Badge/Button/Toast) | Map preset success to BAPS tokens |
| M-17 | Patterns | Dashboard chart month labels collide at 375px | Skip or rotate ticks under a width |
| M-18 | Wrappers not shipped | Galleria, DynamicDialog, Scroller (virtual scroll) not wrapped | Wrap if apps need them |
| M-19 | Menu Item stories | Standalone `role=menuitem` demos without a menu parent (182 critical nodes, story-side) | Wrap demos in `role=menu` |

### Low

| ID | Finding |
|---|---|
| L-01 | Overview TOC entries glue name and count ("Button9") |
| L-02 | Overview page text tells end users about internal capture scripts |
| L-03 | Unused `chart.js` dependency |
| L-04 | Unused `eslint-disable` in `dialog.component.ts:15` |
| L-05 | Dates in examples are US format (`06/11/2026`) for an India/UK audience |
| L-06 | Undefined-var list: `--avatar-mybky-radius-square/-xl-square/-2xl-square`, `--tag-max-width`, `--tag-mybky-action-hover-background`, `--baps-accordion-bar`, `--font-size-base`, `--form-field-sampark-padding-x`, `--high-contrast-text-color`, `--card-background`, `--select-overlay-offset`, `--select-option-padding-y`, `--select-filter-border`, `--input-text`, `--baps-slider-vertical-height`, `--radius-md`, `--stepper-mybky-connector-lend`, `--tag-mybky-chevron-size-s/xs/l`, `--color-mybky-success/info/warning/error-default`, `--step-header-icon-color` (some are intentional consumer hooks) |
| L-07 | `sideEffects: false` with exported CSS; `./src/*` export exposes source |
| L-08 | 6 Table empty-state stories take up to 19 s on first load |
| L-09 | Foundations audit tool false positive on Sass interpolation |
| L-10 | Typography foundation table overflows at 320px |
| L-11 | 3 light roles without dark counterparts (`surface.auth`, Sampark placeholder/disabled) |

---

## 15. Missing components and variants

Already present since the 2026-12-22 audit: featured icon, empty state, page header, metric, card header, charts (line/bar/pie/radar), activity feed/gauge, filter bar, file upload item, command menu, code snippet, badge group, checkbox card, calendar, section header/footer.

Still missing or partial:

| Item | Type | Note |
|---|---|---|
| Avatar `alt` / `ariaLabel` | input | C-02 |
| Date Picker responsive months | behaviour | H-06 |
| Virtual scroller, DynamicDialog, Galleria | wrapper | PrimeNG 21 ships them |
| Description list (key/value) | component | detail screens |
| Sparkline as standalone | component | exists inside Metric only |
| Kanban pattern | pattern | needs CDK (dependency approval) |
| Settings, 404/no-access, forgot-password, OTP verification | patterns | only Login and Dashboard |
| Categorical colour ramp | tokens | charts reuse status colours |
| Breakpoint, z-index (MyBKY), sizing tokens | tokens | H-09, M-08 |
| Steps vs Stepper | overlap | document "use Stepper" |
| Toast with progress/action | variant | from 12-22, unverified as added |
| Tabs vertical / per-tab badge | variant | from 12-22, unverified as added |

---

## 16. Recommended improvement roadmap

**Phase 0 — release blockers (designer + 1 engineer, about 1–2 weeks)**
1. Designer rulings on 4 tokens: Sampark primary button fill, MyBKY warning gradient, Sampark `text.muted`, field border (both brands). Then rebuild tokens (two steps: style-dictionary + `tsc -b`).
2. Avatar `alt` input (Angular + React).
3. Name every unnamed control (Tree, Listbox, Input Group, Date Picker); fix the Slider range `aria-valuenow`, Panel toggle name, Users Dropdown roles.
4. Focus ring: 2px, ≥3:1, both brands.
5. Make the a11y gate scan all stories × both brands; drop critical rules from `KNOWN` or convert them to signed exceptions.

**Phase 1 — high (2–3 weeks)**
6. Mobile behaviour: Date Picker range, Input OTP, Pick List, Stepper, Pagination bar, Users Dropdown width.
7. Touch targets ≥24px.
8. Fix the 5 failing interaction tests; add keyboard play tests to the 71 uncovered components (start with tree, listbox, pick-list, order-list, menubar, tiered-menu, carousel, breadcrumb).
9. Users Dropdown `injectBapsBrand()`.
10. Move the 26 inline style blocks to partials.
11. Breakpoint tokens.
12. Capture the 49 missing Overview stills.

**Phase 2 — medium (ongoing)**
13. API normalisation: sizes, close events, generics instead of `any`, `closable` default (deprecate first, per versioning policy).
14. Token literal migration; undefined vars; radius naming.
15. `!important` reduction; minified CSS.
16. Docs: API tables on 43 pages, do's and don'ts, keyboard sections; remove stale notes.

**Phase 3 — polish**
17. Low items; remaining wrappers; patterns.

---

## 17. Final production release checklist

| # | Gate | Status |
|---|---|---|
| 1 | All stories render in both brands, no console errors | ✅ 2376/2376 |
| 2 | Brand isolation (one brand per page) | ✅ 157/157, 0 leaks |
| 3 | Lint 0 errors | ✅ (487 warnings) |
| 4 | Typecheck | ✅ |
| 5 | Static guards (snippets, literals, status, inventory) | ✅ |
| 6 | Unit tests Angular + React | ✅ 1339/1339 · 447/447 |
| 7 | Browser guard suite green | ❌ 17/19 (interactions, Sampark overlays) |
| 8 | Interaction tests 100% | ❌ 73/78 |
| 9 | Zero critical axe violations, all stories, both brands | ❌ 8 rules / 18 components |
| 10 | Text contrast AA (incl. primary buttons) | ❌ C-01, H-01 |
| 11 | Non-text contrast 1.4.11 (fields, focus) | ❌ C-03 |
| 12 | Images have text alternatives | ❌ C-02 |
| 13 | Touch targets ≥24px | ❌ H-08 |
| 14 | No component-level overflow at 375px | ❌ H-06 |
| 15 | Every component has an API section | ❌ 43 missing |
| 16 | Overview page complete | ❌ 49 empty cards |
| 17 | Screen-reader pass (NVDA + VoiceOver) on the top 20 components | ⬜ NOT VERIFIED |
| 18 | Forced-colors / 200% zoom / text spacing | ⬜ NOT VERIFIED |
| 19 | Real consumer build (spm-ui, events-ui) on the packed tarball | ⬜ NOT VERIFIED in this audit |
| 20 | Storybook production build | ⬜ NOT VERIFIED (not run: OOM history, would collide with guards) |
| 21 | CHANGELOG + migration notes for behaviour changes since 0.1.0 | ⬜ not checked |

---

## 18. Final release recommendation

### **NOT READY FOR PRODUCTION**

61/100. Five critical accessibility issues are unresolved, and three of them need designer token rulings before engineering can close them. The rendering, theming and documentation base is strong enough that Phase 0 + Phase 1 (about 3–5 weeks) should move the kit to **READY AFTER MINOR FIXES**.

*Raw evidence (sweep JSON, axe JSON, screenshots, guard logs) was kept in the auditor's session scratchpad. It is not committed.*
