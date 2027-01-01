# Untitled UI React components: full audit against the BAPS kit

First run 2026-12-26. **Re-audited 2027-01-01 against main `75c66ff`.**

Source: every page in the Untitled UI React sidebar (`/react/components/*`).
The sidebar was re-read on 2027-01-01. It still lists 30 base and 37
application UI pages, with no page added since 2026-12-26.

Each row's 2026-12-26 gaps were checked one by one against the component
inputs and story exports under `libs/ui-kit/src/lib/components/*` and
`libs/ui-kit/src/lib/patterns/*` on main.

Legend:
- **OK:** covered.
- **GAP:** the component exists, but use cases are missing.
- **NEW:** no component.
- **DEP:** needs a new npm dependency (user approval).
- **P0:** built only on the unmerged `fix/p0-a11y-guards` branch, not on main.
- **RULING:** differs on purpose by a BAPS ruling (BRAIN).

## Totals (2027-01-01)

| | OK | GAP | P0 | DEP | RULING | NEW |
| --- | --- | --- | --- | --- | --- | --- |
| Base (30) | 23 | 2 | 4 | 0 | 1 | 0 |
| Application UI (37) | 32 | 2 | 2 | 1 | 0 | 0 |
| **All 67** | **55** | **4** | **6** | **1** | **1** | **0** |

On 2026-12-26 the counts were OK 9, P0 2, GAP 34 and NEW 25. No page lacks a
component any more.

What is left:
1. **P0 (6 pages):** the work exists on `fix/p0-a11y-guards` (17 commits, not
   merged). Merging or cherry-picking that branch closes these:
   - Avatars (add button)
   - Badges (modern / dot / avatar)
   - Inputs (help-icon tooltip)
   - Toggles (slim)
   - Progress steps (Untitled styles)
   - Tabs (button styles, vertical, full width)

   This is a user decision.
2. **GAP (4 pages):**
   - Tags: stories only. The code exists.
   - Context menus: destructive item.
   - Gradient pickers: radial / angular / diamond.
   - Image pickers: adjustments, fill modes, rotate, crop.
3. **DEP (1 page):** Code snippets: syntax highlighting needs `shiki`, which is
   a user decision. Plain code is done.
4. **RULING (1 page):** Buttons: sizes follow BAPS heights.

## Base components (30)

| Untitled page | Kit | Status | Still missing | Evidence |
| --- | --- | --- | --- | --- |
| Avatars | avatar, avatar-label-group | P0 | add button | `border`/`verified` inputs; Focused, Verified, Placeholder, GroupWithCount, ProfilePhoto, ProfilePlaceholder |
| Badge groups | badge-group | OK | — | `theme` input; Modern, Leading, Trailing |
| Badges | tag (+ badge counter) | P0 | modern / dot / avatar badge; extra colours have no tokens | WithIcon, IconOnly |
| Button groups | button-group | OK | — | Dots, Disabled (group + item), SingleSelection, MultipleSelection |
| Buttons | button | RULING | — (sizes follow BAPS heights) | severity covers secondary/tertiary destructive |
| Checkboxes | checkbox | OK | — | — |
| Context menus | context-menu | GAP | destructive (danger) item | Advanced (section header, icon, shortcut, separator, checkbox, radio submenu); Shift+F10 documented |
| Credit cards | credit-card | OK | — | `type`/`width`; all 13 types, Sizes |
| Dropdowns | menu | OK | — | Search, SearchAdvanced, Integrations, AccountButton, AccountCard, AccountBreadcrumb, ButtonLink |
| Featured icons | featured-icon | OK | — | gradient + modern-neue themes, xl; Themes, ThemeMatrix, Sizes |
| Illustrations | illustration | OK | — | Box/Cloud/Documents/CreditCard × sm/md/lg, BadgeOverride, NoBadge |
| Inputs | input, input-group, form-field | P0 | help-icon tooltip | TrailingDropdown, LeadingText, PaymentInput, TrailingButton, Shortcut, DateInput, TagInput |
| Mobile app store buttons | app-store-badge | OK | — | — |
| Progress indicators | progress-bar, progress-circle | OK | — | — |
| QR codes | qr-code | OK | — (built in-house, no dependency) | `size`/`scan`; Default, Large, GradientScan, CustomOptions (logo) |
| Radio buttons | radio | OK | — | — |
| Radio groups | checkbox-card (type=radio) | OK | — | AvatarOption, PaymentIcon, IconSimple, CheckboxIndicator |
| Rating badge and stars | rating | OK | — | ReadOnlyHalfStar, RatingBadge, RatingBadgeThemes |
| Text editors | editor | OK | — | SizeSmall, SizeMedium, FloatingToolbar, BubbleMenu, CharacterLimit, AdvancedToolbar |
| Select | select | OK | — | Search (⌘K hint), Tags, CustomFooter, Sizes, Disabled |
| Multi-select | multi-select | OK | — | IconLeading, CustomFooter |
| Sliders | slider | OK | — | — |
| Social buttons | social-button | OK | — (brand fills: open user decision) | `size`/`href`; Gray, Sizes, Link, group layouts |
| Tags | tag | GAP | stories: count, selectable single/multiple, selectable + close, selectable + count | `count` input and baps-tag-group selection exist; no story in tag.stories.ts |
| Textareas | form-field textarea | OK | — | TextareaSizes, TextareaInvalid, TextareaDisabled, TextareaResizable |
| Toggles | toggle-switch | P0 | slim | States, Sizes |
| Tooltips | tooltip | OK | — | — |
| Utility buttons | utility-button | OK | — | Secondary, Tertiary, Sizes, AsLink, CloseLight, CloseDark, CloseSizes |
| Verification code inputs | input-otp | OK | — | FourDigits, Disabled, Invalid |
| Video players | video-player | OK | — | native `<video>`: play, mute, full screen, time, progress, volume, speed; Small, Medium, Large, ThumbnailOverlay |

## Application UI components (37)

| Untitled page | Kit | Status | Still missing | Evidence |
| --- | --- | --- | --- | --- |
| Activity feeds | activity-feed | OK | — | Divided, Connected, Spaced, WithActions, Messages |
| Activity gauges | activity-gauge | OK | — | LegendRight, Sizes, OutOfTotal (pure SVG) |
| Alerts | alert | OK | — | FullWidth* (6 colours + links), Floating* (6 colours) |
| Breadcrumbs | breadcrumb | OK | — | TypeText, TypeTextLine, TypeButton, Dividers, Collapsed, HomeIcon, AvatarItem, AccountSwitcher |
| Calendars | calendar | OK | — | month, WeekView, DayView, MultiDayEvents, EventColors, MoreEvents, Mobile |
| Card headers | card-header | OK | — | TitleAndBadge, WithAvatar, WithActions, TitleOnly; dots menu |
| Carousels | carousel | OK | — | FramedDotsMd, FramedDotsLg |
| Code snippets | code-snippet (+ terminal) | DEP | syntax highlighting (`shiki`) | Default, ShowMore, Tabs, Dark, NoLineNumbers; copy, line numbers |
| Color pickers | color-picker | OK | — | SwatchPicker, SavedSwatches, MinimalPicker, HueSlider, TransparencySlider, Format; eye dropper |
| Command menus | command-menu | OK | — | Actions, Users, stacked, Integrations, EmptyState, Preview |
| Content dividers | divider | OK | — | SingleLine, DualLine, BackgroundFill, WithButton, WithButtonGroup |
| Date pickers | datepicker (+ calendar-card) | OK | — | DateTimePicker, DateRangePicker, CalendarCard, RangeCalendarCard; presets |
| Empty states | empty-state | OK | — | FeaturedIcon, Illustration, FileIcon, AvatarRing/Row/Grid, patterns, Sizes |
| File uploaders | file-upload | OK | — | ListItemProgressBar/Fill, AcceptImagesOnly, MaxSizeLimit, States (failed + retry) |
| Filter bars | filter-bar | OK | — | Simple, TabsSearch, TabsDatePicker, DateFilters, DropdownFilters, AdvancedRows |
| Gradient pickers | gradient-picker | GAP | radial, angular, diamond types | TwoStop, MultiStop, FreeColour (linear + angle only) |
| Header navigations | navbar | OK | — | DualTierHeader, HeaderLinks, HeaderMobileMenu |
| Image pickers | image-picker | GAP | adjustment sliders, fill modes, rotate, crop surface | AvatarDropzone, LogoDropzone, Buttons, Large, Validation |
| Inline CTAs | inline-cta | OK | — | WithImage, WithActions, EmailCapture, ChangePlan, Upgrade, PaymentMethod, Receipt |
| Line & bar charts | line-chart, bar-chart | OK | — | SingleLine, MultiLine, Area, AxisTitles; Vertical, Stacked, Horizontal (pure SVG) |
| Loading indicators | spinner | OK | — | Types (line-spinner, dot-circle), WithLabel, sizes to xl |
| Messaging | messaging | OK | — | thread, reactions, reply, attachment, voice, image, link preview, read receipts, typing, composers |
| Metrics | metric | OK | — | Simple, IconLayouts, ChartLayouts, WithMenu, WithAction |
| Modals | dialog + modal-header | OK | — | 51 templates in patterns/modals |
| Notifications | toast | OK | — | icon colours, ProgressNotification, ImageNotification, AvatarNotification |
| Page headers | page-header | OK | — | Simple, WithAvatar, Banner, BannerWithAvatar, Centered |
| Paginations | pagination | OK | — | Card minimal/advanced, ButtonGroup, Dot and Line indicators |
| Pie charts | pie-chart | OK | — | Donut, Pie, Sizes xxs–lg |
| Progress steps | steps, stepper | P0 | Untitled progress-step styles | main steps has no variant input (6b2f3ed on P0 branch) |
| Radar charts | radar-chart | OK | — | Single, Compare |
| Section footers | section-footer | OK | — | Section, CardFooter, WithButtonGroup, AlignStart |
| Section headers | section-header | OK | — | WithButtons, WithSearch, WithButtonGroup, WithTabs, WithMenu |
| Sidebar navigations | internal-navbar (+ sidebar-card) | OK | — | Simple, dividers, subheadings, Slim, DualTier, footers, MobileDrawer; 13 sidebar cards |
| Drawers | drawer | OK | — | 25 slideout templates. This is Untitled's full page; the old count of 26 was a miscount. |
| Tables | table | OK | — | NoResults, SomethingWentWrong, Offline, Empty, first-item states, TableCard (+ dots menu, small) |
| Tabs | tabs | P0 | button styles, vertical, full width | main tabs has only `brand`/`size` (172fb66 on P0 branch) |
| Tree views | tree | OK | — | Connectors, CheckboxCascade, Sizes |

## Also on the sidebar (page examples)

- **Application UI examples (6)** are all on main:
  - Dashboards: 13 stories.
  - Settings pages: 12 stories.
  - Informational pages: 15 stories.
- **Shared page examples (6)** are all on main:
  - Log in: 19 stories.
  - Sign up: 21 stories.
  - Verification: 3 stories.
  - Forgot password: 5 stories.
  - 404: 14 stories.
  - Email templates: 10 stories.
- **Marketing sections (18) and marketing pages (10)** are not built. They
  are waiting on a user decision. The static docs landing page is not a
  section library.
