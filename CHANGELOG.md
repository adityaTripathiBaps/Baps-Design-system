# Changelog

All notable changes to the BAPS Design System are recorded here by hand. See
[`docs/VERSIONING-AND-UPGRADE.md`](docs/VERSIONING-AND-UPGRADE.md) for release
classification and deprecation policy.

## Unreleased

### Changed

- **React BapsDrawer opens from the right by default.** It defaulted to `left` while Angular `baps-drawer` defaults to `right`. A React drawer that relied on the old default and passes no `position` now opens on the other edge; pass `position="left"` to keep it.
- **PageHeader banner avatar is `profile-lg` by default.** Untitled draws the banner avatar at 160px; the default was `profile-md` (96px). Both frameworks. Pass `avatarSize="profile-md"` to keep the old size.
- **BadgeGroup modern trailing puts the dot before the message.** Untitled leads the pill with the dot; it sat inside the badge. Both frameworks; leading and light groups are unchanged.

### Fixed

- **Dialog closes on Escape (both frameworks' behaviour now match).** Angular `baps-dialog` ignored Escape: PrimeNG binds it only for a `closable` dialog (off by default in the kit), and even then its z-index check never matched. The kit handles it. The dialog that holds focus closes; with focus outside every dialog (including on the opener, before the open animation moves focus in), the topmost one closes. `closeOnEscape=false` and an Escape an inner control already handled (`preventDefault`) are respected. React's native `<dialog>` already closed.
- **Nothing runs off a 375px phone in pagination bar, picklist or date picker (visible style change on mobile, no API change).** Pagination bar: centred card-advanced wraps as a centred row (was 532px), and the button group shows Previous, the current page and Next (Sampark was 401px). PickList: the lists shrink (the target list ran 17px over). Date picker: two or more months stack below 767px (the range panel was 591px). PrimeNG 21 `responsiveOptions` cannot do this, since its rule still targets the removed `.p-datepicker-group` markup. The Angular panel now carries a `baps-datepicker-panel` class next to any `panelStyleClass`, which scopes the rule to kit panels. Credit-card and date picker docs examples fit too.
- **Chips input in a dark wrapper.** A MyBKY field inside a `.baps-dark` element on a light page stayed white, because the dark field remap applied only on `body.baps-dark`. Typed text used PrimeNG's light `--p-autocomplete-color` and read 1.3:1 on the dark field in both brands. Both are fixed, and the Sampark dark block matches a nested `.baps-dark` too.
- **Tag (Sampark): warning and success fallbacks clear AA.** The literal fallbacks behind `--tag-sampark-warning-text` and `--tag-sampark-success-text` were the old steps (`#e08705`, `#089152`). They are now `#a26104` and `#07834a`, the token values. This shows only when the token is missing.
- **Docs: the IftaLabel select example has a name.** `baps-select` renders a `<span role="combobox">`, which `<label for>` cannot name; the example now passes `ariaLabelledBy`.

- **Progress bar value label contrast (visible style change, no API change).** With `showValue` the white label sat on the primary-default fill at 4.31:1 (MyBKY) and 3.7:1 (Sampark). A labelled bar now fills with primary-hover (MyBKY blue-700 5.40:1, Sampark primary-80 5.13:1); the thin unlabelled bar and severity fills are unchanged. Shared SCSS, so Angular and React match. The a11y gate ceilings now cover the parity pages: color-contrast 101 (4 more social-button brand fills in the login and sign-up patterns) and target-size 42 (the inline Sign up / Log in link in the card auth patterns, a false positive under WCAG 2.5.8).
- **Accessibility: names and roles from the pre-production audit (both frameworks where the React port had the same markup).**
  - New `imageAlt` on `baps-avatar`; the image alt was always missing.
  - Tree: the mouse-only toggle and node checkbox are hidden from assistive tech, since the tree item already carries the label, `aria-expanded` and `aria-checked`. Listbox option checkboxes are hidden the same way.
  - Slider range handles now expose `aria-valuenow`.
  - Splitter: the focusable handle is the `separator`, and its orientation and value are correct.
  - Panel toggle: the inner button gets its name and state; it is no longer a button inside a button.
  - SpeedDial: no more nested menu items.
  - Users Dropdown: the list is a `menu` and the search field sits outside it.
  - PickList: the dangling `aria-owns` on an empty list is removed.
  - Stepper: the tablist role moves to the step list, in `baps-stepper`, `bapsStepper` and React. `<p-step>` loses PrimeNG's `role="presentation"` and `aria-current` (either one made it a tablist child that is not a tab); the tab button carries `aria-selected` and `aria-current="step"`.
  - New `presentational` input on `baps-menu-item`, used by `baps-listbox` rich rows.
  - Stories: labels on dropdowns, input groups and date pickers; panel-less tab demos no longer point `aria-controls` at missing panels.
- **`tools/a11y-audit.mjs` scans every story in both brands (H-03).** It sampled one story per component in one brand and missed most findings (52 contrast nodes reported against 1955 in a full sweep). It now runs axe with the WCAG 2.2 A/AA rules over every non-interaction story × MyBKY and Sampark (2220 pages, about 30 minutes at `A11Y_WORKERS=2`), retries a page once, fails on a page it could not scan, and writes per-story results to `A11Y_OUT`. Docs tooling only.
- **`check-dark-contrast` measured nothing for the primary button.** It printed n/a for a gradient or a kit `var()` and passed. It now reads tokens.css, measures each gradient stop and fails on n/a.
- **Docs: OrderList Custom filter pads for its search icon.** The Custom markup wrapped the filter in a <div class="p-iconfield">, while the kit input skin keys the icon padding on PrimeNG's p-iconfield element, so the filter took 40px on the wrong side in MyBKY and none in Sampark. It now writes <p-iconfield class="p-iconfield p-iconfield-left">, as Angular and React render it. Found by the new check-order-list-drift guard. Docs only, no package change.
- **`@org/ui-kit` declares `@angular/router` as a peer.** `baps-steps` imports it (an optional `Router` inject), and `ui-kit:lint` failed on the missing peer. Apps on Angular 21 already have it.
- **React BapsConfirmPopup compiles under `exactOptionalPropertyTypes`.** `BapsConfirmProvider` passes possibly-undefined options through, and the focus trap read `items[0]` without a guard; `verify-consumers` (strict React fixture) failed on both.
- **Docs: Component status counts Password.** Its snippets are built in a typed map and exported through `Object.fromEntries`, which `check-snippets` did not read, so the page said 0 of 14; it now reads 14 of 14, 90 of 90 components.
- **ConfirmPopup: kit colours, and the arrow when flipped.** PrimeNG painted the popup slate (#0f172a text) with a white border that vanished on white; it now uses the popover's brand tokens, in Angular and React. PrimeNG 21 marks a popup flipped above its target with `p-confirm-popup-flipped` while its CSS keys on `p-confirmpopup-flipped`, so the gap and arrow stayed on the wrong side; the kit CSS matches both names.
- **ColorPicker: panel and focus halo on kit tokens.** The panel was PrimeNG's slate (#1e293b on #0f172a); it stays dark on the brand's dark surface tokens. The swatch's focus halo was slate #e2e8f0; it is the brand border token, as for ImageCompare. Both frameworks.
- **OrderList `controlsPosition="right"` had no effect in Angular.** PrimeNG v21 ignores the input. The wrapper now adds `baps-orderlist-controls-right`, which the shared CSS reverses.
- **React BapsDrawer sits on its edge and wears the kit skin.** It rendered a native `<dialog>` with `background: transparent` inline and none of the classes the skin keys on (`baps-drawer-${brand}`, `baps-drawer__actions`, `baps-drawer__close`), so the column-config drawer showed centred with no surface. The panel now carries the brand class, the header matches the Angular one (always-present actions slot and footer, secondary ghost close), and _drawer.scss gives `dialog.p-drawer` the frame PrimeNG's preset gives Angular: edge placement, 20rem side width, header row, scrolling content, title size and the scrim on `::backdrop`. Measured against Storybook: MyBKY 320×696 at 12px inset, Sampark 500×720 flush, close 32px, title 24px / 20px. The kit's close-button rules also match React's single `<button>`. Angular is unchanged.
- **React BapsStepper renders the kit stepper.** It rendered divs and `p-stepper-number` / `p-stepper-title`, while _stepper.scss is keyed on PrimeNG's `p-stepper`, `p-step` and `p-step-number`, so both shapes were unstyled; the numbered shape drew a red asterisk in `color: 'red'`. It now renders the same elements, classes and ARIA as the Angular wrapper, the required dot only on required steps, and PrimeNG's linear rule (only the open step is reachable). _stepper.scss adds PrimeNG's layout for React, scoped to `data-baps-framework="react"` so it cannot outrank the preset in Angular. Icon and numbered rails, both brands, match Storybook's computed styles.
- **Stepper: numbered titles use the page font in Angular.** PrimeNG's step header is a `<button>`, which does not inherit the font, so the titles were Arial.
- **React BapsTabs renders the kit tabs.** It rendered divs, while the skin keys on PrimeNG's `p-tabs` / `p-tablist` / `p-tab` / `p-tabpanels` / `p-tabpanel` elements, so React tabs were unstyled. It now renders those elements with PrimeNG's classes, ids, roles and keyboard map (arrows, Home, End move focus; Enter and Space select), the ink bar, and inactive panels kept mounted and hidden so every `aria-controls` resolves. A tab's own `onClick` no longer stops it selecting. New `_tabs.scss` puts MyBKY tabs on kit tokens (was PrimeNG slate) in both frameworks and restores a 2px inset focus ring: the preset ships width 0, and Sampark's old rule put a shadow token in a colour slot, which invalidated it and its `outline: none` hid the ring. Sampark tabs now set their own tab-list border and panel text tokens, which React was missing because `sampark.theme.ts` reaches Angular only.
- **React BapsDialog shows its surface.** An inline `background: transparent` beat the native `<dialog>` frame, so the dialog rendered as bare text over the scrim; _dialog.scss now carries that frame, and the close button is the kit `x` icon.
- **React BapsToolbar is styled.** It carried only PrimeNG's toolbar classes, and the Angular skin lives in that component's inline styles; it now adds the `baps-toolbar` classes _toolbar.scss styles.
- **React BapsTooltip wears the kit skin.** The rich Sampark card got `baps-tooltip-rich`, which nothing styles, instead of `baps-tooltip-sampark`; the plain bubble had no styles at all, since its look came from PrimeNG's theme. New `_tooltip.scss` carries the bubble, gutter and arrow for React. The tooltip now sits flush on its host the way PrimeNG places it, closes on Escape, sets `aria-describedby` on its trigger, takes `tooltipAlign` like `bapsTooltip`, and no longer uses `any`.
- **Tooltip: the bubble uses kit colours.** It was PrimeNG's slate `#475569`. It is now MyBKY `mono-600`, or Sampark `mono-80` with the Sampark radius, plus the kit's `--shadow-mybky-tooltip`, in both frameworks. A plain `bapsTooltip` with `brand="sampark"` now gets a `baps-sampark` class, so it picks up the Sampark bubble even outside a `.baps-ds-sampark` page; its overlay is appended to `<body>`, out of any scope.
- **React BapsToast is placed and laid out.** Position, width, padding, gap and the close button all came from PrimeNG's theme, so React toasts landed unstyled at the end of `<body>`. `_toast.scss` now carries that frame, and the container is fixed 20px from the named edges, as PrimeNG writes it. The severity and close icons were `pi pi-*` classes, which need PrimeIcons, which React does not load, so they were blank; they now use the kit's glyphs. The close button is now `p-toast-close-button` (PrimeNG v21's class). Two timer fixes: hovering a message pauses its timer, as PrimeNG does, and showing a new message no longer restarts the countdown of the ones already on screen.
- **Toast: detail text and close button on kit tokens.** In MyBKY the detail text was still PrimeNG slate `#334155` (Sampark was already fixed). The close button hover used PrimeNG's blue, green, yellow or red 100 tint; it is now a neutral kit hover, with a severity-coloured focus ring. This applies in both frameworks.
- **React BapsAccordion renders the kit accordion.** It rendered divs, while `_accordion.scss` keys on PrimeNG's `p-accordion` element, so React accordions were unstyled. It now renders PrimeNG's `p-accordion` / `p-accordion-panel` / `p-accordion-header` / `p-accordion-content` with their classes, ids, `role="button"` / `role="region"` wiring and keyboard map (Enter and Space toggle; ArrowUp, ArrowDown, Home and End move between enabled headers). Closed regions stay mounted and hidden, so `aria-controls` resolves. The chevrons are PrimeNG's own glyphs; the clear icon was a blank `pi` class and now uses the kit glyph.
- **Accordion: the clear button is no longer inside the header (both frameworks).** The header is `role="button"`, and the clear `<button>` sat inside it, a nested interactive control that assistive tech folds into the header and cannot reach on its own. It is now the header's sibling, laid over a same-size `.baps-accordion-clear-slot` spacer inside the header, so the layout is unchanged.
- **React BapsBreadcrumb is styled.** The skin lived only in the Angular component's inline `styles:`, so React showed a bare numbered list. The skin is now `_breadcrumb.scss`, shipped to both frameworks, with a React frame for what PrimeNG's base CSS gives Angular. React renders PrimeNG v21's markup (`p-breadcrumb-home-item`, `p-breadcrumb-item-icon`, chevron separators), and its default home and separator glyphs are drawn inline; they were blank `pi` classes. A kit icon name works as `icon`.
- **Breadcrumb: named landmark and home link, kit colours (both frameworks).** The nav is now labelled "Breadcrumb", and the icon-only home link gets `homeAriaLabel` (default "Home"); before, it was announced as an unnamed link. MyBKY links, icons and separators move from PrimeNG slate to kit tokens. The Sampark home-icon rule had targeted `.p-breadcrumb-home-icon`, which PrimeNG v21 no longer renders, so it now uses `.p-breadcrumb-item-icon`.
- **Dialog titles look like titles (every dialog, both frameworks).** The shell replaces PrimeNG's `.p-dialog-title` with its own `.baps-dialog__title`, so PrimeNG's title rule, the only thing that read the `title.fontSize` / `fontWeight` tokens, never matched, and every dialog and confirm-dialog title rendered at body size and weight. The kit rule now reads the same tokens (1.25rem / 600).
- **Accordion (Sampark): a date or numeric range keeps 12px from the option row above it.** In the Drawer filters example the date inputs sat 2px under "Custom date range" and read as jammed into the next section's header.
- **Tooltip docs: the "Arrow alignments" example fits the docs preview.** Its fixed grid was wider than the preview, so the third column was clipped and side bubbles covered it.
- **Docs: 23 React and Next snippets now compile as copied.** Accordion, confirm dialog, dialog, internal navbar, menu item, navbar, split button, toast, tooltip and tree table blocks had missing imports (`useState`, `useToast`), names defined in another block (`ITEMS`, `NODES`, `COLUMNS`, `ConfirmExample`, `Glyph`), re-exports of files the reader does not have, or props the component does not take (tooltip `title` / `linkLabel` / `onLinkClick`; checkbox and radio without the `id` a `label` requires). The menu item blocks now use `BapsMenuItem` instead of hand-written `<baps-menu-item>` markup. The tooltip snippet no longer claims its link is clickable: in both frameworks it is a visual cue.
- **React parity for 21 docs examples that had only an Angular tab.** Dialog (6), confirm dialog (2), input group (2), accordion (2), button (2), internal navbar (2), drawer, menu item, navbar and tooltip now have React and Next blocks, and so a generated Custom tab. Where React had no matching API it was added, the same as the Angular input:
  - **BapsDialog:** `showHeader`, `actionsAlign`, `modal`, `position`, `maximizable` (with `onMaximize`), `breakpoints`, `draggable` / `keepInViewport`.
  - **BapsConfirmDialog and BapsConfirmProvider:** `showHeader`.
  - **BapsMenuItem:** `shortcut`, `leading`, `trailing`.
  - **BapsNavbar:** `fixed`, `menuButton="mobile"`.
  - **BapsInternalNavbar:** `compact`, and on the collapsed Sampark rail a parent opens its children as a flyout menu, closed by a pick, an outside click or Escape.

  Not covered, with the reason in the snippet:
  - Input group's time-picker addon: React BapsDatepicker has no time-only mode.
  - The bare PrimeNG `p-inputgroup` example: React has no PrimeNG component.
  - Toolbar's list page: React has no icon-field or overlay-badge component.
- **React BapsTreeTable: `onToggle` is usable from TypeScript.** The props kept HTML's own `onToggle` (a toggle-event handler) alongside the kit's `(key, expanded)`, and no function satisfied both.
- **React BapsMenuItem: a caller's `onClick` or `onKeyDown` no longer replaces the row's own.** They were spread after the component's handlers, so passing either one dropped `onActivated`, the disabled guard and Enter / Space activation.
- **Badge: `badgeDisabled` hides the badge in React.** The skin's `display: inline-flex` outranked `[hidden]`, so every disabled badge still showed.
- **Select skin: React and Custom option hover in Sampark.** The option hover, focus and selected tint and bar read PrimeNG's `--p-primary-50` / `--p-primary-600` with a MyBKY hex fallback, so outside Angular a Sampark list hovered blue. The fallback is now a brand token (`--select-option-active-bg`, `--select-option-bar`); Angular is unchanged.
- **React tests: BlockUI no longer guesses a delay.** It polls for the mask, so a loaded machine stops failing it.
- **Inplace: the close button has a name by default.** PrimeNG leaves `closeAriaLabel` empty, so a `closable` inplace drew an unnamed icon button; `baps-inplace` and `BapsInplace` now default it to "Close".
- **MeterGroup: vertical bar fills the legend height.** PrimeNG 21.1.3 pins a vertical meter to its height at first render, taken before the icon font loads, so the legend overflowed by 8px. `baps-meter-group` drops the pin and the bar stretches to the row. Per-instance `brand="sampark"` now also sets the class on the host.
- **Button: outlined primary keeps the brand border and ink outside Angular.** `baps-button--primary baps-button--outlined` kept white text on no fill, and MyBKY kept its gradient. Now transparent with brand border and text, light brand tint on hover, as the Angular outlined primary measures (MyBKY #5f78b8 / #eef0f8, Sampark #c96868 / #fbf4f4). Affects React `BapsButton outlined` and Custom markup.
- **Overlays opened clipped inside their container when `appendTo` was bound but unset (patch).** `[appendTo]="x"` with `x` undefined beat the wrapper's `'body'` default, PrimeNG fell back to `'self'`, and the fixed mask/panel stayed inside any `transform` / `overflow: hidden` ancestor (Dialog on the Storybook Docs page opened squashed inside its preview box). Dialog, Popover, Menu, Datepicker, Password, AutoComplete, CascadeSelect, ColorPicker, ConfirmPopup, TableColumnConfig and TableSortConfig now treat undefined as `'body'`. Dialog / TableColumnConfig / TableSortConfig `appendTo` types widen to accept `undefined`.
- **MyBKY keyboard focus ring was invisible (minor: visible style change).** Material's base preset sets `focusRing` to width 0 / style none, so a Tab-focused MyBKY button drew no ring. The MyBKY preset now supplies 2px solid, offset 2px; components that set their own ring colour keep it.
- **Storybook: hidden-control args and the toolbar brand now reach the component (docs only).** `control: false` args were dropped before render, so `appendTo` arrived undefined and drawers/dialogs opened clipped on Docs pages; hidden controls now use `{ disable: true }`. Unset `brand` args are filled from the Design system toolbar, and `provideBapsBrand` follows it, so the Sampark view no longer renders MyBKY dialog shells.

- **Avatar: a photo avatar shows its hover (both brands, both frameworks).** An image avatar has no border, so the hover border colour had nothing to paint and only a faint shadow showed. Hover now draws the brand hover colour as a 1px ring outside the photo (Sampark `#d48787`, MyBKY `#5f78b8`), so nothing moves.
- **Docs: selected text shows in dark mode.** Docs pages have no PrimeNG variables, so the dark `::selection` resolved to transparent. It now falls back to the brand primary at 30%.
- **Docs landing: the hero lines up with the page.** A `padding` shorthand zeroed the side padding of `.wrap`, so the heading sat at the viewport edge.
- **Avatar docs: the Sampark Figma link opens the Sampark frame.** The page had only the MyBKY node.
- **Select family: list rows take their height from padding, not `min-height`.** Option rows (Select, MultiSelect, CascadeSelect, TreeSelect, AutoComplete) were held at 48px by `min-height`, which wrapped text could not grow past evenly. They are now 15px block padding in MyBKY and the Select row padding in Sampark, and AutoComplete options match the other lists.
- **AutoComplete (Sampark): the dropdown button is the input height.** It was 20px tall beside a 32px input.
- **CascadeSelect: the selected and active rows are tinted in the panel.** Both brands now mark the selected path as the other lists do.
- **Chips input: one focus ring and the input height.** The inner input drew its own ring and padding inside the field, so the Sampark field was 50px with two rings. It is now 32px (MyBKY 36px) with one.
- **MegaMenu docs: the open panel is not clipped.** The preview now leaves room under the bar for the 389px panel.
- **Button docs: Sampark XL is 42px, as measured.** The docs and snippet comments said 40px; long comments are shorter.
- **React BapsTable: the empty row gets the kit's empty styles.** The `p-datatable-empty-message` class was on the `<td>`, while every kit rule (centred text, Sampark's fill-the-body) keys off the row.
- **React BapsSelect and DataView: the loading icon spins.** `p-icon-spin` gets its animation from PrimeNG's runtime CSS, which React does not load; the kit partials now carry it (and stop it under reduced motion).
- **Docs: every React and Next snippet compiles as copied.** Table, column config and sort config examples used `COLUMNS`, `ROWS`, `FIELDS` and `useState` they never defined; they now carry their own data and imports and run with no props. Avatar, icon, indicator, tag, tabs, stepper, select, inplace and card examples had string arrays where a union prop is expected, a duplicate import, an icon name that does not exist (`search`), an undefined `fetchProducts`, or a link button outside Sampark. The indicator playground no longer rebuilds the component's DOM by hand.
- **Docs: Popover React examples use the real ref API.** They passed `visible`, `trigger` and `placement`, which `BapsPopover` does not take.

### Deprecated

- **InputMask `keydown` output (minor: deprecation, no behaviour change).** Use the new `inputKeydown`, which emits the same PrimeNG event. `keydown` still emits and is removed in the next major. Named like a DOM event, it also receives the native `keydown` that bubbles from the input, so a `(keydown)` binding on `baps-input-mask` fires twice per key (measured in the spec). Migration: `(keydown)="onKey($event)"` becomes `(inputKeydown)="onKey($event)"`.

### Changed

- **Contrast rulings 2026-12-28/29 (minor: visible style change, no API change).** Measured in the pre-production audit, ruled by the user, both frameworks:
  - Sampark filled primary and danger buttons, primary ghost and link text move from primary-60 `#c96868` (3.71:1 with white) to primary-80 `#b44141` (5.57:1); hover and active move to primary-100.
  - MyBKY warning buttons use dark ink `mono-900` on the amber gradient (white was 2.15–3.21:1).
  - Text fields, selects, input-number, chips, editor, file upload and input-group addons have a resting border at 3:1 on the field: MyBKY `#8f959a` grey (was `#e4ecf1`, 1.20:1), Sampark `#989494` (was `#e1e0e0`, 1.32:1). New tokens `formField.{mybky,sampark}.borderColor`.
  - Field hover and focus borders are darker than the resting border: MyBKY primary-600 (was primary-400, 2.22:1), Sampark mono-80 (was `#94928f`). New tokens `formField.{mybky,sampark}.focusBorderColor`.
  - The keyboard focus ring is 2px solid at 3:1 in both presets: MyBKY primary-600 (was a 30% tint), Sampark primary at 2px (was 1px). Checkbox and radio get their own 2px focus outline.
  - Muted text clears 4.5:1 on white and on the grey and tint surfaces it sits on: Sampark `text.muted` `#716e6e` (was mono-60 `#9f9c9c`, 2.72:1), MyBKY `text.muted` `#676e74` (was mono-500 `#6f777d`, 4.00–4.35 on mono-50 and blue-50). The Sampark table header and secondary text, MyBKY field hints and menu-item subtitles use it.
  - The PrimeNG presets' `{primary.color}` moves to the 700 step (MyBKY blue-700 `#4c6095` 6.15:1, Sampark primary-80 `#b44141` 5.57:1); hover and active move one step each. It is text on white (active tab, outlined and text buttons) and the fill under white text (selected day, chips). MyBKY ghost, link and outlined button text use blue-700 (was blue-600, 4.31:1). Internal-nav active item, bar and badge use the same steps (were 3.79 / 3.41:1 on the active wash). Alert and notification links and the Sampark navbar title read the hover step.
  - New status text steps: `color.{mybky,sampark}.error.text` (`#bc4547`, `#dc1418`). The warning and success text steps darken slightly to clear their tints as well as white (MyBKY warning `#94621a`, Sampark warning `#a26104`, Sampark success `#07834a`). Alert titles, field hints and menu-item danger text use them (Sampark error was 4.07–4.25:1, MyBKY error 3.81:1, warning 2.15–2.79:1).
  - Active tabs, segmented and Sampark date-range accents, the MyBKY selected day and the empty-state file chip use the same AA steps. Danger text buttons (confirm-popup reject) use the error text step (PrimeNG Material `#f44336` was 3.68:1).
  - Badge and button success, info, danger and warn fills come from the brand status ramps in both presets (they fell through to PrimeNG Material: `#4caf50` 2.77:1, `#03a9f4` 2.62:1, `#f44336` 3.68:1 under white). Warn keeps dark ink.
  - Sampark warning and success tag text clears 4.5:1 on its own tint, as MyBKY tag text already did: warning `#a26204` (was `#e08705`, 2.53:1), success `#07834a` (was `#089152`, 3.78:1).
- **Password colours move to kit tokens (minor: visible style change, no API change).** The strength meter used PrimeNG's Material slate (#cbd5e1 track, #F44336 / #FFC107 / #4CAF50, #475569 icon); it now uses the brand `border-default`, `state-error` / `-warning` / `-success` and `text-muted` tokens, and the overlay is the select panel (radius, border, shadow). Angular and React match.
- **Designer rulings 2026-12-04 (minor: visible style change, no API change).** Primary link rest colour moves to the step that clears WCAG AA (MyBKY `#4c6095` 6.15:1, Sampark `#b44141` 5.57:1); hover goes a step darker plus underline. Success and warning links use new `--color-{mybky,sampark}-{success,warning}-text` steps (4.65–4.70:1; were 2.75–4.05). Sampark `--warn` button and preset `warn` now render amber with Mono/100 ink. Sampark info avatar (HTML/CSS) takes the Sampark info ramp instead of MyBKY blue. MyBKY `baps-input-number` inside `baps-input-group` now joins the group frame as Sampark does.

### Added

- **GradientPicker gradient types (minor, additive, both frameworks).** `type`: `linear` (default), `radial`, `angular` (conic) or `diamond`. `showType` adds a pressed-button row to pick one, and `typeChange` emits it (React: `type` / `defaultType` / `onTypeChange` / `showType`). `bapsGradientCss(stops, angle, type)` and `BAPS_GRADIENT_TYPES` are exported. The angle row shows only for linear and angular.
- **ContextMenu destructive item.** `styleClass: 'baps-menu-item--danger'` on a MenuItem paints it in the brand error colour, at rest, on hover and on keyboard focus, in light and dark, in both brands. A danger row in TieredMenu keeps the error colour on keyboard focus too.
- **Tag docs: Count, Selectable single, Selectable multiple and Selectable removable examples**, built on `baps-tag-group`, with React and Custom tabs.

- **`baps-toggleswitch` `ariaLabel` (minor, additive).** Names a switch that has no visible `label`, such as one in a menu row; passed to the PrimeNG input as `aria-label`. React already takes `aria-label` as a native prop, so both frameworks match. The menu-item Switch slot story uses it, which clears the two axe `label` findings from the a11y sweep.
- **React `BapsEditor` (`@org/ui-kit-react`, minor); Editor toolbar and picker colours move to kit tokens (visible style change, no API change).** PrimeNG Editor's markup and behaviour on Quill 2, which stays an optional peer loaded lazily on the client: the default and compact Figma bars, `n / max` count, `invalid`, `disabled` (read-only, toolbar hidden), attach button (`onAttach`), and controlled `value` / `onChange` with PrimeNG's semantics (semantic HTML, `null` when empty). The text area is named with `ariaLabel` or `ariaLabelledBy`, and each picker's focusable label carries the picker's name. New `_editor-quill.scss` is the Quill structure PrimeNG injects at runtime, generated from @primeuix/styles 2.0.3. _editor.scss sets PrimeNG's editor tokens to kit tokens per brand, so in both frameworks the toolbar icons, their hover, the picker panel, its options and its shadow move off PrimeNG's slate (#475569 icons, #0f172a hover and options, #f1f5f9 button hover and option focus) to brand text, mono and dropdown-shadow tokens. Checked against Angular in Storybook in both brands for the default, compact and disabled variants: rest, hover, focus ring, Bold active, typed HTML, count and the size picker all match. The node test covers markup only, because Quill does not run under jsdom; Editor has no Custom tab. STATUS: DataView and Editor are DONE, so every Angular component has a React port.
- **Docs: a Custom tab for every example that has React code.** `tools/gen-custom-snippets.mjs` renders each React snippet in jsdom and writes its markup to `<component>.custom.generated.ts`; the framework tabs show it where no Custom snippet is written by hand. Ids are normalised and the output is the same on every run (`--check` fails on a stale file). `tools/check-custom-drift.mjs` compares that markup, with the kit CSS, against the live Angular story in both brands. Docs tooling only, no package change.
- **React `BapsDatepicker` `inputIcon` (`@org/ui-kit-react`, minor, additive).** The glyph inside the input when `iconDisplay="input"`, as Angular's `inputicon` template; the calendar stays the default.
- **React `BapsMultiSelect` `lockedValues`, `keepOneSelected`, `chipOverflow` and `footer` (`@org/ui-kit-react`, minor, additive).** Locked options stay selected and show disabled with no remove icon; `chipOverflow` shows the first N chips and a `+N` chip.
- **React `BapsInputNumber` `buttonLayout` and `step` (`@org/ui-kit-react`, minor, additive).** `horizontal` (the default, which keeps React's previous look), `stacked` or `vertical`, as Angular.
- **React `BapsDataView`, Select `loading` / `toggleOnClick`, Listbox props (`@org/ui-kit-react`, minor, additive).** DataView renders PrimeNG's markup with list and grid layouts, header, footer and sort, styled by the shared `_data-view.scss`.
- **Docs: React and Next examples for Form field dropdowns, Sampark horizontal field and input shell, Datepicker custom icon and Sampark today, Avatar HTML/CSS, and the MultiSelect state examples.**
- **React `BapsConfirmPopup` (`@org/ui-kit-react`, minor).** PrimeNG ConfirmPopup's markup and behaviour: a small alertdialog with an arrow, portalled to <body> and placed under the element that asked (above it when there is no room). The accept button takes focus by default; Escape rejects; accept and reject return focus to the target; a click outside, scroll or resize closes it; Tab stays inside. Buttons are `BapsButton` small. `BapsConfirmProvider` now routes a `confirm()` with a `target` to the popup instead of the dialog, as `baps-confirm-popup` does in Angular (`target` and `defaultFocus` join `BapsConfirmOptions`). A new canonical `confirm-popup.css`. It matches Angular in both brands. Docs gain React, Next.js and Custom tabs, and `tools/check-confirm-popup-drift.mjs` checks the Custom markup against the live popup.
- **React `BapsPickList` (`@org/ui-kit-react`, minor).** PrimeNG PickList's markup and behaviour on the shared reorder list: source and target lists, controlled (`source` / `target` with change handlers) or seeded, move selected, move all, double-click to move, drag between lists, reorder controls, filter, and `keepSelection`. Move all moves only the rows the filter shows, as PrimeNG does. New canonical `_pick-list.scss` adds what PrimeNG's picklist style injects at runtime on top of the order-list partial, with PrimeNG v21 preset values as fallbacks so Angular keeps its own tokens. The docs page has React, Next.js and Custom tabs for both examples; `tools/check-pick-list-drift.mjs` diffs the Custom markup against the live Angular story in both brands. Two order-list partial fixes, which also apply to React and Custom OrderList: the move buttons no longer shrink to 32px with no padding in Sampark when button.css loads after the partial (the controls rule now outranks `.baps-button.baps-sampark`), and the empty message gets PrimeNG’s 12px 16px padding. Checked against Angular in Storybook, both brands. Known differences: Angular leaves the empty target blank, while React shows "No available options". In Angular a double-click toggles the row on and off before PrimeNG moves the selection, so nothing moves; React moves the row.
- **React `BapsTree` (`@org/ui-kit-react`, minor); Tree filter icon moves to a kit token (visible style change, no API change).** PrimeNG Tree markup and behaviour on `.p-tree[bapstree]`: toggle, `selectionMode` single / multiple / checkbox (checkbox propagates down and up and derives the half-checked state, as PrimeNG does), controlled `selection` or uncontrolled, `filter` with lenient or strict mode that keeps matching branches and still selects the original nodes, loading mask, empty message, node templates and drag and drop between trees with `validateDrop`. Keyboard follows PrimeNG: Up/Down walk visible nodes, Right expands then enters, Left collapses or goes to the parent, Enter/Space select. React keeps a single roving tab stop; Angular PrimeNG leaves a stray `tabindex=0` on the previously focused node. Virtual scroll and the context menu are not ported. The shared tree.css moves the Angular skin onto the PrimeNG structure for both frameworks; checked in Storybook against Angular in both brands for rest, hover, selected, checkbox states, keyboard walk and filter field. The filter search icon was the theme slate #475569; it is the brand text-secondary token in both frameworks.
- **React `BapsColorPicker` (`@org/ui-kit-react`, minor).** PrimeNG ColorPicker's markup and behaviour: a swatch that opens a panel with a saturation/brightness square and a hue strip, portalled to <body>, or the panel `inline`. Drag either with mouse, pen or touch. Space toggles the popup; Escape, Tab and an outside click close it. Props: `format` ('hex' | 'rgb' | 'hsb', and the value type follows it), `value` / `defaultValue` / `onChange`, `defaultColor`, `disabled`, `inputId`, `ariaLabel`, `appendTo`, `onShow` / `onHide`. PrimeNG's colour maths is exported too (`hexToRgb`, `rgbToHsb`, `hsbToRgb`, `hsbToHex`), so values match Angular's. A new canonical `color-picker.css` carries the structure PrimeNG injects at runtime. It matches Angular at rest, open, inline and disabled, in both brands. Docs gain React, Next.js and Custom tabs for all 6 examples.
- **React `BapsOrderList` (`@org/ui-kit-react`, minor).** PrimeNG OrderList's markup and behaviour: a listbox you reorder with four buttons (Move Up, Top, Down, Bottom). The buttons are `BapsButton` secondary with PrimeNG's angle icons, and stay disabled until something is selected. Props: `value` / `defaultValue` / `onReorder`, `selection` / `defaultSelection` / `onSelectionChange`, `dataKey`, `optionLabel`, `renderItem`, `header`, `filterBy` with placeholder and match mode, `controlsPosition`, native `dragdrop`, `metaKeySelection`, `stripedRows`, `scrollHeight`, `emptyMessage`, `moveLabels`, disabled. Arrow keys, Home and End move focus; Enter or Space selects. The list lives in a shared internal `ReorderList`, which PickList will reuse. A new canonical `order-list.css` carries the structure PrimeNG injects at runtime over the listbox, input and button skins. It matches Angular for basic, filter, drag-drop and controls-right in both brands. Docs gain React, Next.js and Custom tabs for all 4 examples.
- **React `BapsCascadeSelect` (`@org/ui-kit-react`, minor).** PrimeNG CascadeSelect's markup and behaviour: a combobox that opens a tree of nested lists portalled to <body>. Groups fly out to the right, or stack inline below `breakpoint` (960px). Arrow keys move within a level, Right and Left enter and leave a group, Enter or Space picks a leaf, Escape closes, Backspace clears. Props: `optionGroupChildren` per level, `optionValue`, `optionDisabled`, `showClear` (a real button), `loading`, `renderOption`, `header` / `footer`, `focusOnHover`, sizes, filled, invalid, disabled and fluid. Values match their option deeply, as in PrimeNG. A new canonical `cascade-select.css` carries the structure PrimeNG injects at runtime over the shared select skin. It matches Angular at rest, open on desktop and open stacked, in both brands, with sizes, filled, invalid, disabled, loading and clear. Docs gain React, Next.js and Custom tabs for all 8 examples.
- **React `BapsSpeedDial` (`@org/ui-kit-react`, minor); SpeedDial MyBKY action focus ring moves to a kit token (visible style change, no API change).** PrimeNG SpeedDial markup, layout maths and keyboard model: `direction` (8 ways), `type` linear / circle / semi-circle / quarter-circle with `radius`, staggered `transitionDelay`, `visible` / `onVisibleChange` (or uncontrolled), `mask`, `disabled`, `hideOnClickOutside`, `rotateAnimation`, `showIcon` / `hideIcon`, per-action `tooltipOptions`, `button` and `item` render props, `onClick` / `onShow` / `onHide`. Arrows from the button open the dial and walk the actions; Home / End, Enter / Space and Escape behave as in PrimeNG. New `_speed-dial.scss` carries the structure PrimeNG injected plus the button skin from the kit button tokens (primary rounded main button, secondary small actions), so React needs no PrimeNG button CSS. The MyBKY action focus ring reads `text-secondary` (was slate #475569). Rest, hover, open, focus, disabled, mask and arc positions measured against Angular in a browser in both brands, plus a keyboard walk-through step by step. PrimeNG sizes an offset to centre arc actions on the button; inside baps-speed-dial it measures 0, so React keeps it at 0 to match. Docs: React / Next.js tabs on all 8 examples.
- **React `BapsOrganizationChart` (`@org/ui-kit-react`, minor).** PrimeNG OrganizationChart markup: nested tables with connector lines, `collapsible` toggles (Enter / Space, `aria-expanded`), fold state seeded from `node.expanded`, `preserveSpace`, `selectionMode` single or multiple with `selection` / `onSelectionChange`, `onNodeSelect` / `onNodeUnselect` / `onNodeExpand` / `onNodeCollapse`, a `node` render prop and `togglerIcon`. `node.styleClass` and `selectable: false` work as in PrimeNG. `_org-chart.scss` now carries the structure PrimeNG injected at runtime, so React needs no PrimeNG CSS; Angular colours are unchanged. Rest, hover, selected and toggle measured against Angular in a browser in both brands. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsCarousel` (`@org/ui-kit-react`, minor); Carousel colours move to kit tokens (visible style change, no API change).** PrimeNG Carousel markup and paging maths: `numVisible` / `numScroll`, a short last page that shows the final full set, `circular` with clones at both ends that wrap without a jump, `responsiveOptions` (re-measured on resize), `orientation="vertical"` with `verticalViewPortHeight`, `autoplayInterval` (any navigation stops it; `aria-live="polite"` while playing), touch swipe, prev / next arrows that grey out at the ends, page dots with Left / Right moving focus between them. `page` / `onPageChange`, `item` render prop, `header` / `footer`, `previousIcon` / `nextIcon`, and the arrow and dot labels (PrimeNG's defaults). New `_carousel.scss` carries the skin PrimeNG injected with kit tokens: dots on `border-default` / `primary-default` (was slate), their hover halo on `text-primary`, and the arrows drawn from the button tokens (secondary ghost ink and hover tint, Sampark 32px), so React needs no PrimeNG button CSS; the MyBKY arrow focus ring reads `text-secondary` (was slate #475569). Navigation measured step by step against Angular in a browser: same items, dot and track position after every arrow and dot click, circular wrap included. One difference: PrimeNG marks every item hidden on first load of a circular carousel until the first move; React marks the visible ones. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsDock` (`@org/ui-kit-react`, minor).** PrimeNG Dock markup and keyboard model: the list takes focus as `role=menu` with `aria-activedescendant`, focus lands on the first item, Left / Right (top and bottom docks) or Up / Down (left and right docks) step through enabled items, Home / End jump, Enter / Space run the item. `position`, `breakpoint` (below it the list scrolls), `item` render prop for images, badges, `onFocus` / `onBlur`. Item ids are unique per dock (PrimeNG reuses "0", "1" on every dock on the page). New `_dock.scss` carries the skin PrimeNG injected, so `dock.css` styles React on its own; the focus ring reads the brand tokens. Measured equal Angular vs React in both brands. Docs: React / Next.js tabs on all 3 examples.
- **React `BapsPanelMenu` (`@org/ui-kit-react`, minor); PanelMenu colours move to kit tokens and Angular rows lose a stray 40px indent (visible style change, no API change).** PrimeNG PanelMenu markup (headers as `role=button` with `aria-controls`, a `role=region` per panel, rows as a `role=tree`) and keyboard model: Up / Down / Home / End walk the headers and Down enters an open panel, Enter / Space toggle; inside a panel Up / Down walk the visible rows and step out to the neighbouring header at either end, Right opens a row and Left closes it or moves to its parent, Enter / Space run it, type-ahead. One panel at a time unless `multiple`; `expanded` on an item opens it on first render. `item`, `headerIcon` and `submenuIcon` render props replace the Angular templates. New `_panel-menu.scss` carries the skin PrimeNG injected with kit tokens for the slate defaults, so `panel-menu.css` styles React on its own. PrimeNG 21 wraps each tree in a second `<ul>`, which picked up the browser's 40px list indent and 1em margins in Angular; the wrapper is now reset, so rows sit where PrimeNG's own demo puts them. The menu family's React base rules also give icons the theme's 1rem box, which Angular took from the theme (PanelMenu chevrons were 14px in React, 16px in Angular). Colours, hover fill, icons and indent measured equal Angular vs React in both brands. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsMegaMenu` (`@org/ui-kit-react`, minor); MegaMenu colours move to kit tokens, panel rows get the kit list row, the collapsed-bar button gets a focus ring (visible style change, no API change).** PrimeNG MegaMenu markup (role=menubar, column grid sized by column count, a labelled `role=menu` list per group) and keyboard model: Left / Right walk the bar, Down opens a panel at its first row and walks the rows, Right / Left inside a panel jump to the next / previous column, Home / End, Enter / Space, Escape back to the bar, Tab, type-ahead; `orientation="vertical"` opens panels with Right and closes them with Left from the first column. Click opens, hover then follows, a chosen row closes; outside click and resize close. `start` / `end` slots, `scrollHeight`, and below `breakpoint` the menu button collapses the bar. The model types are `BapsMegaMenuItem` (columns of `BapsMegaMenuGroup`s of `BapsMegaMenuLink`s). New `_mega-menu.scss` carries the skin PrimeNG injected with kit tokens for the slate defaults, so `mega-menu.css` styles React on its own; in both frameworks panel rows now take the overlay-list fill and accent bar on hover and keyboard focus, icons are `text-muted`, and the menu button draws the brand focus ring. Colours, hover fill and icons measured equal Angular vs React in both brands. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsAutocomplete` (`@org/ui-kit-react`, minor).** PrimeNG AutoComplete's markup and behaviour: a combobox input that asks `onComplete` for matches after `delay`, a listbox panel portalled to <body>, arrow keys, Enter and Escape, `dropdown` (blank or current query), `forceSelection`, `showClear` (a real button), groups, `renderItem`, `header` / `footer`, `autoOptionFocus`, `selectOnFocus`, `focusOnHover`, sizes, filled, invalid, disabled, fluid. No virtual scroller: cap the suggestions instead. New canonical `autocomplete.css` carries the structure PrimeNG injects at runtime over the shared select skin. Matches Angular at rest, on dropdown hover, and open with a focused option in both brands. Docs gain React / Next.js / Custom tabs for all 14 examples.
- **React `BapsMenubar` (`@org/ui-kit-react`, minor); Menubar colours move to kit tokens, submenu rows get the kit list row, the collapsed-bar button gets a focus ring (visible style change, no API change).** PrimeNG Menubar markup (role=menubar, angle-down on root groups, submenus labelled by their item) and keyboard model: Left / Right walk the bar, Down / Up open a dropdown at its first / last item, Right / Left inside a dropdown move to the next / previous root, Escape closes; click opens, hover then follows, a chosen item closes. `start` / `end` slots, `autoHide` / `autoHideDelay`, and below `breakpoint` the menu button collapses the bar. New `_menubar.scss` carries the skin PrimeNG injected with kit tokens for the slate defaults, so `menubar.css` styles React on its own. In both frameworks, dropdown rows now take the overlay-list fill and accent bar on hover and keyboard focus (was a plain slate fill), and the menu button draws the brand focus ring (Material had none). Colours, hover fill and icons measured equal Angular vs React in both brands. Docs: React / Next.js tabs on all 3 examples.
- **React `BapsContextMenu` (`@org/ui-kit-react`, minor); ContextMenu colours move to kit tokens and keyboard focus gets the hover row (visible style change, no API change).** Opens at the pointer on right-click of `target` (a ref or element), anywhere with `global`, on long-press (`pressDelay`) on touch, or from `ref.show(event)`; flips at the viewport edge, portals to body, focuses the list and closes on outside click, Escape or a chosen item. Same keyboard model and markup as BapsTieredMenu (shared engine). New `_context-menu.scss` carries the skin PrimeNG injected (slate to `surface-card` / `border-default` / `text-primary` / `text-muted`, panel border stays transparent), so `context-menu.css` styles React on its own. overlay-list now gives a keyboard-focused ContextMenu row the same fill and accent bar as hover, as TieredMenu and Menu already had; it was a plain slate fill. Measured equal Angular vs React in both brands, hover included. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsTieredMenu` (`@org/ui-kit-react`, minor); TieredMenu colours move to kit tokens (visible style change, no API change).** PrimeNG TieredMenu markup and keyboard model (aria-activedescendant on the list; Arrow keys, Home, End, Enter / Space, Escape, Tab, type-ahead; Right opens and Left closes a submenu; disabled items and separators are skipped), inline or as a popup opened with `ref.toggle(event)` that portals to body and closes on outside click, resize and scroll. Submenus flip to the other side at the viewport edge and stack below `breakpoint`. `item` and `submenuIcon` render props replace the Angular templates. New `_tiered-menu.scss` carries the skin PrimeNG injected, so `tiered-menu.css` styles React on its own; PrimeNG's slate panel, border, separator and ink are now `surface-card`, `border-default` and `text-primary`, and item and submenu icons `text-muted` (was #475569), in Angular too. Hover fill, accent bar and focus row stay overlay-list's; measured equal Angular vs React in both brands. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsTerminal` (`@org/ui-kit-react`, minor).** PrimeNG Terminal's markup and behaviour: welcome message, command history with responses, a named prompt input (default "Command"). `onCommandSubmit` gets `{ command, respond }`, the same shape as Angular's `(commandSubmit)`; `respond` may be called later, and a response scrolls the terminal to the bottom. New canonical `terminal.css` writes PrimeNG's preset colours as the kit tokens they resolve to, per brand. Matches Angular at rest and with an answered command in both brands; `check-standalone` now covers Terminal. Docs gain React / Next.js / Custom tabs.
- **React `BapsImageCompare` (`@org/ui-kit-react`, minor).** PrimeNG ImageCompare's markup: `left` and `right` images over a named range input (default "Compare images", or `ariaLabelledby`). The slider writes `--p-imagecompare-scope-x`, which the new canonical `image-compare.css` turns into the top image's clip, mirrored under RTL with no script. PrimeNG's slate focus halo becomes the kit border token in both frameworks. Matches Angular at rest, focused, moved and hovered in both brands; `check-standalone` now covers ImageCompare. Docs gain React / Next.js / Custom tabs.
- **React `BapsSteps` (`@org/ui-kit-react`, minor); Steps colours move to kit tokens (visible style change, no API change).** PrimeNG Steps markup with its roving tabindex (Arrow keys, Home, End; Enter / Space select when not `readonly`); `url` replaces the Angular-only `routerLink`. `_steps.scss` now carries the whole skin, so `steps.css` styles React on its own. PrimeNG's slate separator and number ring (#cbd5e1), label and number ink (#475569) and white number fill are now the brand `border-default`, `text-secondary` and `surface-card` tokens, in Angular too; measured equal in both brands. Docs: React / Next.js tabs on all 4 examples.
- **React `BapsImage` (`@org/ui-kit-react`, minor).** PrimeNG Image's markup and preview: hover mask (custom `indicator`), a portalled dialog with rotate, zoom (0.5–1.5) and close, Escape and a focus trap, `previewImageSrc` for a large original. New canonical `image.css` carries the mask, toolbar and actions with kit tokens instead of slate, in both frameworks; it replays standalone, so `check-standalone` now covers Image. Docs gain React / Next.js / Custom tabs.
- **React `BapsInplace` (`@org/ui-kit-react`, minor).** `display` until a click or Enter, then `content` (a node, or a function given `close`); controlled or not, `closable`, `disabled`, `preventClick`, `closeIcon`, `onActivate` / `onDeactivate`. New canonical `inplace.css`: PrimeNG's structure and per-brand padding and focus ring, with kit tokens for the hover fill and ink and the focus halo instead of slate, in both frameworks. Hover, focus and colours match Angular in both brands. Docs gain React / Next.js / Custom tabs.
- **React `BapsScrollTop` (`@org/ui-kit-react`, minor).** Shows past `threshold` of window or parent scroll and scrolls back up (`target`, `behavior`, `icon` class or element, `buttonAriaLabel`). It is the kit icon-only primary button, round, placed as PrimeNG places it (fixed, or sticky in the parent); new `scroll-top.css`. Size, fill, radius and offset match the Angular button in both brands (1px offset from Angular's inline p-button host). Docs gain React / Next.js / Custom tabs.
- **React `BapsBlockUI` (`@org/ui-kit-react`, minor).** Masks a target (`RefObject` or element) or, without one, the whole page with its scroll locked, as PrimeNG does; `blocked`, `autoZIndex`, `baseZIndex`, children centred on the mask. `block-ui.css` now carries the mask PrimeNG injects (scrim, radius, fade, reduced motion), so it renders without PrimeNG; mask ink is the kit light mono instead of slate `#e2e8f0`, both frameworks. Computed mask styles match Angular in both brands. Docs gain React / Next.js / Custom tabs.
- **React `BapsMeterGroup` (`@org/ui-kit-react`, minor).** PrimeNG MeterGroup's markup and maths (`value`, `min`, `max`, `orientation`, `labelPosition`, `labelOrientation`; `label` / `start` / `end` render props), server-renderable. New canonical `meter-group.css` carries the structure PrimeNG injects, with the kit border colour for the track instead of slate `#cbd5e1`, and four brand-aware segment colours `--baps-meter-group-primary` / `-success` / `-warning` / `-info` that replace the `--p-*` palette in the examples. Computed styles match the Angular render in all five stories, both brands. Docs gain React / Next.js / Custom tabs.
- **React `BapsButtonGroup` (`@org/ui-kit-react`, minor).** A `role="group"` bar that joins `BapsButton` children: inner corners squared, shared borders collapsed. `button-group.css` now carries button and icon, so it renders on its own. Docs gain React / Next.js / Custom tabs.
- **React `BapsPriority` (`@org/ui-kit-react`, minor).** `level`, `label`, `interactive`, `brand`; the same baps-priority markup and `priority.css`, server-renderable. Docs gain React / Next.js tabs.
- **React `BapsInputOtp` (`@org/ui-kit-react`, minor).** PrimeNG InputOtp's behaviour (advance on type, Backspace / arrows between cells, paste and SMS autofill fill every cell, `integerOnly`) on its p-inputotp markup; `length`, `separator`, `invalid`, `disabled`, `readOnly`, `inputId`. `input-otp.css` now composes the input skin, so it renders on its own; Angular loads the partial from the global bundle instead of `styleUrls` (no visual change, measured). Docs gain React / Next.js tabs.
- **React `BapsPassword` (`@org/ui-kit-react`, minor).** Strength meter overlay, `toggleMask`, `showClear`, PrimeNG's medium/strong regexes and labels, `header` / `footer` / `content` slots, `getPasswordStrength()`. Renders PrimeNG's p-password markup on the new canonical `_password.scss`; the eye and clear icons are keyboard-operable (role=button, Enter/Space). Password docs gain React / Next.js tabs on all 14 examples.
- **`chart.js` 4.6.3 in the workspace** for the planned `baps-chart`; not yet a `@org/ui-kit` peer, so consumers need nothing. See `docs/VERSIONING-AND-UPGRADE.md`.
- **Carousel — `baps-carousel` wraps PrimeNG Carousel ([primeng.dev/carousel](https://primeng.dev/carousel)).** `value`, two-way `page`, `numVisible` / `numScroll`, `responsiveOptions`, horizontal or vertical, `circular`, `autoplayInterval` (docs warn: no pause control, WCAG 2.2.2); `item`, `header`, `footer`, `previousicon`, `nexticon` templates. PrimeNG 21.1.3 gaps fixed in the wrapper: a `pTemplate="header"` never showed (drawn from `#header` only), and the icon-only arrows had no accessible name (label on the `p-button` host) and carried `autofocus="true"`; the arrows now get the locale label and `autofocus: false` under the caller's `prevButtonProps` / `nextButtonProps`. Known PrimeNG gap, documented: in `circular` mode the cloned end items are not `aria-hidden`. Playground, Basic, Circular and Vertical stories; docs and spec.
- **Dock — `baps-dock` wraps PrimeNG Dock ([primeng.dev/dock](https://primeng.dev/dock)).** Icons pinned to the bottom, top, left or right edge of a `position: relative` container; `item` template (usually an image); `focused` / `blurred` outputs. PrimeNG 21.1.3 drew `routerLink` items from the `#item` ContentChild only, so a `pTemplate="item"` was dropped for them; the wrapper re-declares it as `#item`. PrimeNG 21.1.3 no longer magnifies the hovered item, and the docs say so. Playground, Basic and Icons stories; docs and spec.
- **PanelMenu — `baps-panel-menu` (also `baps-panelmenu`) wraps PrimeNG PanelMenu ([primeng.dev/panelmenu](https://primeng.dev/panelmenu)).** Vertical collapsible panels with nested rows; `multiple`; `item`, `headericon` and `submenuicon` templates. Two PrimeNG 21.1.3 gaps fixed in the wrapper: a `pTemplate="item"` left every header empty (it hides the default header but draws only the `#item` ContentChild), so the template is re-declared as `#item`; and closed headers carried no `aria-expanded` (bound to `item.expanded`, undefined until first opened), so the wrapper writes `"false"`. Playground, Basic, Multiple and Template stories; docs and spec.
- **MegaMenu — `baps-mega-menu` (also `baps-megamenu`) wraps PrimeNG MegaMenu ([primeng.dev/megamenu](https://primeng.dev/megamenu)).** Bar whose items open panels of grouped links in columns; horizontal or vertical; collapses to a menu button below `breakpoint`. `start`, `end`, `item`, `submenuicon`, `button` and `buttonicon` templates (PrimeNG's `menuicon` is stored but never drawn in 21.1.3, so it is not offered). PrimeNG 21.1.3 passes `ariaLabel` / `ariaLabelledBy` to its root list but never writes them, so the bar had no accessible name; the wrapper writes them. Playground, Basic, Vertical and Template stories; docs and spec.
- **Menubar — `baps-menubar` (also `baps-menu-bar`) wraps PrimeNG Menubar ([primeng.dev/menubar](https://primeng.dev/menubar)).** Horizontal bar with drop-down submenus, collapsing to a menu button below `breakpoint`; `start`, `end`, `item`, `menuicon` and `submenuicon` templates; `focused` / `blurred` outputs. PrimeNG 21.1.3 stores a `pTemplate="item"` but hands its submenus only the `#item` ContentChild, so `pTemplate="item"` drew nothing; the wrapper re-declares it as `#item`. Submenu rows use the preset hover, not the overlay-list accent bar. Playground, Basic and Template stories; docs and spec.
- **ContextMenu — `baps-context-menu` (also `baps-contextmenu`) wraps PrimeNG ContextMenu ([primeng.dev/contextmenu](https://primeng.dev/contextmenu)).** Opens on right-click (long-press on touch) over `target`, anywhere with `global`, or from code with `show(event)` for list and table rows. `appendTo` defaults to `'body'` and the brand rides on the panel; `item` and `submenuicon` templates; `shown` / `hidden` outputs. Playground, Basic, Global and Rows stories; docs and spec.
- **TieredMenu — `baps-tiered-menu` (also `baps-tieredmenu`) wraps PrimeNG TieredMenu ([primeng.dev/tieredmenu](https://primeng.dev/tieredmenu)).** Inline or popup (`toggle(event)`, `show`, `hide`); `appendTo` defaults to `'body'` and the brand rides on the popup panel, as in `baps-menu`; `item` and `submenuicon` templates; `shown` / `hidden` outputs. The host is inline-block: PrimeNG gives the inline menu only a min-width, so as a block it filled its container and its submenus covered it instead of opening beside it. Rows take the existing overlay-list skin. The jsdom `matchMedia` stub moved from the SplitButton spec to `test-setup.ts`, since TieredMenu, ContextMenu, Menubar and MegaMenu all need it.
- **Steps — `baps-steps` wraps PrimeNG Steps ([primeng.dev/steps](https://primeng.dev/steps)).** model, activeIndex (two-way), readonly, exact, styleClass, brand. PrimeNG Steps injects `ActivatedRoute`, so an app without `provideRouter()` got NG0201; the wrapper uses the app's route when there is one and the root Router's root route otherwise. Playground, Basic, Interactive and Controlled stories; docs and spec.
- **ButtonGroup — `baps-button-group` (also `baps-buttongroup`) wraps PrimeNG ButtonGroup ([primeng.dev/button#buttongroup](https://primeng.dev/button#buttongroup)).** Projects `baps-button`s into one `role="group"` bar. PrimeNG squares the inner corners by counting `p-button` siblings, which never matched inside `baps-button` hosts; the new `button-group` style partial counts `baps-button` instead. Playground, Basic and Outlined stories; docs and spec.
- **Terminal — `baps-terminal` wraps PrimeNG Terminal ([primeng.dev/terminal](https://primeng.dev/terminal)).** welcomeMessage, prompt, styleClass. The wrapper provides its own TerminalService per instance and exposes a `(commandSubmit)` output whose event carries `respond()`, so no rxjs reaches the public API; the prompt input gets an accessible name (`ariaLabel`, default "Command"), which PrimeNG 21.1.3 leaves out. Playground + Basic stories; docs and spec.
- **ImageCompare — `baps-image-compare` (also `baps-imagecompare`) wraps PrimeNG ImageCompare ([primeng.dev/imagecompare](https://primeng.dev/imagecompare)).** `left` / `right` templates and `tabindex`. Two fixes over raw PrimeNG 21.1.3: the range input people operate gets the accessible name (`ariaLabel`, default "Compare images", or `ariaLabelledby`) instead of PrimeNG's role-less root `<div>`; new `_image-compare.scss` makes the root a block so PrimeNG's 16:9 `aspect-ratio` applies (it collapsed to the 20px slider). Stories for Basic and Responsive; docs and spec.
- **Image — `baps-image` wraps PrimeNG Image ([primeng.dev/image](https://primeng.dev/image)).** src, srcSet, sizes, the three previewImage* inputs, alt, width, height, loading, preview, imageClass, imageStyle, styleClass and appendTo at PrimeNG's defaults; outputs `shown` / `hidden` / `imageError`; `indicator`, `image`, `preview` and toolbar-icon templates. Stories for Basic, Preview, Preview Image, Template; docs and spec.
- **ScrollTop — `baps-scroll-top` (also `baps-scrolltop`) wraps PrimeNG ScrollTop ([primeng.dev/scrolltop](https://primeng.dev/scrolltop)).** target, threshold, icon, behavior, styleClass, style, buttonProps at PrimeNG's defaults and the `icon` template. Two fixes over raw PrimeNG 21.1.3: the button gets an accessible name (`buttonAriaLabel`, default "Scroll to top", passed through `buttonProps.ariaLabel` because PrimeNG puts it on the `<p-button>` host, not the `<button>`), and `target="parent"` watches the box the tag sits in rather than the wrapper host. Stories for Basic and Element; docs and spec.
- **BlockUI — `baps-block-ui` (also `baps-blockui`) wraps PrimeNG BlockUI ([primeng.dev/blockui](https://primeng.dev/blockui)).** `blocked`, `autoZIndex`, `baseZIndex`, `styleClass` at PrimeNG's defaults; `target` also takes a plain element reference (PrimeNG needs a `getBlockableElement()` component), no target blocks the page. New `_block-ui.scss` centres the mask content, which PrimeNG 21.1.3 leaves in the top-left corner. Stories for Basic, Template, Document; docs and spec.
- **MeterGroup — `baps-meter-group` (also `baps-metergroup`) wraps PrimeNG MeterGroup ([primeng.dev/metergroup](https://primeng.dev/metergroup)).** `MeterItem` values with PrimeNG's inputs at its own defaults (min, max, orientation, labelPosition, labelOrientation) and the `label` / `meter` / `start` / `end` / `icon` templates. The templates are re-declared under PrimeNG's `#name` refs because PrimeNG 21.1.3 never renders a `pTemplate="label"` (spec covers it). Stories for the 7 PrimeNG demo sections; docs and spec.
- **Inplace — `baps-inplace` wraps PrimeNG Inplace ([primeng.dev/inplace](https://primeng.dev/inplace)).** `display` / `content` / `closeicon` templates forwarded, `closeCallback` in the content context, PrimeNG's inputs at its own defaults (`active` two-way, `disabled`, `preventClick`, `closeIcon`, `closeAriaLabel`, deprecated `closable`), outputs `activated` / `deactivated`. Stories for the 4 PrimeNG demo sections (Basic, Input, Image, Lazy); docs and spec. No skin of its own: the preset styles the display.
- **Tokens (designer rulings 2026-12-04).** `--space-12`, `--space-16`, `--border-width-2`, `--radius-sampark-xs`, `--font-letter-spacing-wide`, `--shadow-mybky-dropdown`, `--avatar-sampark-info-*`, `--button-sampark-danger-*` (primary maroon, as SPM dev ships), `--button-sampark-warning-*`, `--navbar-menu-button-{background,hover-background,text-color}`, `--color-{mybky,sampark}-{success,warning}-text`. Menu shadow and letter-spacing, chips-input slot and transition, TreeSelect guide line and toggle radius, and the navbar menu button now read tokens; rendered values unchanged.
- **PrimeNG-Angular snippets for 34 examples** that showed only React / Next.js: stepper (10), accordion (6), badge (6), drawer (5), multi-select and tree-select Sizes / Brands, avatar HtmlCssTypes, divider SamparkHeaderSeparator, listbox RichTemplatePanelList.

- **Segmented `variant="tabs"`** — the SPM tab strip, measured on dev (Project detail and Dashboard): content-width tabs with 12px side padding, tinted resting tab (Sampark Mono α2), hover to α4 with a 1.03 lift, selected tab with a 1px accent ring and the S shadow, 2px accent focus ring, no ring on the box. `optionCount` (Angular) / `option.count` (React) shows a counts badge after the label. Story, spec, React test, snippets and docs tab. React `BapsSegmented` no longer leaks `value` / `defaultValue` / `onValueChange` onto the host element.
- **InputMask: React twin, framework snippets, canonical `_input-mask.scss`, Show clear story.** `BapsInputMask` in `@org/ui-kit-react` runs PrimeNG InputMask's own engine (ported from `primeng-inputmask.mjs`: caret, shift left/right, `slotChar`, optional `?` part, `autoClear`, `unmask`, `keepBuffer`, Escape restore) on the same `p-inputmask` markup and kit input skin, with `value` / `onValueChange`, `onComplete`, `onClear`, `showClear` and a `focus()` / `clear()` ref. The new `input-mask/_input-mask.scss` holds the host block (moved out of the component's inline styles) and the clear icon, which takes the kit clear colour and size `baps-select` uses (`--input-clear-btn-color`, 0.875rem) instead of PrimeNG's slate 1rem icon; a new Show clear story shows it. Measured in Storybook, both brands, all ten field stories: boxes, padding, borders, radii and colours unchanged (MyBKY 288x36 pill, Sampark 288x32 r4, sizes 32/36/44 and 28/32/40). React with kit CSS matches Angular on every field, look and behaviour: the same text after focus, typing `12ab34cd5678x9`, two Backspaces, Home + Delete, blur (autoClear) and a full value; the same model and `complete` in the form; clear icon 14px, same gap and colour (the centre differs by 0.5px). Docs show React / Next.js / PrimeNG-Angular tabs on all twelve examples.
- **KeyFilter: React twin and framework snippets.** `keyFilter(filter, { validateOnly })` in `@org/ui-kit-react` returns `onKeyDown` / `onPaste` handlers to spread on any field, with PrimeNG pKeyFilter's presets (`BAPS_KEY_FILTER_PRESETS`) and its checks: a key is tested as `value + key`, a paste char by char (or whole for a `{n}` regex); `validateOnly` lets keys through and, as PrimeNG, still refuses a bad paste. `matchesKeyFilter(filter, value)` is the `validateOnly` check. No stylesheet: the directive only filters input. Measured with real typing (`-12a-3.4,5 fG_x<!`) and a `12a` paste in every story field: React gives the same value, paste verdict and invalid state as Angular in all nine. Docs show React / Next.js / PrimeNG-Angular tabs on Presets, Regex and Validate only. Also fixes the IftaLabel React "With a select" snippet, which missed `BapsSelect`'s required `ariaLabel` (caught by type-checking the snippets).
- **IftaLabel: React twin, framework snippets, canonical skin with kit label colours.** `BapsIftaLabel` in `@org/ui-kit-react` renders the same `p-iftalabel` markup around a field and its `<label htmlFor>`. The new `form-field/_ifta-label.scss` holds the layout for both frameworks (PrimeNG's ifta position, 1.5rem / 0.5rem field padding, the input-skin height override that used to live in the component's inline styles) and swaps PrimeNG's label colours for kit ones: rest slate `#475569` becomes the field-label grey `--label-color` (Mono/80 `#595656`, as the float label), invalid red `#c62828` becomes the brand error (`--input-hint-color-error`: MyBKY `#e05255`, Sampark `#ea151a`); focus stays the brand primary. Measured in Storybook before/after, both brands, all three stories: only the label colour changed (boxes 288x52.2, label 8px / 14px, Sampark 8px, unchanged). React with kit CSS matches Angular, including focus (MyBKY `#5f78b8`, Sampark `#c96868`). Docs show React / Next.js / PrimeNG-Angular tabs on all three examples.
- **Splitter: React twin, framework snippets, canonical skin with the kit focus ring.** `BapsSplitter` in `@org/ui-kit-react` renders PrimeNG's `p-splitter` markup (each child is a panel) and resizes with PrimeNG's own math (ported from `primeng-splitter.mjs`): drag, `step` px per arrow press, `minSizes`, `stateKey` storage, `onResizeStart` / `onResizeEnd` with the sizes. `_splitter.scss` now carries the layout for both frameworks (the 100% height moved out of the component's inline styles) and replaces PrimeNG's slate `#e2e8f0` gutter-handle focus ring (Sampark also a 1px primary outline) with the `baps-slider` ring, light mode only. Docs fixed: `step` is pixels, not percent (measured: 5 moves the gutter 5px). Measured in Storybook before/after, both brands, all four stories: only the focus ring changed; React with kit CSS matches Angular, including a 100px drag (581 / 4 / 381px). Docs show React / Next.js / PrimeNG-Angular tabs on all four examples.
- **ScrollPanel: React twin, framework snippets, canonical skin with the kit focus ring.** `BapsScrollPanel` in `@org/ui-kit-react` renders PrimeNG's `p-scrollpanel` markup and sizes, moves and drags the bars with PrimeNG's own math (ported from `primeng-scrollpanel.mjs`); `scrollTop(y)` and `refresh()` are on the ref, and the arrow keys move one `step` per press (PrimeNG waits 40ms after keydown, so a quick tap did nothing). `_scroll-panel.scss` now carries the layout for both frameworks (9px bar, 4px radius, 0.2s fade, thumb on hover) and replaces PrimeNG's slate `#e2e8f0` focus ring on the bar with the `baps-slider` ring (MyBKY 4px blue-100, Sampark 2px white + 4px primary), light mode only. Thumb colours unchanged. Measured in Storybook and React with kit CSS: same geometry and colours. Docs show React / Next.js / PrimeNG-Angular tabs on both examples.
- **Knob: React twin, framework snippets, canonical skin with kit colours.** `BapsKnob` in `@org/ui-kit-react` renders PrimeNG's `p-knob` SVG with the same arc math (ported from `primeng-knob.mjs`), pointer drag and PrimeNG's keys (arrows ±1, Page ±10, Home/End). New `_knob.scss` shared by both frameworks replaces three PrimeNG slate colours with kit tokens (user decision): range MyBKY `#e4ecf1` / Sampark `#b7b6b3` and focus ring as `baps-slider` (MyBKY 4px blue-100, Sampark 2px white + 4px primary), number in the primary text colour (`#181b1d` / `#151414`). Value arc, sizes and disabled 0.38 unchanged; light mode only, PrimeNG dark values still apply. Measured in Storybook before/after and React with kit CSS: identical. Docs show React / Next.js / PrimeNG-Angular tabs on all 11 examples.
- **Timeline: React twin, framework snippets, full shared skin.** `BapsTimeline` in `@org/ui-kit-react` renders PrimeNG's `p-timeline` markup from `value` (opposite, marker, connector except after the last event, content); `content`, `opposite` and `marker` are render functions, `align` / `layout` as in Angular. `_timeline.scss` now carries the layout for every align and both layouts, reading `--p-timeline-*` first: Angular measured identical before/after in all four stories and both brands. React vertical matches Angular to the pixel (24px marker, 2×56 connector, 191px columns). Docs show React / Next.js / PrimeNG-Angular tabs.
- **Panel: React twin, framework snippets, full shared skin.** `BapsPanel` in `@org/ui-kit-react` renders PrimeNG's `p-panel` markup; the toggle is the React `BapsButton` (ghost secondary, icon-only), as in Angular where it is the kit button. `header`, `icons` and `footer` take any node; `toggler="header"` folds from the whole header. `_panel.scss` now carries the layout, reading `--p-panel-*` first, plus a circle toggle that outranks the Sampark 4px button radius and a 16px icon. React measures identical to Angular in both brands (toggle 36px / 32px circle, hover ink 0.04). Angular: header actions are now a flex row, which drops a stray 1px baseline gap in the Template header (53 → 52px, same as the toggleable header). Docs show React / Next.js / PrimeNG-Angular tabs on all three examples.
- **Fieldset: React twin, framework snippets, full shared skin.** `BapsFieldset` in `@org/ui-kit-react` renders PrimeNG's `p-fieldset` markup (real `fieldset` / `legend`, toggle button with `aria-expanded` / `aria-controls`, minus/plus icon, collapse via `hidden`). `_fieldset.scss` now carries the layout too, reading PrimeNG's `--p-fieldset-*` first; React measures identical to Angular in both brands. One Angular fix: a toggleable legend took the browser's button font (black, 13.3px) instead of the brand text colour and 14px; it now matches the plain legend (label 51×20, legend 46px). Docs show React / Next.js / PrimeNG-Angular tabs on all three examples.
- **ToggleButton: React twin, framework snippets and a canonical skin.** `BapsToggleButton` in `@org/ui-kit-react` renders PrimeNG's `p-togglebutton` markup as a native `<button aria-pressed>` (labels, per-state icons, sizes, fluid, invalid, `allowEmpty`). The component's inline styles moved to a new `_toggle-button.scss` shared by both frameworks; sizes unchanged (MyBKY 32/36/42 pill, Sampark 28/32/36, 14px/400). MyBKY hover / pressed / icon now come from kit tokens instead of PrimeNG slate (user decision): hover `#eff1f3`, pressed `#e4ecf1`, icon `#6f777d`; Sampark unchanged. React measured identical to Angular in both brands. Docs show React / Next.js / PrimeNG-Angular tabs on all six examples.
- **Rating: React twin, framework snippets and a canonical skin.** `BapsRating` in `@org/ui-kit-react` renders PrimeNG's `p-rating` markup (radio per star, StarIcon/StarFillIcon paths, click-again-clears). New `_rating.scss` carries the layout and colours both frameworks share; every value reads PrimeNG's `--p-rating-*` first, so Angular is unchanged (measured: gap 8px, star 18×18, disabled 0.38, on `#5f78b8` / `#c96868`). React measures the same; its empty star uses the brand muted token. Rating docs now show React / Next.js / PrimeNG-Angular tabs on all six examples.
- **Splitter — `baps-splitter` wraps PrimeNG Splitter ([primeng.dev/splitter](https://primeng.dev/splitter)).** Panels are templates in order (`pTemplate="panel"` or `#panel`), handed to PrimeNG; `layout`, `gutterSize`, `step`, `panelSizes`, `minSizes`, `stateKey` / `stateStorage` at PrimeNG's defaults; `resizeStart` / `resizeEnd`. Two fixes from measuring: PrimeNG's splitter ignored the host height (54px in a 12rem host), so it now fills the host; and the Material base drew the frame and gutter slate `#cbd5e1` with `#0f172a` text, so a partial `splitter/_splitter.scss` gives it the card border, radius and brand text (a nested splitter drops its own frame). Measured in Storybook: frame and gutter MyBKY `#e4ecf1` / Sampark `#e1e0e0`, radius 8px, 192px tall in a 12rem host; dragging the gutter 200px moves the split 481/481 to 279/683; sizes 25/75, vertical and nested 20/80 + 40/60 render. Stories for PrimeNG's Horizontal, Size, Vertical and Nested demos; docs and spec.
- **ScrollPanel — `baps-scrollpanel` (also `baps-scroll-panel`) wraps PrimeNG ScrollPanel ([primeng.dev/scrollpanel](https://primeng.dev/scrollpanel); ScrollArea in the v21 list).** Projected content, `step` (PrimeNG default 5) and `styleClass`, plus `scrollTop(y)` and `refresh()` passed through to PrimeNG. The Material base drew the thumb slate `#e2e8f0` in both brands; a partial `scroll-panel/_scroll-panel.scss` gives it the kit scrollbar colour the select lists already use. Measured in Storybook: thumb MyBKY `#e4ecf1` / Sampark `#e1e0e0`, hidden until hover; `scrollTop(220)` scrolls the content to 220. Stories for PrimeNG's Basic demo plus the methods; docs and spec.
- **Panel — `baps-panel` wraps PrimeNG Panel ([primeng.dev/panel](https://primeng.dev/panel)).** Header text, toggleable with two-way `collapsed`, `toggler` (icon or header), `iconPos`, `showHeader`, `transitionOptions` (PrimeNG's defaults), `beforeToggle` / `afterToggle`; content projected and `header` / `icons` / `headericons` / `footer` pTemplates handed to PrimeNG. The Material base drew a slate `#cbd5e1` border, 4px corners and `#0f172a` text in both brands; a partial `panel/_panel.scss` gives it the kit card surface through PrimeNG's variables (card border, radius and title tokens). Measured in Storybook: MyBKY border `#e4ecf1`, Sampark `#e1e0e0`, radius 8px, title `#181b1d` / `#151414`; the toggle (a kit button) folds the body to 0 and reports `collapsed: true`. Stories for PrimeNG's Basic, Toggleable and Template demos; docs and spec.
- **Fieldset — `bapsFieldset` directive on PrimeNG's `p-fieldset` ([primeng.dev/fieldset](https://primeng.dev/fieldset)).** No wrapper (no BAPS inputs; `#header` / content / icon templates work as documented). The Material base drew the border `#cbd5e1`, text `#0f172a`, toggle icon `#475569` and a `#f1f5f9` legend hover in both brands; a partial `fieldset/_fieldset.scss` re-points PrimeNG's variables to the brand tokens. Measured in Storybook: border MyBKY `#e4ecf1` / Sampark `#e1e0e0`, text `#181b1d` / `#151414`, legend hover `#eff1f3` / `#f3f2f2`; toggling folds the content to 0 and reports `collapsed: true`. Stories for PrimeNG's Basic, Toggleable and Template demos; docs and spec.
- **Tree — `bapsTree` directive on PrimeNG's `p-tree` ([primeng.dev/tree](https://primeng.dev/tree)).** No wrapper: node templates are chosen by each node's `type`. The Material base drew node text in slate `#0f172a`, toggles and icons in slate `#475569` and a slate hover in both brands; a partial `tree/_tree.scss` re-points PrimeNG's variables to the brand text, secondary text and hover tokens, keyed on the `bapsTree` attribute so TreeSelect's overlay tree keeps its own skin (checked: its variables are unchanged). Measured in Storybook: text MyBKY `#181b1d` / Sampark `#151414`, toggles and icons `#2b2f32` / `#595656`, selected node in the brand primary tint; expand, single and checkbox selection (parents included), filter "edi" keeps the Edison branch. Stories for PrimeNG's Basic, Controlled, Selection, Filter, Template and Drag Drop demos; docs and spec.
- **Timeline — `bapsTimeline` directive on PrimeNG's `p-timeline` ([primeng.dev/timeline](https://primeng.dev/timeline)).** No wrapper (no BAPS inputs; `content` / `marker` / `opposite` templates work as documented). The marker already took the brand primary; the connector stayed Material slate `#cbd5e1` in both brands, so a small partial `timeline/_timeline.scss` re-points PrimeNG's connector variable to the brand border. Measured in Storybook: markers MyBKY `#5f78b8` / Sampark `#c96868`, connector `#e4ecf1` / `#e1e0e0`; left, right and alternate alignment and horizontal layout render; kit cards sit in the template. Stories for PrimeNG's Alignment, Opposite, Template and Horizontal demos; docs and spec.
- **PickList — `bapsPickList` directive on PrimeNG's `p-picklist` ([primeng.dev/picklist](https://primeng.dev/picklist)).** No wrapper (some twenty templates by reference name, two-way `source` / `target`); the directive adds the brand host class, and both lists take the shared Listbox skin extended in the OrderList change. Measured in Storybook, both brands: lists match `baps-listbox` (MyBKY 16px radius `#eaeff3`, Sampark 4px `#e1e0e0`; rows 10px 16px, 14px), `sourceHeader` / `targetHeader` inset 10px 16px with a rule under, controls are kit buttons; move one and move all update the bound target; filter "sha" leaves 2. Stories for PrimeNG's Basic and Filter demos; docs and spec.
- **OrgChart — `bapsOrgChart` directive on PrimeNG's `p-organizationchart` ([primeng.dev/organizationchart](https://primeng.dev/organizationchart)).** No wrapper: node templates are chosen by each node's `type`, any name, which a wrapper cannot forward. The Material base drew nodes, connectors and toggles in slate (`#cbd5e1` borders, `#0f172a` text) in both brands; a new partial `org-chart/_org-chart.scss` re-points PrimeNG's own colour variables to the brand border, text and hover tokens (geometry unchanged), loaded globally in Storybook like the other directive skins. Measured in Storybook: MyBKY border `#e4ecf1`, text `#181b1d`; Sampark border `#e1e0e0`, text `#151414`; selected node in the brand primary tint; a branch folds; multiple selection reports `Northeast, Edison`. Stories for PrimeNG's Basic, Template, Selection and Colored demos; docs and spec.
- **OrderList — `bapsOrderList` directive on PrimeNG's `p-orderlist` ([primeng.dev/orderlist](https://primeng.dev/orderlist)).** No wrapper (OrderList takes its templates by reference name and pTemplate, and reorders `value` in place); the directive adds the brand host class. Its list fell through to the Material base, so the shared Listbox skin (`_listbox.scss`) now also covers `.p-orderlist` and `.p-picklist` lists, with `display: block` kept to `baps-listbox`, and a `#header` template's text gets the option inset and a rule under it. Storybook loads the listbox partial globally, as it does for the other directive skins. Measured in Storybook, both brands: before, MyBKY drew a 99px radius on a 226px list with 16px slate rows; after, it matches `baps-listbox` exactly (MyBKY 16px radius `#eaeff3` border, Sampark 4px; rows 10px 16px, 14px, selected bar); move-up reorders the value; filter narrows to 1. PrimeNG v21 does not render the `header` input, so the docs use `#header`. Stories for PrimeNG's Basic, Drag Drop and Filter demos plus controls right; docs and spec.
- **DataView — `bapsDataView` directive on PrimeNG's `p-dataview` ([primeng.dev/dataview](https://primeng.dev/dataview)).** No wrapper component: DataView finds `#list`, `#grid`, `#header`, `#footer` and `#emptymessage` by template reference, which a wrapper would have to re-declare one by one; the directive adds the brand host class, as `bapsTabs` does. Its own `[paginator]` is PrimeNG's `p-paginator` (40px circles, slate border), so the docs page the value and put `baps-paginator` under it, as with `baps-table`. Measured in Storybook, both brands: list and grid layouts switch, sort by families orders the items, kit paginator MyBKY 30px pill / Sampark 32px radius 4 moves through 3 pages, empty message shows. Stories for PrimeNG's Basic, Pagination, Sort, Layout and Loading demos plus empty; docs and spec.
- **SpeedDial — `baps-speed-dial` wraps PrimeNG SpeedDial ([primeng.dev/speeddial](https://primeng.dev/speeddial)).** MenuItem actions in linear, circle, semi-circle and quarter-circle layouts, with every PrimeNG input (direction, radius, transitionDelay, mask, rotateAnimation, icons, button/mask class and style, tooltipOptions, a11y) at PrimeNG's own defaults, two-way `visible`, outputs `clicked` / `shown` / `hidden`, and the `button` / `item` / `icon` templates. No skin change: the buttons are pButtons and take the kit button skin. Measured in Storybook, both brands: main button MyBKY 36px gradient / Sampark 32px `#c96868` circle, secondary circle actions with the brand border, icon turns 45° open; tooltip, mask (0.32), circle radius 80, outside click and Escape close it. Stories for all 7 PrimeNG demo sections; docs and spec.
- **KeyFilter — `bapsKeyFilter` directive over PrimeNG KeyFilter ([primeng.dev/keyfilter](https://primeng.dev/keyfilter)).** A host directive, no wrapper: `bapsKeyFilter` takes a preset (`pint`, `int`, `pnum`, `num`, `money`, `hex`, `email`, `alpha`, `alphanum`) or a RegExp, `validateOnly` turns blocking into a form error, and PrimeNG's validator and `ngModelChange` come along. Measured in Storybook, both brands: typing `-12a3.4` into int gives `-1234`, `0fZ9g` into hex gives `0f9`, `a b c` with a no-space RegExp gives `abc`; validate-only keeps `12a` and marks the control invalid; the field keeps the kit input skin (MyBKY 36px pill, Sampark 32px radius 4). Stories for PrimeNG's Presets and Regex demos plus validate-only; docs and spec.
- **ToggleButton — `baps-toggle-button` wraps PrimeNG ToggleButton ([primeng.dev/togglebutton](https://primeng.dev/togglebutton)).** A boolean form control with PrimeNG's inputs (labels and icons per state, `iconPos`, size, fluid, `allowEmpty`, invalid, a11y), `changed`, and the `content` / `icon` templates; labels default to PrimeNG's own. The Material base drew a 46px, 16px/500 toggle beside the kit's buttons, so geometry follows the kit button through PrimeNG's variables: measured MyBKY 36px pill (32/36/42), Sampark 32px radius 4 (28/32/36), 14px/400. Sampark swaps Material's slate fills for its tokens: hover `#f3f2f2` (mono-20, the secondary button hover), pressed `#e1e0e0` (mono-borders), icon in text colour. Stories for all 6 PrimeNG demo sections; docs and spec.
- **Rating — `baps-rating` wraps PrimeNG Rating ([primeng.dev/rating](https://primeng.dev/rating)).** A form control with `stars`, `readonly`, `disabled`, `autofocus` and the on/off icon class and style inputs, outputs `rated`, `focused`, `blurred`, and the `onicon` / `officon` templates. No skin change: filled stars take the brand primary from the theme. Measured in Storybook: 18px stars, filled and hover MyBKY `#5f78b8` / Sampark `#c96868`, empty `#475569`, disabled opacity 0.38; clicking star 3 sets 3, clicking it again clears to `null`; a pick reaches the form and marks it touched. Stories for all 6 PrimeNG demo sections; docs and spec.
- **Knob — `baps-knob` wraps PrimeNG Knob ([primeng.dev/knob](https://primeng.dev/knob)).** A form control with every PrimeNG input (`min`, `max`, `step`, `size`, `strokeWidth`, `showValue`, `valueTemplate`, the three colours, `readonly`, `disabled`, a11y) and `changed`. Defaults are PrimeNG's own (`primeng-knob.mjs`), so unset inputs never wipe the theme colours or size. No skin change: the value arc takes the brand primary from the theme. Measured in Storybook: 100px dial, value arc MyBKY `#5f78b8` / Sampark `#c96868`, range `#cbd5e1`, disabled opacity 0.38; two ArrowUp presses 50 → 52, a click sets 85 on the form. Stories for all 11 PrimeNG demo sections; docs and spec.
- **Password — `baps-password` wraps PrimeNG Password ([primeng.dev/password](https://primeng.dev/password); InputPassword in the v21 list).** A form control with PrimeNG's inputs (strength meter, labels and rules, `toggleMask`, `showClear`, size, variant, fluid, a11y, input style/class), outputs (`focused`, `blurred`, `cleared`) and the six templates; a Sampark field follows its form control's error state. Two fixes found while measuring: the field now takes its container's width (PrimeNG's inline-flex wrapper shrank it to 229px in a 288px column), and the eye/clear icon gets the kit's trailing-icon room (2.5rem, 5rem with both; `_input.scss`) because the kit's `!important` padding beat PrimeNG's and text ran under the icon (text ended at 290px, icon started at 272px; now 264px). The wrapper defaults `mediumRegex`/`strongRegex` to PrimeNG's own, so the meter grades correctly (`abc` Weak, `abcAbc123` Strong). Measured in Storybook: MyBKY 36px pill, Sampark 32px radius 4, sizes 32/36/44 and 28/32/40. Stories for all 13 PrimeNG demo sections; docs and spec.
- **InputMask — `baps-input-mask` wraps PrimeNG InputMask ([primeng.dev/inputmask](https://primeng.dev/inputmask)).** A form control with every PrimeNG input (`mask`, `slotChar`, `autoClear`, `unmask`, `keepBuffer`, `characterPattern`, `showClear`, size, variant, fluid, a11y) and its outputs (`completed`, `focused`, `blurred`, `inputChange`, `keydown`, `cleared`) plus the `clearicon` template; a Sampark field follows its form control's error state. No skin change: the inner field is a `pInputText`. Measured in Storybook: MyBKY 36px pill, Sampark 32px radius 4, sizes 32/36/44 and 28/32/40, error border on invalid, ifta label 52px; typing `123456789` gives `123-45-6789` on the form and fires `completed`. Stories for all 11 PrimeNG demo sections; docs and spec.
- **ColorPicker — `baps-color-picker` wraps PrimeNG ColorPicker ([primeng.dev/colorpicker](https://primeng.dev/colorpicker); InputColor in the v21 list).** A form control on the kit wrapper pattern: `inline`, `format` (hex / rgb / hsb), `defaultColor`, `disabled`, `inputId`, `tabindex`, `autofocus`, `appendTo`, `styleClass`; outputs `changed`, `shown`, `hidden`; closing the popup marks the control touched. No skin change: the swatch comes from the theme (32px, MyBKY pill, Sampark 4px) and the panel is PrimeNG's dark picker in both brands. Measured in Storybook, both brands: a click in the colour square sets `#2b58cc` on the model and the form. Stories for PrimeNG's Basic, Inline, Format, Disabled and Forms demos; docs and spec.
- **IftaLabel — `baps-iftalabel` wraps PrimeNG IftaLabel ([primeng.dev/iftalabel](https://primeng.dev/iftalabel)).** The label sits inside the field, above the value. PrimeNG's ifta rules live in `@layer primeng` and lost to the kit's `!important` input skin (fixed 36/32px height, 6px block padding), so the label landed on the value; the wrapper re-applies them with PrimeNG's own `--p-iftalabel-input-padding-top/bottom` (1.5rem / 0.5rem) for inputs, selects, multiselects, tree/cascade selects, autocompletes, date pickers and number inputs. Measured in Storybook, both brands: field 52px, label 8px from the top and in line with the field text (MyBKY 14px, Sampark 8px), error colour on invalid, primary colour on focus. Stories for PrimeNG's Basic and Invalid demos plus a select; docs and spec.
- **`@org/ui-kit` — minor, new component:** `baps-cascade-select`, PrimeNG
  CascadeSelect for both brands: form control, Sampark error state from the
  form control, brand scope on the body-level panel, PrimeNG's inputs and
  outputs, 8 forwarded templates, full width like `baps-select`. Stories and
  docs for the PrimeNG demo sections.
- **`@org/ui-kit/styles` — patch:** CascadeSelect's deeper levels now show.
  The shared overlay `overflow: hidden` clipped them inside the root panel;
  each level is now its own panel with the overlay skin. Sampark rows take the
  Select rhythm (37px) and the Mono/40 frame.
- **`@org/ui-kit` — minor, new component:** `baps-autocomplete`, PrimeNG
  AutoComplete for both brands (skin from the shared select partials). Form
  control, Sampark error state that follows the form control, brand scope on
  the body-level panel, all PrimeNG inputs (dropdown, forceSelection, group,
  virtualScroll, focus behaviour, sizes, variant, fluid, messages …), outputs
  without the `on` prefix, and 11 forwarded templates. Stories and docs for
  every PrimeNG demo section; `multiple` is left to `baps-chips-input`.
- **`@org/ui-kit` — minor, additive:** `baps-dialog` covers PrimeNG's Dialog
  demo. Opt-ins (default off, kit design unchanged): `draggable` (header shows
  a move cursor), `resizable`, `maximizable`. New pass-through inputs:
  `position`, `breakpoints`, `keepInViewport`, `focusOnShow`, `focusTrap`,
  `contentStyle`, `contentStyleClass`, `maskStyleClass`, `minX`, `minY`,
  `closeIcon`, `closeTabindex`, `maximizeIcon`, `minimizeIcon`. New outputs:
  `dragEnd`, `resizeInit`, `resizeEnd`, `maximize`. Stories and docs:
  Draggable, Maximizable and responsive, Position, Without modal, Headless
  and full screen.
- **`@org/ui-kit` — minor, additive:** `baps-listbox` covers PrimeNG's Listbox
  demo. New pass-through inputs: `checkmark`, `highlightOnSelect`, `striped`
  (even rows in the brand's light surface, not PrimeNG's slate),
  `scrollHeight`, `virtualScroll`, `virtualScrollItemSize`,
  `virtualScrollOptions`, `lazy`, `dragdrop`, `dropListData`, `showToggleAll`,
  `selectAll`, `emptyMessage`, `emptyFilterMessage`, `filterMatchMode`,
  `filterBy`, `filterLocale`, `filterValue`, `dataKey`, `autoOptionFocus`,
  `selectOnFocus`, `focusOnHover`, `searchLocale`, `tabindex`, `listStyle`,
  `listStyleClass`, `invalid`, `fluid`, `ariaFilterLabel` and the four
  screen-reader messages. New outputs: `changed`, `clicked`, `dblClicked`,
  `filtered`, `selectAllChange`, `lazyLoad`, `dropped`. Blur now marks the
  form control touched. Stories and docs: Checkmark, Multiple and meta key,
  Virtual scroll, Drag and drop, Focus behavior, Empty messages, Invalid and
  fluid.
- **`@org/ui-kit` — minor, additive:** `baps-input-number` covers PrimeNG's
  InputNumber demo. `buttonLayout` (`stacked` default | `horizontal` |
  `vertical`) with `step` (fractional steps round to the step's precision):
  `horizontal` is PrimeNG's "Horizontal with Step" (minus, field, plus). New
  pass-through inputs: `minFractionDigits`, `locale`, `currency`,
  `currencyDisplay`, `prefix`, `suffix`, `inputStyle`, `readonly`,
  `invalid`, `fluid`, `variant`, `showClear` (clearing reports null),
  `allowEmpty`, `format`, `inputId`, `ariaLabel`, `ariaLabelledBy`,
  `tabindex`, `autofocus`. Stories and docs for every demo section: Buttons,
  Vertical, Numerals, Locale, Currency, Prefix and suffix, Clear icon, Sizes,
  Fluid, Filled, Invalid, Readonly.
- **`@org/ui-kit` — minor, additive:** `baps-link` `variant` gains `info`,
  `success`, `warning` and `error` (Figma 178:8538): the status colour at rest,
  underlined on hover. Primary and Secondary are unchanged.
- **`@org/ui-kit` — minor, additive:** `baps-priority` (`BapsPriority`,
  `BapsPriorityLevel`), the High / Medium / Low / None mark (Figma 5959:99251).
  Set `interactive` to show the hover state, a filled square.
- **`@org/ui-kit` — minor, additive:** `baps-icon` adds Figma's Chevron set
  (5098:23753): `down`, `up`, `left`, `right`, `double-*`, `switch` and `dash`.
  It also accepts the Figma names `mail`, `mail-opened`, `mail-unread`,
  `mailbox`, `like`, `list`, `search` and `users` as aliases
  (`BAPS_ICON_ALIASES`) of the sheet's stored names.
- **`@org/ui-kit` — minor, additive:** `baps-menu-item` `shortcut` input (Figma
  Base Shortcut 702:9079), plus `[menu-item-leading]` and
  `[menu-item-trailing]` projection slots for a status dot, badge, switch,
  count, chevron or action icon.
- **`@org/ui-kit/styles` — minor, additive:** `.baps-input-shell` (Figma
  6333:66494 / 561:3587): one bordered field holding an input plus an icon,
  avatar, chevron, action icon, switch segment, attached button or badge.
  Story: Form Controls › Sampark Input Shell.
- **Docs:** a landing page at `landing/index.html` that opens first; a bare
  Storybook visit redirects there and "Get started" leads into the docs (also
  when the file is opened from disk). Editorial "studio" layout: a scroll
  story builds the system on one canvas in seven stages (tokens, components,
  patterns, a live screen, the chosen brand, dark mode, the Sampark Portal
  before/after), then setup per stack (Angular, React, Next.js, HTML), a
  custom-theme picker whose live screen redraws through `withAccent`, the
  six apps and milestones. No component on it is drawn by hand: the
  components and patterns stages run the kit's Theme Preview and CRUD form
  stories live, and a component gallery lists every `Components/*` story
  from Storybook's index (all use cases, filtered to the chosen brand).
  Each canvas stage first shows a captured still of its live screen
  (`tools/capture-landing-stills.mjs`, 18 JPEGs, ~1.2 MB in all) and fades
  the live story in over it; live screens boot one after another instead of
  three at once, so the screen on the canvas is never a loading placeholder.
  A booted live screen switches story, brand and accent in place through
  Storybook's preview API instead of reloading, so a theme-swatch or gallery
  click redraws in under a second rather than booting Angular again; the
  theme box and gallery start booting a screen ahead of the viewport.
  Kit tokens throughout; its three fonts are a page-only exception recorded in
  `.agents/BRAIN.md`. Docs only; no package change.
- **Docs:** `docs/FIGMA-COMPONENT-LIBRARY-COVERAGE.md` maps every set in the
  Figma file to the kit.
- **`@org/ui-kit` — minor, additive:** `baps-editor` (`BapsEditor`), a
  rich-text field wrapping PrimeNG Editor (Figma 585:4268, Richtext Bar
  585:5287). One bordered field holds the text, an optional "n / max" count and
  the formatting bar. The bar comes in two forms, `toolbar="default" | "compact"`,
  and its attach button emits `attach`. The editor is a ControlValueAccessor
  whose value is HTML, and its states come from the input skin. Angular only.
- **Dependency — minor:** `quill` `2.0.3` added to the workspace and declared
  as an **optional** peer of `@org/ui-kit` (`^2.0.3`), needed only by
  `baps-editor`. Compatibility matrix updated.
- **`@org/ui-kit` — minor, additive:** `baps-button` `iconSize` input
  (`BapsIconSize | number`). Overrides the glyph ramp; unset keeps it. For
  SPM dev's list toolbar Filter/Sort, 32px buttons with a 20px glyph (T-02).
  Story: Button › Sampark Toolbar Icon Size.
- **`@org/ui-kit` — minor, additive:** `bapsTooltip` `tooltipAlign`
  (`'start' | 'center' | 'end'`, default `'center'`). With `tooltipPosition`
  it covers Figma's 12 beak types (653:7324). With `start` or `end` the arrow
  sits 12px from that edge and still points at the host's centre. The shift
  is CSS only (`baps-tooltip-align-*`), so it works at any tooltip width.
- **`@org/ui-kit/styles` — minor, additive (Sampark):** bottom sheet: a
  `baps-drawer` with `position="bottom"` and `styleClass="baps-drawer-sheet"`
  (Figma 7776:96792). It has 32px top corners, a 48×4 handle, a 20px header
  inset, and footer actions that share the width. Story: Drawer › Sampark
  Bottom Sheet.
- **`@org/ui-kit/styles` — minor, additive (Sampark):** table cell-type classes
  for the `<td>` (Figma 5599:1692): `baps-table-cell-num` (amount, right-aligned),
  `-center` (checkbox, toggle, priority, avatar), `-input` (8px 4px field cell)
  and `-end` (row actions), with compact-density variants. Stories: Table ›
  Cell Types and Cell Types Compact.
- **`@org/ui-kit` — minor, additive (Sampark default):** `baps-select`
  `autoOptionFocus` input, as on `baps-multi-select`. Unset, it is on for
  Sampark and off for MyBKY: SPM dev opens an empty Select with its first row
  tinted (parity T-32). MyBKY is unchanged.
- **`@org/ui-kit/styles` — patch (Sampark):** Select lists get 4px above and
  below like MultiSelect (T-19/T-27/T-32); a checked MultiSelect row stays
  400 (T-20); the "No results" message is Mono/60 with 16px padding (T-21); a
  MultiSelect with no options hides its "Select All" row (T-25). As SPM dev.
- **`@org/ui-kit` — patch (Sampark):** a disabled `baps-checkbox` label keeps
  full opacity (PrimeNG's `.p-disabled` dimmed it to 0.38); only the box dims,
  as SPM dev (parity T-08).
- **`@org/ui-kit` — minor, additive:** `baps-input-otp` (`BapsInputOtp`), a
  one-time-code field wrapping PrimeNG `p-inputotp`. It supports 4 or 6 digits,
  and a 6-digit code is split 3-3 with a "-" as in Figma "🟢 Component Library"
  754:4740. Each box is a `pInputText`, so the brand input skin draws every
  state. Implemented as a ControlValueAccessor. Angular only; no React port yet.
- **`@org/ui-kit` — minor, additive:** `baps-progressbar` `labelLayout`
  (`'compact' | 'detailed'`) and `label`. These are the two Figma types (754:10530):
  a 4px bar with its label outside, either to the right in a 40px column or
  under the bar and right-aligned. The label defaults to the rounded value.
  When `labelLayout` is unset the bar is unchanged. Angular only for now.
- **`@org/ui-kit/styles` — minor, additive:** `.field--horizontal` layout
  (Figma 6304:53807): the label sits in a 150px column beside a single
  underlined `.field__control` row. The row can hold an optional `.field__icon`,
  `.field__actions` with a `.field__divider`, and an `.input-char-count`. It
  ships in the input stylesheet. Existing `.field` markup is unchanged. Story:
  Form Controls › Sampark Horizontal.
- **Docs:** pattern Patterns › Date filter (Figma 10069:3032). A condition
  select and read-only date fields above an inline calendar; *in between*
  switches to a two-month range. It is a composition only, with no new API.
- **`@org/ui-kit` — minor, additive:** `provideBapsBrand(brand)`, `BAPS_BRAND`,
  `injectBapsBrand()` and the `BapsBrand` type. One provider sets the default
  `brand` for every kit component and directive (54), so a Sampark app no longer
  needs `brand="sampark"` on each tag. An explicit `brand` input still wins; with
  no provider the default stays `'mybky'`, so existing apps are unchanged. Note:
  `brand` defaults now come from `inject()`, so a kit component constructed with
  `new` outside an injection context throws (affects tests only).
- **`@org/tokens` — minor, additive:** `--shadow-sampark-checkbox-hover` (0 0 0 2px #f2f1f0),
  SPM dev's hovered panel checkbox (user-approved 2026-11-18).
- **`@org/ui-kit` — minor, additive (Sampark):** `baps-internal-navbar` collapsed
  Sampark rail opens a parent's `children` in a flyout beside the tile (click;
  outside click / Escape close), as the live SPM Portal's slim-plus menu: 240px
  panel, 40px rows, current page bold on Secondary/60 (spm AT-103). Story
  SamparkRailFlyout.
- **`@org/ui-kit` — minor, additive (Sampark):** `baps-internal-navbar` `compact`: the
  live SPM Portal rail (80px, 72px tiles 4px from the edges, full column height)
  instead of Figma's 104px frame. Default unchanged (spm AT-103). Story
  SamparkRailCompact.
- **`@org/ui-kit` — minor, additive:** `baps-navbar` `fixed` (position fixed, top 0,
  full width, z-index 999, as spm-ui's `.layout-topbar`) and `menuButton="mobile"`
  (chevron below 768px only). Defaults unchanged (spm AT-103). Story
  SamparkFixedShell.
- **`@org/ui-kit` — minor, additive:** `autofocus` input (default false) on `baps-select`,
  `baps-multi-select`, `baps-tree-select` and `baps-datepicker`; the paginator's
  rows-per-page select passes false. PrimeNG 21 left a DOM `autofocus` attribute
  whenever its input was undefined.
- **`@org/ui-kit` — minor, additive:** `actionsAlign="center-auto"` on `baps-dialog` and
  `baps-confirm-dialog`: centred actions at intrinsic widths, 16px apart (SPM dev
  confirm dialogs, spm AT-098). Default unchanged.
- **`@org/ui-kit` — minor, additive (Sampark):** `baps-table` `styleClass="baps-table-form"`
  pads cells whose direct child is a select-family field 8px 4px, as SPM dev's
  Template Project Owner table (AT-082). Story SamparkFormDensity.
- **`@org/tokens` — minor, additive:** `--overlay-list-sampark-disabled-opacity` (0.6),
  SPM dev's locked MultiSelect option (user-approved 2026-11-18).
- **`@org/ui-kit` — minor, additive:** `baps-multi-select` `autoOptionFocus`. Unset, it is
  on for Sampark (SPM dev opens with the first enabled row focused) and off for
  MyBKY (unchanged).
- **`@org/tokens` — minor, additive:** `--overlay-list-sampark-selected-hover-background`
  (#f8e5e5) and `--input-group-sampark-addon-font-size` (13px), both measured on
  SPM dev and approved by the user (2026-11-18).
- **`@org/ui-kit` — minor, additive:** `showHeader` on `baps-dialog` and
  `baps-confirm-dialog` (PrimeNG `showHeader`), default true. False drops the title
  bar for a dialog whose body draws its own heading (spm AT-098).
- **`@org/ui-kit` — minor, additive:** `baps-datepicker` `shown` output (PrimeNG
  `onShow`), a read-only `datePicker` handle on the inner PrimeNG DatePicker, and
  `keepInvalid` (PrimeNG default off). Defaults unchanged (spm AT-081).
- **`@org/ui-kit` — minor, additive:** `baps-datepicker` `defaultDate`, passed to
  PrimeNG (the month an empty picker opens on); default undefined (spm AT-068).
- **`@org/ui-kit` — minor, additive:** `baps-datepicker` forwards PrimeNG
  `pTemplate` slots (`inputicon` with `clickCallBack`, `date`, `disabledDate`,
  `decade`, `header`, `footer`, `triggericon`, `clearicon`) like `baps-select`;
  defaults unchanged (spm AT-063).
- **`@org/ui-kit` — minor, additive:** `baps-confirm-dialog` `source="primeng"`
  (opt-in; default `baps` unchanged) listens to PrimeNG's `ConfirmationService`, and
  `header` / `message` / `footer` `pTemplate` slots are forwarded (footer context
  also carries `accept` and `reject`) (spm AT-026).
- **`@org/ui-kit` — minor, additive:** `baps-button` `type` (`button` default,
  `submit`, `reset`) so a kit button can submit its form (spm AT-060).
- **`@org/ui-kit` — minor, additive:** `baps-datepicker` `timeOnly`, `showTime`,
  `hourFormat` and `hideOnDateTimeSelect` (PrimeNG defaults) (spm AT-059).
- **`@org/ui-kit` — minor, additive:** `baps-button` `styleClass`, passed to
  the inner `.p-button` (spm-ui's 28px image buttons size `.p-button` through it)
  (spm AT-014).
- **`@org/ui-kit` — minor, additive:** `baps-tree-select` `bare`: the trigger
  shows only the consumer's `pTemplate="value"` (no border, fill, padding or
  dropdown icon), for a self-drawn trigger such as spm-ui's globe pill. Default
  off (spm AT-047).
- **`@org/ui-kit` — minor, additive:** `baps-input-number` `clampOn`
  (`input` default, unchanged; `blur` keeps a typed out-of-range value until the
  field loses focus, as raw PrimeNG does, so a form validator can report it)
  (spm AT-051).
- **`@org/ui-kit` — minor, additive:** `baps-tree-select` `panelHide` output
  (PrimeNG's `onHide`), so a consumer can reset its expand state when the panel
  closes (spm AT-047).
- **`@org/ui-kit` — minor, additive:** `baps-select` forwards a consumer's
  `pTemplate` slots (`item`, `group`, `selectedItem`, `filter`, `header`,
  `footer`, `empty`, `emptyfilter`, `dropdownicon`, `clearicon`) to PrimeNG;
  they were silently ignored. New inputs `loading`, `dataKey`,
  `toggleOnClick` (a click cycles to the next option), `lazy`,
  `virtualScroll`, `virtualScrollItemSize`, `scrollHeight` and outputs
  `cleared` (with the value it held), `lazyLoad`. All default off or to PrimeNG's default, so
  existing usages render unchanged (spm AT-042, AT-043).
- **`@org/ui-kit` — minor, additive:** `baps-multi-select` forwards
  `pTemplate` slots the same way (`item`, `group`, `selecteditems`,
  `filter`, `header`, `footer`, `empty`, `emptyfilter`, `dropdownicon`,
  `chipicon`, `clearicon`). New inputs `loading`, `dataKey`,
  `virtualScroll`, `virtualScrollItemSize`, `lockedValues` (stay selected;
  a removed chip is re-added) and `keepOneSelected` (never empty), and output
  `cleared`. Defaults leave existing usages unchanged (spm AT-042, AT-044).
- **`@org/ui-kit` — minor, additive:** `baps-multi-select` `chipOverflow`
  (with `display="chip"`: keep `maxSelectedLabels` chips plus a "+N" chip whose
  tooltip lists the rest; chips carry their label as a tooltip and a locked chip
  has no remove icon) and a `virtualScrollOptions` pass-through. `baps-select`
  gains `resetFilterOnHide` and `autofocusFilter` (PrimeNG defaults). Both take
  an `invalid` input; left unset, a Sampark field now shows the error border
  when its form control is invalid and dirty or touched (the inner PrimeNG
  control never saw the host control). MyBKY unchanged unless `invalid` is set
  (spm AT-045).
- **`@org/ui-kit` — minor, additive (Sampark):** `baps-input-number` inside a
  Sampark `baps-input-group` fills the group: chromeless input, spinner buttons
  joined to the group border, no double border. A Sampark group also takes
  `class="w-auto"` (inline, content width) and draws the error ring when its
  control is `ng-invalid.ng-dirty` or `.p-invalid`. All three are scoped to
  Sampark (`baps-input-group.baps-sampark` or a `.baps-ds-sampark` page);
  MyBKY is unchanged and its input-group + input-number pairing stays
  unintegrated (ask-at-demo).
- **`@org/ui-kit` — minor, additive:** `baps-iconfield` and `baps-inputicon`
  take `brand`; `brand="sampark"` stamps `baps-sampark` on the host so the
  Sampark icon skin applies without a page scope. A projected icon (for
  example `svg-icon`) inside a Sampark `baps-inputicon` is centred. Default
  `'mybky'`, so existing usages are unchanged.
- **`@org/ui-kit` — minor, additive:** `baps-paginator` takes
  `rowsPerPagePosition` (`'start'` default, `'end'`). `'end'` puts the
  rows-per-page select after the arrows, SPM's order (report → arrows →
  rows-per-page). Default unchanged (PAG-1).
- **`@org/ui-kit` — minor, additive:** `baps-overlaybadge` takes `brand`.
  `brand="sampark"` (or a `.baps-ds-sampark` page) gives the badge the
  Sampark count-pill sizes and the notification red for `danger`; PrimeNG
  forwards no design tokens to the inner badge, so they arrive as its CSS
  variables. MyBKY unchanged.
- **`@org/tokens` — minor, additive:** `--message-sampark-text-font-size`
  (12.72px), `--message-sampark-text-font-weight` (500, `font.weight.medium`),
  `--message-sampark-text-line-height` (1.2) and `--message-sampark-icon-size`
  (13px), the SPM dev inline-message metrics.
- **`@org/ui-kit` — minor, additive:** `baps-drawer` takes `width`, any CSS
  length, forwarded to the PrimeNG panel as an inline width (GAP-05). Unset
  keeps the brand skin's default width, so existing drawers are unchanged.
  The narrow-viewport Sampark rule (100vw) still wins below 768px.
- **`@org/ui-kit` — minor, additive:** `[bapsInputText]` and `[bapsTextarea]`
  take `brand`. `brand="sampark"` puts `baps-sampark` on the field itself, which
  the Sampark input skin now also matches, so a Sampark app with no page scope
  no longer draws the MyBKY 99px pill (measured 4px vs 99px).
- **`@org/ui-kit` — minor, additive:** `baps-message` takes `brand`.
  `brand="sampark"` was silently ignored before; the input did not exist.
- **`@org/ui-kit` — minor, additive:** `baps-tag` accepts `severity="primary"`,
  the name spm-ui uses for Figma's "Primary" chip. It renders the existing
  `contrast` chip (MyBKY navy, Sampark rose); PrimeNG has no `p-tag-primary`.
- **`@org/ui-kit` — minor, additive:** `baps-dialog` takes `ariaDescribedBy`,
  the id of the element that describes the dialog. PrimeNG's Dialog has no
  input for it, so it is set on the panel root through PrimeNG pass-through,
  the same element that carries `role`.
- **`@org/ui-kit` — minor, additive:** `baps-toggleswitch` emits
  `(valueChange)` with the new state when the user toggles it (GAP-04).
  Values written by the form do not emit, so a handler that patches the form
  cannot loop. The React toggle already reports user changes via `onChange`.
- **`@org/ui-kit` — minor, additive:** `baps-table` now exposes PrimeNG 21's
  virtual-scroll delay/options and column-reorder contract, plus opt-in scroll
  retention and controlled collapsible subheader groups. All defaults preserve
  existing table behaviour; an unset `virtualScrollDelay` keeps PrimeNG's own
  250 ms lazy-load debounce. The React table intentionally remains unchanged:
  it has no PrimeNG scroller or approved row-grouping/reordering contract.

### Fixed

- **Docs: Login pattern names the app for the toolbar brand.** The sign-in subtitle said "continue to MyBKY" in Sampark too; it now reads Sampark or MyBKY from the design-system global, in all three stories and on the landing page's Screens stage. Login stills re-captured. Docs only, no package change.
- **Docs: the landing page's dark-mode stage turns the page dark.** While that step is on screen the whole page takes the dark ground (a full-width band behind the step), whatever the Light/Dark toggle says, and the theme showcase fills its panel with the dark theme's ground so the light docs page no longer shows round it. Docs only, no package change.
- **Docs: Copy prompt follows the framework tab, and each framework's prompt is accurate.** Docs tooling only, no package change. The framework tabs (React / Next.js / PrimeNG-Angular / Custom) and the Copy prompt now share one selection both ways: the React tab copies a React prompt, PrimeNG-Angular an Angular one, and a framework picked from a prompt menu selects that tab on every strip. The React and Next.js prompts said there was no React build and told the reader to hand-write classes; they now set up `@org/ui-kit-react` (`@org/tokens/css` + `@org/ui-kit-react/styles`) and keep the tab's imports and props. Examples whose page shows a bare Canvas without the tab strip (Tooltip, Tabs, Table, Navbar, Dialog, Toast and 16 more) had React / Next.js code in their `*.snippets.ts` that the prompt never saw, so it said "no React tab"; the prompt now reads every snippet file directly. A snippet still styled from `@org/ui-kit/styles` keeps its own setup instead of the package one. The "markup and styles only" note now reaches the prompt for interactive snippets. Angular prompts for components with a selector list (PickList, ScrollPanel, OrderList, DataView, OrgChart, ConfirmPopup) imported a made-up `BapsButton` instead of the component. Directive-based pages (Tooltip, Tabs, Input) now get their API and description in the prompt. A non-wrapper's Custom prompt (Card, Alert) carries the live markup the tab shows instead of claiming there is no Custom tab. The Canvas framework menu opens upward near the bottom of the viewport instead of below the fold. An Angular prompt now imports a component added after Storybook last generated its API data (ContextMenu, Dock, ButtonGroup), taking the class from the tag. The Icon Library example's PrimeNG-Angular tab (and so its prompt) showed the docs-only `<baps-icon-gallery />`; it now shows the same small `baps-icon` gallery the React tab does. Prompts opened on an IPv6 localhost no longer link to it as the public docs. React, Next.js and Custom prompts carry the app's html base rules (Inter, feature settings, 16px, font-family inherit on form controls, and the border-box reset; only the PrimeNG Angular theme had been supplying the last two, and without the reset the Sampark navbar rendered 67px tall instead of 50px) and say the kit stylesheet needs a bundler that handles .ttf; a page built from a React prompt without them fell back to Arial. React prompts point at the Baps* type declarations for props, and the Accessibility and When-not-to-use notes are flagged as Angular names outside the Angular tab. The Custom setup names the real `@org/ui-kit/styles` paths instead of saying there is no published package. Card's Custom, React and Next.js snippets now write the .baps-card__header, __body and __footer wrappers the component renders; without them the title, subtitle and actions stacked in one column instead of the two-row header grid.
- **Docs: prompts and examples audited against the design system standard.** The Copy prompt's rules now carry the written standard (.agents/rules) instead of five lines: tokens with the demo-wrapper exception, one brand per app with `baps-ds-sampark` on `<html>` (it said `<body>`), `baps-dark` on `<html>`, wired labels and named icon-only buttons, hairlines and no resting shadow, motion timings, icon sizes, and day-first dates, 12-hour times and Indian currency grouping. The Angular Sampark setup names `provideBapsBrand('sampark')`, and the React one says `brand="sampark"` goes on every component that takes it. The prompt no longer forbids PrimeNG elements outright, which contradicted primeng-wrapper.md; an Angular prompt now imports the PrimeNG classes its markup uses (Tabs, Accordion, Stepper examples did not compile). A Brands example tells the reader to keep one brand. Examples: 112 distinct UI labels (388 occurrences, 56 files) are sentence case (content-voice.md; "Create project", "Clear all", "No records found"); names, places and programme names are unchanged. The InputMask date example is `dd/mm/yyyy`. Fieldset, Panel and Timeline React examples read `--font-weight-semibold` instead of 600. The eight Stepper React and Next.js examples that hand-wrote unstyled `p-stepper-*` classes and `color: 'red'` now use `BapsStepper`. 37 React and Next.js examples across Dialog, Popover, SplitButton, Table, TableColumnConfig, TableSortConfig, Toast, Tooltip and TreeTable rendered `<BapsX>` with no import, so they did not compile and the Copy prompt took them for plain markup. Each now imports what it renders, and those nine files' setup names `@org/ui-kit-react/styles`. Table's WithColumnConfig React example, the last hand-written one, used 22 raw hex colours and 10 classes no stylesheet defines; it now uses `BapsTable`, `BapsTableColumnConfig`, `BapsTag` and `BapsButton`. Card's tile figures read `--font-weight-bold`, and Terminal's greet example drops its exclamation mark. `check-snippets` now also reads snippets held in constants (it was blind to them), fails a React block that renders a `Baps*` component without importing it, and fails emoji, exclamation marks, month-first dates, literal font weights and named colours.
- **Rating: empty star uses the brand muted text colour in Angular too.** Was PrimeNG's slate `#475569` in both brands; now `--color-mybky-text-muted` (#6f777d) / `--color-sampark-text-muted` (#9f9c9c), matching React. Measured in Storybook, both brands.
- **Table — sort buttons, row toggle, loading mask and cell types.** Found by checking every Table story in both brands for unstyled controls. A header template's `<button class="baps-th-sort">` had no style anywhere, so both brands drew the browser's grey outset button round each column title (Sortable Sticky Paginated); it now reads as header text with the sort icon. On MyBKY, more Sampark-only patterns: the row expand toggle was a raw grey button (Karyakar Assignments), the loading mask a dark 32% veil over a light table, and the cell-type, action-cell, empty-fills-body and tree-level classes did nothing. MyBKY now has them (cell types take alignment only, keeping MyBKY padding; loading mask white 70%, dark keeps PrimeNG's). Sampark rules unchanged. Checked: no raw buttons left in any Table story in either brand; Sortable, Karyakar, Loading, Tree Levels and Cell Types screenshots.
- **Landing page — stills re-captured after the table fix.** The dark stage's still (and the other table stills) were photographed before 612560f and showed a white header row and raw grey group buttons on the MyBKY dark table. All 18 stills re-captured with `tools/capture-landing-stills.mjs`; checked the live dark stage too: dark header, group rows with chevron and count badge, tree spine, no page errors.
- **Table (MyBKY) — dark header and the grouped-row patterns.** Two faults, both seen on the landing page's dark stage and reproduced in the Grouped Projects story. The dark MyBKY table kept the light header's `mono-0`, so its header row was white on a dark table; it now takes the raised dark surface (`dark-surface-card`, `#2b2f32`). And the group subheader, table badge, progress cell and tree spine were styled for Sampark only, so a MyBKY table drew a raw grey browser button for the group toggle, an unstyled badge and a progress label run into its percent ("Families0%"), in light and dark. `_table.scss` now gives MyBKY the same structure with MyBKY colours (group tint `blue-alpha10`, muted badge and progress text, `mono-400` spine; dark reuses the Sampark dark values), scoped away from Sampark tables, which are unchanged (checked).
- **Docs pages — an open dropdown is no longer cut off by its canvas.** The canvas is a fixed box (`.sbdocs-preview` and `.docs-story` overflow hidden, the story scroller overflow auto), so an inline panel that opened below a field was clipped with a scrollbar in the canvas (TreeSelect Sizes, IftaLabel "With a select"; measured: the select panel at y 771 in a canvas ending at 802). While one of the story's overlays is open those three boxes now let it spill out, and the existing lift keeps it above the page scrim. Checked: both panels show every option below the canvas.
- **Slider (Sampark) — SPM dev's knob and track.** Measured on dev (Projects > Filters): a 3px track and a 20px knob, a ring with a 16px white disc and a light shadow on it, no hover change, and a 2px white + 4px primary focus ring. Sampark now draws the same geometry; dev's slate fills (`#e2e8f0` track and ring) map to the Sampark border token `#e1e0e0`, and the range stays the primary. User call 2026-11-28. Measured in Storybook: track 3px `#e1e0e0`, handle 20px with a 16px white disc, centred on the track, focus ring as dev; MyBKY unchanged (4px track, 18px primary disc).
- **Panel — production build compiles.** PrimeNG's `collapsedChange` hands `boolean | undefined`; `baps-panel` now takes that and emits a boolean, which strict templates require. Found when packing for spm; `nx run ui-kit:compile:production` passes.
- **Slider — the handle sits on the track again, as one disc.** Two centring mechanisms added up on Angular: the kit's `translate(-50%, -50%)` and PrimeNG's own negative margins (half the handle), so every handle sat 9px above the track and 9px behind its value (measured, all Slider stories, both brands: handle centre -9px from the track centre). The kit now zeroes the margins and keeps the translate, which the React twin already relies on. PrimeNG's Material `::before` also drew a second 18px disc with a shadow under each handle; it is switched off, since the kit draws the handle itself. After: handle centre on the track centre in all 10 docs sliders, x on the value (40% at 144px, 20% at 80px of a 16–336px track), one disc.
- **SpeedDial — production build compiles again.** `shown` / `hidden` were typed `EventEmitter<void>` while PrimeNG's `onShow` / `onHide` hand an `Event`, which strict templates reject; both are now `EventEmitter<Event>`. Found by `nx run ui-kit:compile:production` after the baps-* wrapper changes, which compile clean.
- **DataView — now a `baps-dataview` component (also `baps-data-view`); the `bapsDataView` directive is gone.** Apps use `baps-*` tags only. DataView finds its templates by reference name, so the wrapper takes `#list`, `#grid`, `#header`, `#footer` and `#emptymessage` (or the same names as `pTemplate`) and re-declares each under that name for PrimeNG; inputs keep PrimeNG's defaults (`layout` list, `first` 0, `pageLinks` 5, `paginatorPosition` bottom), outputs are `lazyLoad` / `page` / `sort` / `changeLayout`. Measured in Storybook, both brands: list and grid, sort, three pages with `baps-paginator` and the empty message as before.
- **Tree — now a `baps-tree` component; the `bapsTree` directive is gone.** Apps use `baps-*` tags only. The wrapper carries PrimeNG's Tree inputs at PrimeNG's own defaults (`filterBy` label, `filterMode` lenient, `indentation` 1.5, `loadingMode` mask, selection propagates both ways), two-way `selection`, the node / lazy / filter outputs without the `on` prefix, and hands per-type node templates and the header / footer / empty / icon templates to PrimeNG. Its inner p-tree keeps the `bapsTree` attribute `_tree.scss` keys on, so TreeSelect's overlay tree is still untouched (checked). Measured in Storybook, both brands: colours, selection, checkbox propagation and filter as before.
- **OrderList — now a `baps-orderlist` component (also `baps-order-list`); the `bapsOrderList` directive is gone.** Apps use `baps-*` tags only. The wrapper carries PrimeNG's OrderList inputs at PrimeNG's own defaults (`breakpoint` 960px, `scrollHeight` 14rem, controls left, secondary buttons), two-way `selection`, `reorder` and `filtered` outputs, and hands each `pTemplate` (`item`, `header`, `empty`, …) to PrimeNG. Measured in Storybook, both brands: list, header and filter as before; move-up reorders the value.
- **Fieldset — now a `baps-fieldset` component; the `bapsFieldset` directive is gone.** Apps use `baps-*` tags only. The wrapper takes `legend`, `toggleable`, two-way `collapsed`, `transitionOptions` (PrimeNG's default) and `styleClass`, emits `beforeToggle` / `afterToggle`, projects the content and hands `pTemplate="header"` and the icon templates to PrimeNG. Measured in Storybook, both brands: border, text and legend hover as before (`#e4ecf1` / `#e1e0e0`, `#eff1f3` / `#f3f2f2`); toggling folds the content and reports `collapsed: true`.
- **Timeline — now a `baps-timeline` component; the `bapsTimeline` directive is gone.** Apps use `baps-*` tags only. The wrapper takes `value`, `align` (PrimeNG default `left`), `layout` (`vertical`) and `styleClass`, hands `pTemplate="content"`, `"opposite"` and `"marker"` to PrimeNG, and sets the Sampark class on the PrimeNG element so `_timeline.scss` still applies. Measured in Storybook, both brands: markers `#5f78b8` / `#c96868`, connector `#e4ecf1` / `#e1e0e0`, all alignments and horizontal layout as before.
- **PickList — now a `baps-picklist` component (also `baps-pick-list`); the `bapsPickList` and `bapsOrgChart` directives are gone.** Apps use `baps-*` tags only. The wrapper carries every PrimeNG PickList input at PrimeNG's own defaults (`breakpoint` 960px, `scrollHeight` 14rem, secondary buttons, filters and controls on), two-way `source` / `target`, the move / reorder / select / filter outputs without the `on` prefix, and hands each `pTemplate` (`item`, `sourceHeader`, …) to PrimeNG under the same type. The Sampark class lands on the PrimeNG element, so the shared Listbox skin is unchanged. Measured in Storybook, both brands: same list, header and control values as before; move one, move all and filter work. The OrgChart wrapper sets the class the same way instead of through its directive.
- **OrgChart — now a `baps-organizationchart` component (also `baps-organization-chart`), and its docs no longer stripe the chart grey.** Apps use `baps-*` tags only, so the chart is a wrapper again: every per-type `pTemplate` written inside it is handed to PrimeNG under the same name, `selection` is two-way, outputs are `nodeSelect` / `nodeUnselect` / `nodeExpand` / `nodeCollapse`; the brand partial still applies through `bapsOrgChart` inside. On docs pages the docs-shell zebra rule (`.sbdocs-wrapper table tbody tr:nth-of-type(2n+1)`, `!important`) striped the chart's own table rows (connector rows `#f8f7f7`); it now skips tables inside a story canvas, which also covers other table-drawn components. The Colored story's accent never showed because Angular strips `<style>` from templates; `baps-org-chart-node-primary` on a node now fills it with the brand primary (measured `#c96868` in Sampark).
- **Dialog / Listbox — the production build compiles again.** `ng-packagr`'s strict templates rejected two optional inputs bound straight through: Dialog `position` (now defaults to `center`, PrimeNG's own, instead of passing `undefined` over it) and Listbox `filterValue`. Found when packing for spm; `nx run ui-kit:compile:production` passes.
- **Drawer (Sampark) — an open list inside it no longer drops the drawer under the app chrome.** 99bac99 set the drawer to `z-index: auto` while a select / multiselect / treeselect inside it was open, so it would grey with the page as on SPM dev. That took the body-level drawer out of the stacking order: spm's top bar and the table's sticky header and action cells painted over the open Templates Filters drawer, and in Storybook a click on the drawer header landed on its mask. The drawer now sits one under the scrim (`--overlay-backdrop-z-index` - 1; 2999 in spm, under its 3000 scrim) and its own `::after` stands in for the 0.32 mask it used to sit under, so it still greys like dev. Measured in Storybook FilterPanel with the spm scrim layer: drawer 2999, header click lands on the drawer, list 3001 and clickable, `::after` rgba(0,0,0,0.32). Dialogs keep the 99bac99 behaviour (they render inside their mask).
- **Stepper (Sampark) — the current and hovered step grow, with MyBKY's motion.** Sampark kept one slot size and 150ms transitions, so the lift read as a jump and the current step was no bigger than the rest. The current step is now 2.8rem (32px x MyBKY's 1.4 ratio, 45px measured) and a hovered step scales 1.4 to the same size; Sampark drops its motion overrides and takes MyBKY's 0.8s. Measured in Storybook, hover on the last step: 32 to 37 to 43 to 45px at 0/200/400/900ms, lifting 0 to 41.6px over the same time, matching MyBKY's curve (40 to 56px). MyBKY unchanged.
- **Stepper (Sampark) — the active and hovered step no longer vanish.** The rail lifts the current and the hovered step 41.6px, as MyBKY does, but Sampark gave them a transparent fill with the white inverse glyph, so on the page they disappeared and only the badge dot was left (measured in Storybook, Default and States). Sampark active, in-progress and hovered steps now take Sampark's existing active-step look from the raw `p-stepper` rule: white circle, 1px `#c96868` ring and glyph. Lift and label reveal stay shared with MyBKY; MyBKY unchanged (hover still scales 1.4 to 56px). Raw numbered stepper unchanged in both brands.
- **Docs pages — the dialog and drawer backdrop no longer vanishes after opening.** A MutationObserver in the Storybook preview set every body-level mask to an inline `background: transparent` on Docs pages; PrimeNG's fade-in keyframes beat it while they ran, so the backdrop appeared and then disappeared (measured on the Dialog docs page: 0.32 at 300ms, transparent at 400ms). The observer is gone: Dialog and Drawer docs now keep `rgba(0,0,0,0.32)` while open, both brands, with the panel above it (a click at the panel lands on the panel), and the mask clears on close (0 masks after two open/close cycles). Storybook only; the kit and the apps were not affected.
- **Drawer — every position now gets its brand skin.** Measured in Storybook (Playground, Positions left/right/top/bottom, docs page), both brands: the panel carried `baps-drawer-undefined`, so neither skin matched and every drawer was PrimeNG's bare 320px panel with the title pushed right and the close button mid-header. Cause: `[brand]="brand"` bound to nothing passed `undefined`, which replaced the injected default; `brand` now keeps the default for `undefined`. Two leaks that showed once the skin applied: on a Sampark page the MyBKY `!important` margins and 32px corners still won (panel 12px off the edge), now scoped with `:not(.baps-ds-sampark *)`; and a MyBKY drawer kept its empty footer (24px padding + 24px gap), which left a top/bottom drawer's content 0px tall, now hidden on `:empty` as in Sampark. After: Sampark 500px flush panel, 16px inner corners, title 20px left, close 32px radius 4 right, content 12/32/32px, in all four positions; MyBKY floats 12px with 32px corners, title left, close right, top/bottom content 40px.
- **`@org/tokens` + `@org/ui-kit/styles` — patch, visual (Sampark):** drawer
  and dialog mask is `rgba(0,0,0,0.32)`, SPM dev's computed value (was
  Mono/100 at 45%). A drawer or dialog holding an open select / multiselect /
  tree-select is no longer lifted above the page scrim: it greys with the page
  and only the open list stays lit, as SPM dev (Templates Sort > "then by").
  This reverses the 2026-11-19 "keep the drawer clear" rule (user call
  2026-11-27).
- **`@org/ui-kit/styles` — patch, visual (Sampark):** every input group is
  drawn per part, as SPM dev: label addons (Min | 1, Max | 100) too, not only
  control groups. The field carries a full 1px border and the addons the three
  sides away from it; hover and focus light the field alone. Before, label
  groups kept one ring round the whole group, which lit as a unit. A bare
  `pInputText` field no longer loses its border on hover. MyBKY unchanged.
- **`@org/ui-kit/styles` — patch, visual (Sampark):** input groups with a
  control addon (`[input-group-control]`: number | unit select, time | AM/PM)
  behave like SPM dev. Hovering or focusing the input lights only that input
  (border #94928f, 3px #f2f1f0 focus ring), not the whole group; the select or
  button segment never changes. Hovering the unit select no longer draws a
  dark box round it (the Sampark select hover rule beat the segment's
  `border: 0`). Label-addon groups (Min | 1) keep the group ring.
- **Docs:** an open dropdown, tree-select or date panel inside a Docs canvas
  is no longer greyed out by the page scrim. Storybook's zoom wrapper always
  carries `transform: scale(1)`, which trapped inline panels under the
  `body::before` backdrop (TreeSelect docs, 3 examples, both brands); while a
  panel is open its story is lifted above the scrim. Sweep of all 63
  component/pattern Docs pages: 0 dimmed panels.
- **Docs (Drawer):** the Docs page no longer freezes. The bottom-sheet story
  started open (`open: true`, against the file's own rule) and the page's text
  controls locked the main thread; the story now starts closed and the Docs
  Controls leave out the three text controls (root cause of the freeze not
  found; noted in drawer.mdx).
- **Docs (patterns):** the CRUD form, data-management and date-filter
  patterns open their `baps-select` panels on `<body>` (`appendTo="body"`, as
  spm-ui does). Rendered inline, a panel inside the docs canvas sat in that
  canvas's stacking context, under the Sampark page scrim, so the open list was
  dimmed with the page.
- **`@org/ui-kit/styles` — patch, visual (both brands):** `baps-tree-table`
  sizes columns to their content (`table-layout: auto`, as `baps-table`) and a
  table wider than its box scrolls inside it. PrimeNG's tree-table default is
  `fixed`, so one width-pinned column took everything and the rest got 63px:
  headers ran into each other ("ProviderCurrency"), "Updated by" climbed over
  "Status", names broke in two, a tag spilled out. Header titles no longer
  wrap. The docs no longer pin Location to 26rem. Scrollable mode unchanged.
- **`@org/ui-kit/styles` — patch, visual:** MyBKY text inputs and selects
  now take their hover/focus stroke and focus ring from the preset's primary
  ramp (`--p-primary-400` / `--p-primary-600`), so a `withAccent()` primary
  reaches them; they stayed blue under any accent. Default values are
  unchanged (#9fadd9, rgba(95,120,184,.35)). Also: a required field that is
  still pristine and untouched (`ng-invalid` but no error shown) now gets its
  hover and focus states; before, it got neither.
- **Docs:** Components overview is now a primeng.dev/components-style grid:
  one card per component, four to a row in one rounded frame, each with a
  dark grid panel drawing the component, its name and example count, and
  the first sentence of its docs page (read from the component's mdx at
  Storybook start; ConfirmPopup, which has no page, uses its doc comment).
  The drawing is a real still of the component in the kit's dark skin,
  greyscaled and screen-blended onto the panel, one per component and brand
  (`tools/capture-card-stills.mjs`, 147 JPEGs, ~2 MB, served at
  `/card-stills`); a component without one shows "No preview yet" instead
  of the old empty "Hover to preview" plate. Every panel has a slow light
  sweep and a slight drift (CSS only, offset per column); fifteen key
  components (Select, MultiSelect, DatePicker, AutoComplete, Dialog, Drawer,
  Toast, Tabs, Accordion, ToggleSwitch, Checkbox, Segmented, Rating,
  SplitButton, Tooltip) instead loop a few-second clip of the component in
  use (`tools/capture-card-clips.mjs`, 30 WebM, ~1.6 MB), loaded and played
  only while the card is on screen. Reduced motion turns both off and keeps
  the stills. The per-story rows, hover-live
  cards and the visual-baseline posters are gone; every example still runs
  live on the component's own page. Pagination's docs page now opens with
  its description, ahead of the React note.
- **`@org/ui-kit/styles` — patch, visual:** the HTML/CSS avatar
  (`.baps-avatar-html`) without a status modifier now looks and hovers like
  `<baps-avatar>`'s default primary: MyBKY 1px #9fadd9 border, hover #5f78b8
  plus the lift shadow (it had no border, so its hover showed nothing).
  Sampark's hover colour no longer falls back to MyBKY blue, and a photo avatar
  renders without border or fill in both brands, as `baps-avatar` does.
- **`@org/ui-kit/styles` — patch, visual (both brands):** hover states as
  PrimeNG has them, on three parts that had none. Accordion header, input-number
  spinner buttons and the file-upload button (under a zone hover; the button is
  inert) now take one neutral step darker: MyBKY #e4ecf1 (`mono-300`), Sampark
  #f3f2f2 (`mono-20`), the secondary button's hover surface. Existing tokens
  only; dark mode keeps the resting fill (no darker dark-ramp token yet).
- **`@org/ui-kit/styles` — patch:** `baps-tree-table`'s expand/collapse button
  shows its hover background (MyBKY #eef0f8, Sampark #f8f7f7, the row-hover
  tokens). The button reset (no border, transparent background) moved from an
  inline style in the story into the stylesheet: the inline `background:none`
  beat the hover rule, so the toggler never reacted, and the React tree-table,
  which has no inline style, drew the browser's grey button.
- **`@org/ui-kit` — patch:** the 12 form-control wrappers (checkbox, radio,
  select, multi-select, datepicker, tree-select, slider, toggle-switch,
  segmented, listbox, chips-input, input-number) repaint a value written from
  code. In a zone app with an OnPush host, `setValue`/`patchValue` from an
  async callback left the inner PrimeNG control on the old value (spm-ui has
  54 OnPush components). `writeValue`/`setDisabledState` now mark the wrapper
  for check. `cva-repaint.spec.ts` runs with zone change detection: 12/12 fail
  without the fix, 12/12 pass with it.
- **`@org/ui-kit/styles` — patch, visual (MyBKY):** `baps-iconfield`'s icon
  sits centred in apps that load the shipped stylesheet. PrimeNG's negative
  `margin-top` and the kit's `translateY(-50%)` both centred it, lifting it
  8px (measured with the packed `index.css`: -8px, now 0). Storybook does not
  load `_form-field.scss`, so it always looked centred there. Sampark already
  reset this.
- **`@org/ui-kit` — patch:** `baps-toggleswitch` marks its form control
  `touched` when the user toggles it. The registered callback was never
  called, so validation gated on `touched` never showed. A value written by the
  form still leaves it untouched.
- **`@org/ui-kit` — patch:** `baps-datepicker`'s button-bar Clear now clears
  the form value. PrimeNG emits `onClearClick` for it, not `onClear` (the
  input's x icon), and the wrapper only listened to `onClear`, so the form kept
  the old date. Spec covers it.
- **`@org/ui-kit/styles` — patch (Sampark):** a collapsed accordion panel no
  longer scrolls its container. PrimeNG 21 keeps the collapsed body in the DOM
  (0px grid row, visibility hidden) with nothing clipping it, so in SPM's
  Filters drawer two sections gave .cf-content 176px of content in 72px and a
  scrollbar. Collapsed panels now clip; open panels keep visible overflow.
  Story: Accordion › Sampark Collapsed In Scroller (play test).
- **`@org/ui-kit/styles` — patch (Sampark):** datepicker today marker is a
  solid primary fill with white text, as SPM dev (T-28). The old rule keyed
  `.p-datepicker-day.p-datepicker-today`, but PrimeNG 21 puts the today class
  on the <td>, so it never matched and today showed PrimeNG slate #e2e8f0.
  Story: DatePicker › Sampark Today. MyBKY rules untouched.
- **`@org/ui-kit` — minor, additive (Sampark):** a table `emptymessage` row
  with `class="baps-table-empty"` (or `p-datatable-empty-message`) fills the
  scroll viewport under the header and centres its content, as SPM dev's
  Projects list, Sampark dashboard and Project detail. Needs a container with
  a height; tables without the class, or without a height, are unchanged.
  Story: Table / Sampark Empty Fills Body.
- **`@org/ui-kit` — patch (Sampark):** MultiSelect panel footer has 8px padding
  and a 1px top rule, and the list 4px block padding, as SPM dev (parity T-12).
- **`@org/ui-kit` — patch:** `baps-table-column-config` styles are scoped to
  its `.ct-cfg` root (header actions and divider excepted). Unscoped, they hit
  any app markup reusing the `ct-cfg-*` class names: spm's own column panel
  took the pin-button padding and its rows grew 41 to 49 (parity T-13).
- **`@org/ui-kit` — patch (Sampark):** two-month DatePicker lays the months
  edge to edge as SPM dev (232px groups, 32px cells, title buttons 4px
  padding; panel 514 to 472, dev 475; parity T-28), and the toast detail text
  uses the toast text token instead of PrimeNG's slate #334155.
- **`@org/ui-kit` — patch (Sampark):** horizontal divider block margin is 2px
  (`--space-0-5`), as SPM dev's global divider rule; was the MyBKY 16px.
- **`@org/ui-kit` — patch (Sampark):** select / multiselect / treeselect
  panels open 10px below the field (`--space-2-5`), as SPM dev; was 6px (parity T-17).
- **`@org/ui-kit` — patch (Sampark):** drawer close button is Mono/100 in a
  4px-radius box, and the accordion count cell has the header's left corners
  and 8px side padding, as SPM dev (parity T-09, T-10).
- **`@org/ui-kit` — patch (Sampark):** accordion chevrons are PrimeNG's pair
  again (down closed, up open), as SPM dev renders them; the 2026-11-19
  rotation (right / down) was wrong. `baps-table-form` rows keep their form
  density: the 56px body-row floor no longer applies to them (parity T-07, T-14).
- **`@org/ui-kit` — patch (Sampark):** a horizontal `baps-divider` spans its
  flex column again; the header-separator rule (display flex, align-self
  center) now applies to `layout="vertical"` only. Host writes `data-layout`.
- **`@org/ui-kit` — patch (Sampark):** a field inside `baps-input-group` no
  longer paints its own hover/focus border; the group's ring is the only one
  (spm showed a box inside the box on focus).
- **`@org/ui-kit` — patch (Sampark):** select / multiselect clear (×) icon is
  Sampark text-primary, not MyBKY Mono/900 (`--input-clear-btn-color`), as SPM dev.
- **`@org/ui-kit` — patch:** `baps-input-number` shows a written form value
  as is (raw PrimeNG behaviour); it clamped to min on write, so a saved 0 in a
  min-1 field displayed 1 while the form held 0. A Sampark `w-auto`
  `baps-input-group` sizes to its content instead of stretching in a flex
  column (align-self, as primeflex `.w-auto` forces width auto).
- **`@org/ui-kit` — minor:** `baps-input-group` gains an `input-group-control`
  slot for a control addon (a unit `baps-select`, or a button such as an AM/PM
  toggle) after the field: one ring, inner hairline, addon tint, 13px/500 label
  (AT-080, SPM dev Template form). A datepicker as the field is chromeless; a
  Sampark time-only one is 104px (dev). `baps-datepicker` marks its host
  `baps-datepicker-time-only`. Story SamparkControlAddons.
- **`@org/ui-kit` — minor (Sampark):** `baps-checkbox` gains
  `labelTone: 'default' | 'muted'`; muted is SPM dev's Template-form label
  (Mono/80, 500). A disabled Sampark label now keeps the primary ink, as dev's
  filter panels (was Mono/80, which was the form tone mistaken for disabled).
- **`@org/ui-kit` — patch:** `baps-paginator` clips vertical overflow; its
  `overflow-x: auto` had turned a 30px rows-per-page label into a 15px
  vertical scrollbar that pushed the controls 19px off the right edge.
  Sampark spacing as SPM dev: 10px report→prev and next→rows, rows flush right.
- **`@org/ui-kit` — patch (Sampark):** a disabled icon-only secondary ghost
  `baps-button` is its Mono/100 glyph at 0.6 (SPM dev row actions,
  pixel-measured glyph weight 5719 vs dev 5770), not Mono/40 at full opacity; labelled and primary ghost buttons are unchanged.
- **`@org/ui-kit` — patch (Sampark):** an icon-only `size="small"` Sampark
  `baps-button` draws an 18px glyph (was 16), as SPM dev's 28px row actions;
  labelled small buttons and MyBKY keep 16. Story SamparkRowActions.
- **`@org/ui-kit` — patch (Sampark):** a Select, MultiSelect or TreeSelect
  opened inside a drawer or dialog no longer greys the drawer out: the drawer
  (and a dialog's mask) is raised to 3001 above the 3000 page scrim and its
  local dim is off; the list panel stays on top. Replaces the rule that sent
  the drawer under the scrim to copy SPM dev (user decision 2026-11-19).
- **`@org/ui-kit` — patch (Sampark):** `baps-table` body rows are 56px by
  height, not only by padding (SPM dev `td { height: 56px }`); a two-line cell
  rowed at 54.8. Compact (`size="small"`) is untouched.
- **`@org/ui-kit` — patch (Sampark):** accordion matches the SPM dev filter
  drawer: closed sections show chevron-right and open ones chevron-down, a 0
  count sits on Mono/alpha4 (`.baps-accordion-count--zero`), and an open body
  has no bottom padding, so the 8px accordion gap is the only space before the
  next header (was 16).
- **`@org/tokens` — patch (Sampark):** `toolbar.sampark.searchWidth` is 25rem
  (400px), the width SPM dev renders the Templates/Projects toolbar search at
  (was 16rem). `baps-toolbar` gains a SamparkListPage story mirroring that bar.
- **`@org/ui-kit` — patch (Sampark):** the DatePicker popup is SPM dev's compact
  calendar: 4px panel/header padding, 28px day cells, 28px round nav buttons,
  20px weekday row, 500 title (spm AT-085). Nav buttons and the title row also
  drop their 32px min-height, so the nav is 28x28 and the header 36.
- **`@org/ui-kit` — patch (Sampark):** `baps-checkbox` resting border is Mono/60, and a
  disabled box keeps its enabled look (white; checked: primary outline and tick)
  dimmed to 0.6, as on SPM dev, instead of the grey fill (spm AT-095).
- **`@org/ui-kit` — patch (Sampark):** PrimeNG's own checkboxes and radios (panel
  Select All / options) draw no Material hover or focus halo, as on SPM dev.
- **`@org/ui-kit` — patch (Sampark):** a Select in `baps-navbar`'s end slot renders as
  plain text on the bar (no box, fill or chevron in any state), as SPM dev's
  position switcher (spm AT-103).
- **`@org/ui-kit` — patch (Sampark):** a focused table header cell draws the
  Sampark focus ring (1px primary, inset 2px) instead of the browser default.
- **`@org/ui-kit` — patch (Sampark):** a danger button (`severity="danger"` or
  `p-button-danger`) is the primary maroon, as on SPM dev, not Material red.
- **`@org/ui-kit` — patch (Sampark):** a MultiSelect panel's search field has no
  search icon and 6px/8px padding, as on SPM dev (same as the Select filter).
- **`@org/ui-kit` — patch (Sampark):** the default vertical `baps-divider` has no
  margin or padding and a 20px rule, so a row's gap spaces it, as SPM dev's
  header separator (was a 24px box with MyBKY margins, 24px gaps). Compact
  unchanged (spm AT-084).
- **`@org/ui-kit` — patch (Sampark):** a MultiSelect chip's remove icon is the SPM
  dev 14px box with a 10px cross in #979493 (was 14x16 in MyBKY slate).
- **`@org/ui-kit` — patch (Sampark):** a locked (disabled) MultiSelect option is
  dimmed to 0.6, as on SPM dev.
- **`@org/ui-kit` — patch (Sampark):** the `Sampark` preset draws a keyboard focus
  ring (1px solid primary, 2px offset, as on SPM dev). It inherited Material's
  `focusRing` of width 0 / style none, so focused buttons showed no outline.
  A secondary/text button rings in the primary too (Material used slate).
- **`@org/ui-kit` — patch (both brands):** `baps-drawer` removes PrimeNG's body
  mask when it is destroyed. PrimeNG 21 only did that while still visible, so a
  drawer unmounted on close (`@if (open)`) left its mask on the page, dimming it
  and blocking clicks (spm Filters).
- **`@org/ui-kit` — patch (Sampark):** a selected Select row tints #f8e5e5 on
  hover, and a `baps-input-group` addon label is 13px, as on SPM dev (spm AT-096,
  AT-093).
- **`@org/ui-kit` — patch (both brands):** `baps-button` no longer carries a DOM
  `autofocus` attribute. PrimeNG 21 set `autofocus="true"` on every button
  (`false || undefined` reached its AutoFocus directive), so the browser focused
  the first button of each new page and flashed its focus ring (spm Templates
  filter button). `autofocus` input unchanged.
- **`@org/ui-kit` — patch (Sampark):** a drawer whose MultiSelect panel is on
  <body> stays under the scrim, as on SPM dev. PrimeNG 21 marks the MultiSelect
  `.p-overlay-open`, so an app rule raising `.p-drawer:has(.p-overlay-open)` lifted
  the drawer above the scrim and clicks inside it reached its controls (spm AT-076).
- **`@org/ui-kit` — patch (both brands):** `baps-drawer` closes on the first mask
  click. PrimeNG's mask listener can run with no change detection after it, so
  under an OnPush consumer the mask faded while the panel stayed open until a
  second click; the wrapper now pushes the new `visible` into `p-drawer` at once
  (spm AT-076).
- **`@org/ui-kit` — patch (Sampark):** with a Select, MultiSelect or DatePicker
  popup appended to body, the scrim catches the outside click (z-index 3000,
  pointer-events auto) and the panel sits above it, so one click outside closes
  only the panel, as SPM dev already did for TreeSelect (spm AT-076 / AT-090).
- **`@org/ui-kit` — patch (Sampark):** the Select / TreeSelect clear icon box is
  18px, the SPM dev glyph size (was 14px, which squeezed a forwarded icon) (spm
  AT-096).
- **`@org/ui-kit` — patch (Sampark):** an input inside a bare PrimeNG
  `p-inputgroup` (not `baps-input-group`) keeps its own 1px Mono/borders frame and
  white fill at rest; it was chromeless with no group frame, as on SPM dev (spm
  AT-093).
- **`@org/ui-kit` — patch (Sampark):** a MultiSelect panel row shows the 4px
  accent bar on pointer hover, checked rows included, and a keyboard-focused row
  without hover is Mono/10 with no bar; a selected Select row keeps #151414 text
  and shows the bar on hover, as on SPM dev.
- **`@org/ui-kit` — patch (Sampark):** in a table cell the Select / TreeSelect clear
  icon is hidden at rest and shown on hover, focus or open, as on SPM dev (spm
  AT-096).
- **`@org/ui-kit` — patch (Sampark):** a filterable Select panel header is the SPM
  dev 49px Mono/20 strip with a 1px Mono/borders line, 8px padding and a search
  field with 6px/8px padding and no icon (spm AT-096).
- **`@org/ui-kit` — patch (Sampark):** in a table body cell a Select, MultiSelect or
  TreeSelect hides its chevron at rest and shows it on hover, focus or open; a
  disabled one never shows it, as on SPM dev (spm AT-097).
- **`@org/ui-kit` — patch (Sampark):** a disabled Select / MultiSelect with a value
  shows it in the primary text colour (#151414) and a disabled checkbox label
  reads text-secondary (#595656), as on SPM dev read-only screens; empty
  disabled fields keep the placeholder colour; MyBKY unchanged (spm AT-102).
- **`@org/ui-kit` — patch (Sampark):** a selected MultiSelect option keeps the
  primary text colour (#151414), as on SPM dev; the checkbox is the only
  selected cue (spm AT-094).
- **`@org/ui-kit` — patch (Sampark):** a checked checkbox in a MultiSelect or
  TreeSelect panel is outlined like SPM dev (white box, 1px primary border,
  primary tick) instead of the preset's filled box (spm AT-094).
- **`@org/ui-kit` — patch (Sampark):** the paginator report reads in the primary
  text colour (#151414) with 4px inline padding, as on SPM dev; MyBKY unchanged
  (spm AT-078).
- **`@org/ui-kit` — patch (Sampark):** checkboxes in MultiSelect and TreeSelect
  panels (Select All and options) draw the SPM dev box themselves: 16px, 1px
  Mono/60 border, 4px radius, white fill. Before, a consumer's legacy CSS drew
  them; without it they fell back to the 20px preset box (spm AT-094).
- **`@org/ui-kit` — patch (Sampark):** a chip multiselect centres its chips and
  "+N" chip vertically in the 32px field; the base top-alignment stays for MyBKY,
  where chips wrap and the field grows (spm AT-083).
- **`@org/ui-kit` — patch (Sampark):** an accordion panel no longer grows wider
  than its accordion: the collapsible wrapper, its p-motion, the content and the
  body (and the body's direct children) take `min-width: 0`, so a wide child such
  as a chip multiselect after Select All stays inside a drawer instead of making it
  scroll sideways (spm AT-074).
- **`@org/ui-kit` — patch:** `baps-confirm-dialog` renders forwarded `header` /
  `message` / `footer` templates only while a confirmation is active, as PrimeNG
  does. With none active, a template reading `message.imageSrc` threw on every
  change detection, and that stalled every PrimeNG overlay on the page (selects
  opened with an invisible panel) (spm AT-069, root cause of AT-064).
- **`@org/ui-kit` — patch:** `baps-select`, `baps-multi-select` and
  `baps-tree-select` mark their form control touched on blur, as PrimeNG does;
  before, a required select opened and left empty stayed untouched (spm AT-065).

- **`@org/ui-kit` — patch (Sampark):** an open `appendTo="body"` tree-select's scrim
  catches outside clicks at z-index 3000 like SPM dev (the panel's overlay is lifted
  to 3001), so an outside click only closes it. Inline panels and MyBKY keep the
  base pass-through scrim (spm AT-012).
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-button` matches SPM dev:
  default-size label 14px and padding 8px 10px (`--space-2` / `--space-2-5`)
  whatever the host preset, and a disabled outlined button keeps a white fill.
  Before, the label and padding followed the host preset (16px, 0 12px in
  spm-ui). MyBKY unchanged (spm AT-050).
- **`@org/ui-kit` — patch:** `bapsTooltip` with `[appendTo]` bound to
  `undefined` attaches to `<body>` again. PrimeNG copied the undefined over its
  default and threw "Cannot append ... to undefined", so the tooltip never
  showed (the Storybook hover story regressed with 275fd17) (spm AT-053).
- **`@org/ui-kit` — patch, visual (Sampark):** chip MultiSelects stay on one
  line in the 32px field, as on SPM dev: chips shrink with an ellipsis and the
  `chipOverflow` "+N" chip never shrinks (a block label let them spill out of
  the field). A consumer `dropdownicon` svg keeps its own size instead of the
  chevron size, with no baseline gap (spm's 26x32 "switch" trigger). MyBKY
  unchanged (spm AT-045).
- **`@org/ui-kit` — patch, visual (Sampark):** MultiSelect chips match SPM dev:
  22px, Mono/20 fill, Mono/100 text, Mono/borders hairline (was MyBKY's tag
  grey), 500 weight, 8px sides; the label stays 12px (dev 13px, ask at demo).
  Option rows are 33px under any preset: the option checkbox host is pinned
  to its 16px box (spm-ui's preset made it 20px, rows 36px). MyBKY unchanged
  (spm AT-045).
- **`@org/ui-kit` — patch, visual (Sampark):** the MultiSelect panel header
  matches SPM dev: 91px, a Mono/20 search strip with a hairline over a white
  42px "Select All" row (14px/400 label, 12px padding and gap, on the options'
  12px rail; greyed when disabled). A selected MultiSelect row has no fill;
  only hover and focus paint one. MyBKY unchanged (spm AT-044).
- **`@org/ui-kit` — patch, visual (Sampark):** a raw PrimeNG `p-datepicker`
  with `iconDisplay="input"` keeps 40px (`--space-10`) on the right of its
  input, as in SPM dev; the Sampark `.p-inputtext` padding shorthand reset it
  to 8px, so typed dates ran under the calendar icon (spm AT-034). Kit
  `baps-datepicker` hosts are excluded. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** input placeholders read
  `--color-sampark-text-muted` (#9f9c9c), SPM dev's colour; they used
  `--color-sampark-text-placeholder` (#979493) (spm AT-035). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-menu` items are 36px
  rows with 14px text, 12px inline padding and line-height 1, measured on SPM
  dev; the preset left 32px rows in spm-ui (spm AT-040). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-menu` item icons are
  12px, as in SPM dev; PrimeNG's 16px `.pi` stretched the rows to 38px
  (spm AT-040). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-input-group` addons are
  weight 500 with 12px (`--space-3`) sides, and the suffix takes the prefix's
  `--color-sampark-mono-alpha4` tint, as SPM dev's Min/Max; they were 400,
  10px and a lighter alpha2 suffix. A group whose input is disabled fills
  with the disabled-input surface (`--color-sampark-secondary-0`) and keeps
  its border on hover. Dev's 13px addon label has no type-scale step, so the
  size stays 14px (ask-at-demo). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** the selected `baps-tree-select`
  node is weight 400, as in SPM dev; the base selected-option rule made it 500
  (spm AT-041). Its background stays Figma Primary/10 (ask-at-demo). MyBKY
  unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** a left-icon field has 8px on
  its right, as in SPM dev; it kept MyBKY's 14px (spm AT-036). MyBKY
  unchanged.
- **`@org/ui-kit` — patch, visual (raw PrimeNG only):** the datepicker input
  structure (input group, leading input icon, clear icon and their padding) now
  applies only inside `baps-datepicker`. Unscoped, it reached every raw
  PrimeNG `p-datepicker` in a consuming app and, because PrimeNG 21 renders
  `.p-datepicker-input-icon-container` rather than the kit's input group,
  pushed the calendar icon outside the field (spm-ui AT-034). `:where()` keeps
  the old specificity, so kit datepickers render unchanged in both brands.
- **`@org/ui-kit` — patch, visual (Sampark):** a Sampark `baps-menu` panel
  keeps its 200px minimum width when the app also ships legacy
  `.p-menu { min-width: fit-content }` (spm-ui: 98px before). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** a disabled Sampark
  `baps-toggleswitch` renders at 0.6 opacity, as in SPM dev (was full
  opacity). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (both brands, raw PrimeNG only):** the
  select trigger's `width: 100% !important` (`.p-select`, `.p-multiselect`,
  `.p-cascadeselect`, `.p-treeselect`) now applies only inside a kit host
  (`baps-select`, `baps-multi-select`, `baps-tree-select`, `baps-paginator`).
  Unscoped, it stretched every raw PrimeNG select in a consuming app (spm-ui's
  raw paginator rows-per-page rendered 1360px wide); the Sampark block's
  restatement under `.baps-ds-sampark` is removed for the same reason. Kit
  components render unchanged in both brands (F2).
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-input-group` addons no
  longer shrink below their text. In a narrow group (spm-ui's 166px duration
  Min/Max) the "Day/s" suffix collapsed to 38px and its text overflowed the
  10px padding; the field now gives up the width instead. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** an open `baps-accordion-panel`
  with a divider leaves 8px between the divider and its first field
  (`--space-2`), as in SPM dev (header, 8px, divider, 8px, field); the field
  sat 1px under the divider. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** the `baps-accordion-panel`
  clear icon is Sampark Mono/100 (#151414), as in SPM dev; it fell back to
  MyBKY Mono/500 (#6f777d) on Sampark pages, the one MyBKY colour spm-ui's
  brand-scan found on its kit Filters drawer. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** the Sampark trigger glyph
  replaces only chevrons (PrimeNG's default or a `pi-chevron-down` template).
  Any other consumer `dropdownicon` is shown as supplied, as SPM dev does
  (its up/down "switch" icon on Project Type / Sampark Type was being
  painted over with a chevron). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** TreeSelect leaf rows show the
  "–" marker again. PrimeNG hides a leaf's toggle button with
  `visibility: hidden`, which the marker (its `::before`) inherited, so it
  was never painted (spm-ui location tree). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-paginator` nav arrows are
  28px (`--form-field-sampark-height-sm`) with a 12px glyph
  (`--font-size-xs`), as in SPM dev (28px, ~12.8px); they were 32px with a
  16px glyph. Page links keep 32px. SPM dev's 13px report text has no token
  (ask-at-demo). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** a `baps-drawer` or
  `baps-dialog` left on its default brand inside a `.baps-ds-sampark` page no
  longer blurs the page behind it: the MyBKY frosted scrim (25px blur) leaked
  into Sampark pages, visible in every Sampark Storybook drawer. MyBKY
  unchanged.
- **`@org/ui-kit` — patch (Sampark table):** `.dt-frozen-right` still pins to
  the right edge by default, but its `right: 0` is no longer `!important`, so
  a table that pins several trailing columns can bind each one's offset with
  `[style.right]` (they all collapsed onto the edge before).
- **`@org/ui-kit` — patch, visual (Sampark):** dropdown chevrons follow SPM
  dev: 10px (`--font-size-2xs`) on Select and TreeSelect, 12px on
  MultiSelect; all were 12px. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** TreeSelect rows hover in
  Mono/10 (#f8f7f7) without the bar, as in SPM dev (was #f6f5f5 with the
  4px bar). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** Select, MultiSelect and
  TreeSelect panels are framed in Mono/40 (#bcb9b9) as in SPM dev; they
  used the lighter Mono/borders (#e1e0e0). Internal dividers are unchanged.
  MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** the selected option in
  Select and MultiSelect panels is the plain Sampark row surface (#f6f5f5)
  with no bar, as in SPM dev; the bar stays the hover/keyboard-focus cue.
  The rule is four classes deep so app CSS on the overlay at (0,3,0)
  `!important` (spm-ui painted the selected row #f8f7f7) no longer wins.
  MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** select-family option rows are
  content-sized as in SPM dev: Select 10px/16px padding (37px rows),
  MultiSelect and TreeSelect 8px/12px (33px), line-height normal. The base
  `min-height: 48px; line-height: 1.3` reached Sampark rows (measured 48px in
  spm-ui). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** input leading icons
  (`baps-inputicon`, iconfield search icons) use Sampark primary text
  (#151414). They inherited the `:root` MyBKY Mono/900 (#181b1d), the only
  MyBKY colour spm-ui's brand-scan found on its Template screens. SPM dev's
  #1a0701 has no token (ask-at-demo). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-message` text is
  12.72px/500 with a 13px icon, as in SPM dev (was 14px/400). The Sampark
  message rules moved to `_message-sampark.scss`, which `baps-message` now
  loads itself, so Storybook and per-component imports get them too; before,
  they existed only in the full bundle. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** the Filters drawer matches SPM
  dev: header inset 24/32/8px, content inset 12/32/32px with no panel
  padding or gap, footer inset to the content, 32px header actions, and
  `baps-accordion` sections with a 12px count-to-title gap, an 18px clear
  icon in a 28px button and two-column 12px field rows. The `#f6f7f8` header
  surface SPM uses has no Sampark token, so the header stays Mono/10
  (ask-at-demo). MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** list-overlay rows (select,
  multiselect, tree-select, paginator rows-per-page) are square on hover,
  focus and selected, as in SPM dev; they rounded to 4px before
  (`--select-option-radius`). Menu and listbox were already square. MyBKY
  unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** select, multiselect and
  tree-select triggers draw one 12px Mono/100 PrimeIcons chevron, as SPM dev
  does, including raw `p-select`/`p-multiselect` under `.baps-ds-sampark`
  (they mixed 14px and 16px SVG chevrons before). The glyph is a `::before`
  in the `primeicons` font, so **a Sampark app must load
  `primeicons/primeicons.css`**; without it the trigger is blank. DatePicker
  keeps its calendar glyph. MyBKY unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** tree-select and cascade-select
  placeholders render in the placeholder colour. The Sampark placeholder rule
  listed select and multiselect only, while the label rule above it gave all
  four the filled-text colour (measured tree-select placeholder #151414).
- **`@org/ui-kit` — patch, visual (Sampark):** select-family overlay rows draw
  one bar. Base `_select.scss` also painted `inset 3px var(--p-primary-600)` on
  hover/selected rows, read from the preset, so under a non-kit preset a second
  3px bar sat under Sampark's 4px `::before` (spm-ui: #bf5555).
- **`@org/ui-kit` — patch:** the select state guards are wrapped in `:where()`
  so they add no specificity. Unwrapped they put the base state rules at
  (0,5–6,0) `!important`, out-ranking the Sampark skin's state rules and
  every raw p-select on the page. Which state applies is unchanged.
- **`@org/ui-kit` — patch, visual (Sampark):** a page-level `.baps-ds-sampark`
  no longer restyles raw PrimeNG `p-drawer`s. The page-scope arm now matches
  only kit drawer panels, which always name their brand
  (`baps-drawer-mybky` / `baps-drawer-sampark`). Measured on a raw drawer
  under the scope: white, 16px radius, 32/24 padding, 20px title before.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-iconfield`'s icon sits
  centred. PrimeNG centres it with a negative `margin-top` and the kit with
  `translateY(-50%)`; together they lifted it 8px (measured on the shipped
  CSS with PrimeNG's runtime rule). The margin is reset for Sampark; MyBKY has
  the same double centring and is left for a separate decision.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-message` is SPM's compact
  inline row: inline-flex, 22px box (`--tag-sampark-height-s`), `0 0.25rem`
  padding, `0.125rem` gap, a 1px border in the badge colours instead of the
  MyBKY outline. Measured on the shipped CSS: 45px with 12/16 padding before.
- **`@org/ui-kit` — patch, visual (Sampark):** `baps-paginator`'s rows-per-page
  select is 28px (`--form-field-sampark-height-sm`). Its height rule was a
  descendant selector, but in v21 both classes sit on the same element, so it
  never matched.
- **`@org/ui-kit` — patch, visual:** `baps-chips-input`'s typing slot had no
  minimum width. Its `flex-basis` and `min-width` read a `--space-16` token
  that does not exist, so the browser dropped both declarations (measured:
  both computed `auto`). Both are now 4rem, the value the rule was written
  for, built from `--space-8`; a real 64px space token is a design decision.
  Its border is now `1px` instead of `0.0625rem`, which can round to 0 at
  some zoom levels.
- **`@org/ui-kit` — patch, visual:** `baps-input-number`'s spinner borders
  are `1px` instead of `0.0625rem`, which can round to 0 at some zoom levels.
  Identical at 100% zoom.
- **`@org/ui-kit` and `@org/ui-kit-react` — patch, visual:** `baps-menu`'s
  panel skin no longer restyles raw PrimeNG `p-menu`s elsewhere on the page.
  Rules were rooted at bare `.p-menu`; they now match `.baps-menu-panel`,
  which both menus add to their panel. `baps-menu` itself is unchanged: the
  radius now reads the real `--radius-mybky-md` (0.5rem, the same value the
  dead `--radius-mybky-default` fell back to), and the paddings, font size and
  weight now read space and font tokens of identical value.
- **`@org/ui-kit` — patch, a11y:** `baps-confirm-dialog` renders as
  `role="alertdialog"` with `aria-describedby` pointing at its message, so
  screen readers announce the confirmation and its question at once.
  Dead `.p-confirmdialog-icon` / `.p-confirmdialog-message` rules removed;
  the component never rendered those classes.
- **`@org/ui-kit` — patch:** `baps-confirm-dialog` now renders when
  `BapsConfirmationService` emits in a zoneless host. The service calls the
  dialog outside any template event, so its state changed and nothing
  scheduled a render: `visible` read true while the shell stayed closed.
  Zone-based apps were unaffected, because the triggering click ran change
  detection anyway.
- **`@org/ui-kit` and `@org/ui-kit-react` — patch, visual:** a page-level
  `.baps-ds-sampark` no longer restyles raw PrimeNG `p-table`s. The Sampark
  table skin's scope was `.baps-ds-sampark` itself, so its header rule
  (`nowrap`, `ellipsis`, `0 12px` padding, 40px) reached every table on the
  page and clipped a raw table's "Primary? ⓘ" header in spm-ui. Styling rules
  now match `.baps-ds-sampark baps-table`, the form base `_table.scss` already
  uses. The `--table-*` custom properties stay on the page scope, since they
  style nothing on their own and the raw-markup docs example reads them.
  `baps-table` in both brands is unchanged.
- **`@org/ui-kit` and `@org/ui-kit-react` — patch, visual:** dividers drew the
  wrong borders, two different ways. In the shipped stylesheet the type rules
  set a bare `border-style`, which styles all four sides of the line's
  `::before`; the three sides without a width fell back to `medium` (3px), so
  every React divider, and every Angular app importing `@org/ui-kit/styles`,
  drew a small box instead of a 1px rule. Each type now styles only the line's
  own side per orientation. Separately, the Angular divider's inline Sampark
  rules used a `border-top` / `border-left` shorthand, whose `solid` overrode
  the type, so Sampark dashed and dotted dividers rendered solid; they now set
  width and colour only. Measured on `main`: 0/12 brand × layout × type cases
  correct in the shipped CSS, Sampark dashed/dotted solid in Angular; after:
  12/12, and MyBKY Angular unchanged. `tools/check-react-divider.mjs` holds
  the shipped-CSS case in a real browser, and the Divider story
  *Interaction — one styled side per layout* holds the Angular one.
- **`@org/ui-kit-react` — patch, visual:** the React checkbox showed both the
  tick and the minus after `0ad83ec`. That fix replaced a hide/reveal pair with
  "show the glyph whenever one is present", which is correct in Angular because
  PrimeNG renders exactly one — React renders both and expects CSS to pick, and
  both packages ship the same stylesheet. The rule now hides the glyph that
  does not match the state, using the suffix classes Angular never emits, so it
  is inert there. Measured on React markup: unchecked 0 glyphs, checked 1
  (check), indeterminate 1 (minus); Angular unchanged in both brands and
  themes. `tools/check-react-checkbox.mjs` now holds this, in a real browser —
  the React package has no Storybook and its tests run in jsdom, which has no
  cascade, which is why nothing caught it.
- **`@org/ui-kit` — patch, visual:** the checkbox tick icon was not rendered
  (`0ad83ec`). The glyph is hidden by default and revealed when the box is
  checked, but the reveal matched `.p-checkbox-icon-check` and
  `.p-checkbox-indeterminate .p-checkbox-icon-minus` — names PrimeNG 21 does
  not emit, as its element is `class="p-checkbox-icon p-icon"`. So the tick
  stayed `display: none` at 0×0 in every state and a checked box looked
  identical to an unchecked one, while the underlying state was correct the
  whole time. The rule now keys on the icon's presence, which in v21 is
  exactly the checked-or-indeterminate condition because an unchecked box
  renders no icon element. Verified at 14×14 and 18×18 in MyBKY and Sampark,
  light and dark.
- **`@org/ui-kit` — patch, visual:** corrected the Angular toolbar's inherited
  text/border colour to use `--toolbar-sampark-title-color` instead of
  PrimeNG's fallback ink (`1e800d2`). This aligns the wrapper with its existing
  token and raw-markup partial; it does not introduce a new visual design.
- **`@org/ui-kit` — patch, visual:** added `box-sizing: border-box` to
  `.baps-paginator__gap` so its standalone `pagination.css` height is 30px
  instead of 34px (`4c053bc`). Storybook and applications with a global
  border-box reset already rendered 30px, so the visible correction affects
  raw-CSS consumers without that reset.
