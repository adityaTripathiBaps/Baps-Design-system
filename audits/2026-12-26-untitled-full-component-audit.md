# Untitled UI React components: full audit against the BAPS kit (2026-12-26)

Source: every page in the Untitled UI React sidebar (`/react/components/*`), read
as page source on 2026-12-26: 30 base and 37 application UI pages. Compared with
the story exports in `libs/ui-kit/src/lib/components/*/*.stories.ts`.

Legend: **OK** covered · **GAP** component exists, use cases missing ·
**NEW** no component · **DEP** needs a new npm dependency (user approval) ·
**P0** already built on the unmerged `fix/p0-a11y-guards` branch (do not rebuild) ·
**RULING** differs on purpose by a BAPS ruling (BRAIN).

## Base components (30)

| Untitled page | Kit | Status | Missing use cases |
| --- | --- | --- | --- |
| Avatars | avatar, avatar-label-group | GAP | border ring, verified badge, placeholder icon, count (+5) avatar, profile photo placeholder/initials · add button = P0 |
| Badge groups | badge-group | GAP | `theme="modern"` (neutral bordered pill with coloured dot), leading and trailing |
| Badges | tag (+ badge counter) | GAP | icon leading as arrow (have icon), icon-only badge in a button · modern / dot / avatar = P0 · extra colours have no tokens |
| Button groups | button-group | GAP | dot items, disabled group, disabled single item, multiple selection |
| Buttons | button | OK / RULING | sizes xs–xl follow BAPS heights; secondary/tertiary destructive exist via severity |
| Checkboxes | checkbox | OK | — |
| Context menus | context-menu | GAP | **Advanced**: submenu, checkbox/radio selection items, shortcut addon, icons, divider, destructive item; Shift+F10 keyboard note |
| Credit cards | — | NEW | 13 card types (brand dark/light, gray dark/light, transparent, transparent gradient, 4 strips, 3 vertical strips), width scaling |
| Dropdowns | menu | GAP | search (simple/advanced), integrations list, account button trigger, account card xs/sm/md, account breadcrumb, link trigger |
| Featured icons | featured-icon | GAP | gradient and modern-neue themes (check), xl size |
| Illustrations | — | NEW | box / cloud / credit-card / documents × sm/md/lg SVG with badge icon (art from Figma) |
| Inputs | input, input-group, form-field | GAP | trailing dropdown, leading text addon, payment input (card logos), trailing button, ⌘K shortcut hint, date input, tag input outer · help-icon tooltip = P0 |
| Mobile app store buttons | app-store-badge | OK | — |
| Progress indicators | progress-bar, progress-circle | OK | — |
| QR codes | — | NEW / DEP | md/lg QR, gradient scan, logo image (`qr-code-styling`, approved for P0 scope per BRAIN) |
| Radio buttons | radio | OK | — |
| Radio groups | checkbox-card (type=radio) | GAP | avatar option, payment icon (logos), icon simple layout, checkbox indicator on single select |
| Rating badge and stars | rating | GAP | read-only half-star display, rating badge (wreath, title, subtitle, light/dark) |
| Text editors | editor | GAP | sm/md sizes, floating toolbar, bubble menu on selection, character-count hint, advanced toolbar |
| Select | select | GAP | searchable combobox with ⌘K, tag select, custom footer, sizes sm/md/lg story, disabled story |
| Multi-select | multi-select | GAP | icon leading options, custom footer |
| Sliders | slider | OK | — |
| Social buttons | social-button | GAP | `gray` theme naming (we have `color`), size md/lg, href as link, group layouts |
| Tags | tag | GAP | count, selectable (checkbox) tags single/multiple, selectable + close, selectable + count |
| Textareas | form-field textarea | GAP | sizes sm/md, invalid, disabled stories, resize options |
| Toggles | toggle-switch | OK | slim = P0 |
| Tooltips | tooltip | OK | — |
| Utility buttons | — | NEW | icon-only utility button secondary/tertiary xs/sm with tooltip, close button light/dark sm–lg |
| Verification code inputs | input-otp | GAP | four digits, disabled, invalid state stories (separator exists) |
| Video players | — | NEW | sm/md/lg native `<video>` player: thumbnail overlay, play, mute, fullscreen, time, progress, volume, speed |

## Application UI components (37)

| Untitled page | Kit | Status | Missing use cases |
| --- | --- | --- | --- |
| Activity feeds | — | NEW | divided / connected / spaced; message variants; attachment, labels, unseen dot |
| Activity gauges | — | NEW | concentric radial rings xs–lg (pure SVG possible, like progress-circle) |
| Alerts | alert | GAP | full-width banner with button/link actions, floating card with confirm + dismiss labels per colour |
| Breadcrumbs | breadcrumb | GAP | text-line, button type, slash divider, collapse to ellipsis, icon-only home, avatar workspace item, account switcher item |
| Calendars | — | NEW | month / week / day event calendar |
| Card headers | — | NEW | heading + badge + actions + dots menu, avatar variant |
| Carousels | carousel | GAP | framed dot pagination md/lg |
| Code snippets | terminal | NEW | line numbers, copy, show more, tabs (highlighting needs shiki = DEP; plain is possible) |
| Color pickers | color-picker | GAP | swatch picker, saved swatches, hue/alpha sliders, eye dropper, format select |
| Command menus | — | NEW | ⌘K palette: actions, users, stacked, integrations, empty state, preview |
| Content dividers | divider | GAP | label with lines, dual line, background fill, button / button group in divider |
| Date pickers | datepicker | GAP | date-time, range presets sidebar, calendar card, range calendar card |
| Empty states | — | NEW | featured icon / illustration / file icon / avatar radius / row / grid headers, patterns, sm–lg |
| File uploaders | file-upload | GAP | list item progress bar and progress fill, failed + retry, max size, images only |
| Filter bars | — | NEW | simple, tabs+search, date filters, dropdowns, advanced query rows, filter popover |
| Gradient pickers | — | NEW | linear/radial/angular/diamond, stops |
| Header navigations | navbar | GAP | dual-tier with tabs row (check MyBKY) |
| Image pickers | — | NEW | adjustments sliders, fill modes, rotate |
| Inline CTAs | — | NEW | image, actions, email field, plan, payment, receipt |
| Line & bar charts | — | NEW / DEP | 4 line, 3 bar (recharts or pure SVG) |
| Loading indicators | spinner | GAP | line-spinner (no track), dot-circle, label under spinner, sm–xl |
| Messaging | — | NEW | thread, status, composers, reactions, reply, attachment, audio, image, link preview, typing |
| Metrics | — | NEW | simple, icon 01–04, chart 01–04 (charts = DEP), change indicator types |
| Modals | dialog | GAP (templates) | 51 template examples; kit has dialog primitives + a few forms |
| Notifications | toast | GAP | icon colours, progress, image, avatar notifications with confirm/dismiss |
| Page headers | — | NEW | simple, avatar, banner, centred |
| Paginations | pagination | GAP | card minimal / advanced, button group, dot and line indicators |
| Pie charts | — | NEW / DEP | xxs–lg donut |
| Progress steps | steps, stepper | P0 | Untitled progress steps built on P0 branch |
| Radar charts | — | NEW / DEP | multi-series radar |
| Section footers | — | NEW | page and card footers with actions |
| Section headers | — | NEW | title + buttons / search / button group, with tabs |
| Sidebar navigations | panel-menu | NEW | simple, dual-tier, slim, dividers, subheadings, featured cards (13) |
| Drawers | drawer | GAP (templates) | 26 slideout templates; kit has primitives + filters |
| Tables | table | GAP | empty/error/offline states set (have Empty), table card header with badge |
| Tabs | tabs | P0 | button styles, vertical, full width built on P0 branch |
| Tree views | tree | GAP | connector lines, checkbox cascade selection story, sm/md sizes |

## Also on the sidebar (page examples, not components)

Dashboards 01/02, Settings pages 01/02, Informational pages 01/02, Log in,
Sign up, Verification, Forgot password, 404 sections, Email templates; 18
marketing sections and 10 marketing pages. These are compositions of the
components above.

## Totals

- OK: 9 · P0: 2 (+ parts of 5) · GAP: 34 · NEW: 25, of which 5 need a dependency or are chart-heavy (QR, line/bar, pie, radar, metrics charts).
