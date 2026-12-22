# Untitled UI React vs BAPS kit: variant parity, every component

Date: 2026-12-21. Companion to `untitled-ui-gap-audit.md`. That file says
whether a component exists. This one compares the variants, props, sizes and
states inside each component that exists.

**How it was read.**
- **Untitled side:** every component page on untitledui.com/react, as MDX
  source: example headings, demo names and the FAQ props. The visuals did not
  render, so *(inf)* marks an item inferred from a demo name. The API tables on
  each page are separate components and were not in the source.
- **Kit side:** `@Input()`s and story exports in
  `libs/ui-kit/src/lib/components/<name>/`. The 16 folders missing from `main`
  were read from `feat/sampark-spm-parity`. A feature counts as present only
  if our wrapper exposes it or a story shows it; a PrimeNG input that is merely
  passed through does not count.
- **Not checked:** the Figma file (QERVV4a2Fpa1FmsZ5LGW3S) is still not
  shared with the connector.

**Correction to the gap audit.** `featured-icon` is being built right now:
it is untracked in `libs/ui-kit`, `styles/components` and `ui-kit-react`. The
gap audit still lists it as ✗.

Legend: ✓ full · ~ partial · ✗ missing

## Patterns that repeat across many components

Fixing these once fixes many components at the same time.

| Gap | Components affected |
| --- | --- |
| **Size scale.** Untitled uses `sm/md(/lg)`; the kit uses `small/large` plus a default, and some kit components have no size at all | button, checkbox, radio, select, input, textarea, toggle, tabs, table, tree, editor, input-otp, chip, spinner, pagination |
| **`hint` (supporting text under the label)** | checkbox, radio, toggle, select |
| **Leading dot / avatar / icon on items** | badge, tag, select items, dropdown items, breadcrumb |
| **Colour axis beyond the PrimeNG severities.** Untitled has `brand`, `gray` and a 12-colour badge palette | badge, alert, toast |
| **Featured-icon header** (component in progress) | modal, confirm-dialog, toast, empty states |
| **Shortcut / `addon` text (⌘K)** | dropdown, context-menu, input, select search |
| **Selection mode on groups** (`selectionMode`, `selectedKeys`) | button-group, tag group, dropdown, context-menu |
| **Empty-state recipe** (icon, title, text, CTA) | table, select, multi-select, filter bar |

## Base components

| Untitled | Kit | Verdict | Missing in kit |
| --- | --- | --- | --- |
| Avatars | avatar | ~ | online/offline `status` dot at bottom-right; `verified` tick; `count`/badge slot; `border` and `focusable` ring; fallback chain on image error; AvatarLabelGroup (avatar + name + subtitle); profile photo; company-icon overlay; "+ add user" button in a group |
| Badges | badge, tag | ~ | type axis pill-color / color / modern; 12-colour palette; leading dot, flag or avatar; close-X button; `iconTrailing` |
| Button groups | button-group | ✗ | the wrapper has no inputs: `selectionMode` single/multiple, `selectedKeys`, group `size`, group/item disabled, item icons, icon-only items, ARIA radiogroup/toolbar role |
| Buttons | button | ~ | secondary vs tertiary hierarchy *(inf: ≈ outlined/text)*; `link-gray` vs `link-color`; destructive set (primary/secondary/tertiary/link); `xs` size and a 5-step scale; leading AND trailing icon together; `showTextWhileLoading`; `href` (button rendered as a link) |
| Checkboxes | checkbox | ~ | `hint`; md size that also enlarges the label |
| Context menus | context-menu | ~ | shortcut text on items; checkable items (checkbox/radio/toggle) with sections; advanced example; Shift+F10 not verified |
| Dropdowns | menu, tiered-menu, users-dropdown | ~ | item shortcut, avatar, selection indicator; separator and section header as parts; triggers (dots button, avatar, account card xs/sm/md); search in the menu; `placement` |
| Inputs | form-field, input-group, input-mask | ~ | help icon with tooltip inside the field; ⌘K shortcut badge; leading/trailing dropdown addon; payment input with card icon; file input; vertical number steppers; sm/md/lg naming. Password toggle and tag input not checked |
| Multi-select / Select | select, multi-select, autocomplete | ~ | sm/md/lg; item icon, avatar and dot, repeated in the trigger; ⌘K hint; TagSelect; `label`/`hint`/`isRequired` on the component; selected-count formatter; empty-state title + description; Reset footer |
| Progress indicators | progress-bar, meter-group, knob | ~ | top/bottom floating labels; `valueFormatter`, `min`/`max`; **circular progress** (xxs–lg); half-circle gauge |
| Radio buttons | radio | ~ | `hint`; a **RadioGroup** container (group size, disabled, aria-label, layout) |
| Radio groups (cards) | — (segmented is a switcher) | ✗ | card radio group: icon simple, icon card, avatar, payment icon, radio-indicator and checkbox-indicator cards |
| Rating | rating | ~ | fractional fill (3.5); size preset; RatingBadge (laurel + stars + title, dark/light) |
| Sliders | slider | ~ | `labelPosition="bottom"`; `labelFormatter`; change-end event |
| Tags | tag, chip, chips-input | ✗/~ | X on the tag itself; `count`; checkbox tags with `selectionMode`; TagGroup (`size`, Backspace to remove, `disabledKeys`); leading dot or avatar; chip `size` |
| Text editors | editor | ~ | floating toolbar; bubble menu on selection; font select, link, image, AI "generate"; sm/md; remaining-characters hint *(not verified)* |
| Textarea | form-field textarea | ~ (near ✓) | size story; resize control; dark-mode resize handle |
| Toggles | toggle-switch | ~ | `hint`; `slim` track *(inf)*; `name`/`value` pass-through |
| Tooltips | tooltip | ✓/~ | `arrow` on/off; `offset`; controlled `isOpen` |
| Utility buttons | button icon-only | ~ | xs/sm utility sizes; built-in `tooltip` that also sets aria-label; `href`; **CloseButton** component (light/dark, xs–lg) |
| Verification code inputs | input-otp | ~ | `size` (6 steps); `onComplete`; `pattern`; Group/Slot/Separator parts |

## Application UI

| Untitled | Kit | Verdict | Missing in kit |
| --- | --- | --- | --- |
| Activity feeds | timeline | ✗/~ | FeedItem: avatar + status dot, name, action, `<time>`, message body; attachment card; label badges; unseen dot; divided/connected/spaced layouts; messages feed; sm/md |
| Alerts | alert, message | ~ | `brand`/`gray`/default colours; **full-width banner**; link-style actions; dismiss text label |
| Breadcrumbs | breadcrumb | ✗/~ | `type` text-line and button; chevron/slash divider input; `maxVisibleItems` with an ellipsis; avatar and icon items; account-switcher item; there is only one story |
| Carousels | carousel | ~ | md/lg sizes; framed pagination dot; parent API (`scrollTo`, `canScrollPrev`); prev/next parts that disable at the ends; `align` |
| Color pickers | color-picker | ✗/~ | alpha slider; separate hue slider; EyeDropper; format select + value input; `hsl`/`css` formats; saved colours; swatch pickers; minimal and palette pickers |
| Content dividers | divider | ~ | `type` single-line, dual-line and background-fill; story with a button as the content |
| Date pickers | datepicker | ~ | **range presets** (Today … All time); start/end inputs above the grid; Apply/Cancel footer; `highlightedDates`; `isDateUnavailable` function; calendar card; date-time story; 2 months → 1 below md |
| Drawers | drawer | ~ (shell ✓) | trigger part; animation spec *(inf)*; 26 content recipes (profile, chat, filters, notifications, order summary…) |
| File uploaders | file-upload | ~ | **file list item with progress** (bar / fill); failed state with retry and delete; complete state; `maxSize` with an error hint; rejected-file event; file-type icon |
| Filter bars | toolbar + date-filter pattern | ✗ | FilterBar parts (Root, Content, Actions, FilterRow, FilterIconButton); filter dropdown/dialog (field-operator-value rows, applied-count badge); advanced filters slideout; tabs+search and tabs+date-range layouts |
| Header navigations | navbar, menubar, mega-menu | ~ | dual-tier header (secondary row: buttons/tabs); data-driven `items` with `activeUrl`; centred layout; NavButton and account dropdown parts; mobile drawer content |
| Image pickers | — | ✗ | whole ImagePicker: preview, fill/fit/crop/tile, rotate, 7 adjustment sliders |
| Loading indicators | spinner, skeleton, block-ui | ~ | `line-simple` / `line-spinner` / `dot-circle` styles; sm/md/lg/xl sizes; `label` under the spinner; `role="status"` not verified |
| Modals | dialog, confirm-dialog | ~ | stacked vs horizontal layout; warning/destructive variants with a featured-icon header; animation spec; 51 content recipes (invite, 2FA, upload, share…) |
| Notifications | toast | ~ | `brand`/`gray` colours; featured-icon per colour; **progress toast**; avatar toast; image toast; action buttons (confirm/dismiss); mobile full width |
| Paginations | pagination | ~ | layouts (page default, minimal centre, card default/minimal/advanced, button-group); `align`; md/lg; `rounded`/`framed`; dot and line pagination; `siblingCount` |
| Progress steps | stepper, steps | ~ | description; vertical orientation; sm/md; featured-icon type; connector toggle; Minimal / MinimalConnected / TextWithLine variants |
| Sidebar navigations | internal-navbar, panel-menu | ~ | dual-tier (rail + panel); dividers and section subheadings; featured card slot; footer account card; mobile header; panel-menu has no badge or active-URL support |
| Tables | table, tree-table, data-view | ~ (features ✓) | card-header part; column-header tooltip; row-actions dropdown part; empty/error/offline recipes with CTA; sm/md naming |
| Tabs | tabs, segmented | ~ (largest gap) | list types button-brand/gray/border/minimal, underline, line; **vertical**; `fullWidth`; per-tab badge and icon; manual activation; collapses to a select on mobile |
| Tree views | tree | ~ | `showConnectors`; sm/md; trailing `action` slot; drop-indicator styling |

## Index check

Every name on Untitled's index is in the inventory. Some are named or split
differently:
- Multi-select has its own page.
- "Rating badge and stars".
- "Rich text editors".
- Charts are three pages: line & bar, pie, radar.
- Section headers and section footers are two pages.

Example pages (dashboards, settings, informational, auth, 404, email
templates) and all marketing sections are out of scope, as in the gap audit.

## Suggested order

Highest reach first:

1. **Size scale.** Decide the `sm/md/lg` naming once (it is a design and API
   decision) and apply it across the 15 components listed above.
2. **`hint` + RadioGroup.**
3. **Tabs:** types and vertical orientation.
4. **Badge / tag:** colour palette, dot, close-X.
5. **File-upload list item** with progress.
6. **Datepicker range presets** + Apply/Cancel footer.
7. **Featured-icon adoption** in dialog and toast, once it lands.
8. **Breadcrumb types**, **pagination layouts**, **spinner styles**.
9. **Larger new components:** FilterBar, circular progress, card radio
   group, FeedItem, CloseButton, ImagePicker.
