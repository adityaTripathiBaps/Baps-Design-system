/**
 * The frame shared by the application page examples (Patterns / Dashboard,
 * Settings pages, Informational pages), written once.
 *
 * Untitled UI ships every page example twice: "01" with a sidebar and "02"
 * with a header navigation. Here that is one `nav` arg on each story, so a
 * page body is written once and shown in both frames.
 *
 * Plain strings and data only, no Angular imports: the stories import the
 * components, and a Node script can load this file to type-check the
 * templates with ngc (see the dashboard docs page, "How these were checked").
 */
import type { SnippetSet } from '../docs/snippet-setup';

export type AppPageNav = 'sidebar' | 'header';

/**
 * Page layout classes. Tokens only. The one literal is the 64rem breakpoint:
 * a media query cannot read a custom property.
 */
export const PAGE_CSS = `.app-page { display: flex; min-height: 100vh; background: var(--p-content-background); color: var(--p-text-color); font-size: var(--font-size-sm); }
.app-page--header { flex-direction: column; }
.app-page__nav { flex: none; position: sticky; top: 0; height: 100vh; }
.app-page__main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--space-8); padding: var(--space-8); }
.app-grid { display: grid; gap: var(--space-6); grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--space-16) * 4)), 1fr)); }
.app-split { display: grid; gap: var(--space-6); grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); align-items: start; }
.app-aside { display: grid; gap: var(--space-8); grid-template-columns: calc(var(--space-16) * 4) minmax(0, 1fr); align-items: start; }
.app-stack { display: flex; flex-direction: column; gap: var(--space-6); }
.app-row { display: flex; align-items: center; gap: var(--space-3); flex-wrap: wrap; }
.app-grow { flex: 1; min-width: 0; }
.app-muted { color: var(--p-text-muted-color); }
.app-figure { font-size: var(--font-size-3xl); font-weight: var(--font-weight-semibold); line-height: var(--font-line-height-tight); }
.app-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-4); }
.app-form-row { display: grid; gap: var(--space-8); grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); padding-block: var(--space-5); border-bottom: 1px solid var(--p-content-border-color); }
.app-form-row > :first-child { display: flex; flex-direction: column; gap: var(--space-1); }
.app-form-row label, .app-label { font-weight: var(--font-weight-medium); }
@media (max-width: 64rem) {
  .app-page:not(.app-page--header) { flex-direction: column; }
  .app-page__nav { position: static; height: auto; }
  .app-split, .app-aside, .app-form-row { grid-template-columns: minmax(0, 1fr); }
  .app-page__main { padding: var(--space-4); }
}
@media (prefers-reduced-motion: reduce) { .app-page * { transition: none; animation: none; } }`;

/** Sidebar items. Group headings are text rows, not buttons. */
export const NAV_ITEMS = [
  { label: 'Home', iconName: 'home' },
  { label: 'Dashboard', iconName: 'bar-chart' },
  { label: 'Sabha', iconName: 'calendar' },
  { label: 'Seva', iconName: 'hand-heart' },
  { label: 'Members', iconName: 'users-2' },
  { label: 'Donations', iconName: 'wallet-money' },
  { label: 'Messages', iconName: 'chat', badge: 4 },
  { label: 'Account', heading: true },
  { label: 'Settings', iconName: 'settings' },
  { label: 'Help', iconName: 'help' },
];

/** Header navigation links, the "02" frame. */
export const HEADER_LINKS = [
  { label: 'Home' },
  { label: 'Dashboard' },
  { label: 'Sabha' },
  { label: 'Seva' },
  { label: 'Members' },
  { label: 'Donations' },
  { label: 'Settings' },
];

/**
 * Wraps a page body in the frame. The story passes `nav` and `active`
 * (the current nav item) as props, plus `navItems` and `headerLinks`.
 */
export const shell = (body: string): string => `
<style>${PAGE_CSS}</style>
<div class="app-page" [class.app-page--header]="nav === 'header'">
  @if (nav === 'header') {
    <baps-navbar title="Mandir" [links]="headerLinks" [activeLink]="active">
      <baps-iconfield navbar-end>
        <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
        <input bapsInputText type="search" placeholder="Search" aria-label="Search" />
      </baps-iconfield>
      <baps-avatar navbar-end size="m" label="NP" />
    </baps-navbar>
  } @else {
    <baps-internal-navbar class="app-page__nav" [items]="navItems" [activeItem]="active" ariaLabel="Main">
      <baps-sidebar-card layout="row" tone="outline">
        <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" />
        <baps-utility-button bapsSidebarCardActions icon="logout" tooltip="Sign out" />
      </baps-sidebar-card>
    </baps-internal-navbar>
  }
  <main class="app-page__main">${body}
  </main>
</div>`;

/** The props every page story passes to `shell()`. */
export const shellProps = (nav: AppPageNav, active: string) => ({
  nav,
  active,
  navItems: NAV_ITEMS,
  headerLinks: HEADER_LINKS,
});

/** Story args and controls for the frame switch. */
export const NAV_ARG_TYPES = {
  nav: {
    control: 'inline-radio' as const,
    options: ['sidebar', 'header'],
    description: 'Untitled "01" pages use a sidebar, "02" pages a header navigation.',
  },
};

/** Framework snippets for the frame itself, shown once on each docs page. */
export const appShellSnippets: SnippetSet = {
  primeng: `<!-- component.ts:
imports: [BapsNavbar, BapsInternalNavbar, BapsSidebarCard, BapsAvatarLabelGroup, BapsUtilityButton, BapsAvatar, BapsIcon, BapsIconField, BapsInputIcon, BapsInputText]
nav: 'sidebar' | 'header' = 'sidebar';
active = 'Dashboard';
navItems: InternalNavItem[] = ${JSON.stringify(NAV_ITEMS)};
headerLinks: BapsNavbarLink[] = ${JSON.stringify(HEADER_LINKS)};

styles.css: the "Layout CSS" block on this page.
-->
${shell(`
    <!-- page body -->`).replace(/^\s*<style>[\s\S]*?<\/style>\n/, '')}`,
  react: `import '@org/tokens/css';
import '@org/ui-kit-react/styles';
import './app-page.css'; // the "Layout CSS" block on this page
import type { ReactNode } from 'react';
import {
  BapsAvatar, BapsAvatarLabelGroup, BapsIcon, BapsIconField, BapsInputIcon, BapsInputText,
  BapsInternalNavbar, BapsNavbar, BapsSidebarCard, BapsUtilityButton, type InternalNavItem,
} from '@org/ui-kit-react';

const NAV_ITEMS: InternalNavItem[] = ${JSON.stringify(NAV_ITEMS)};
const HEADER_LINKS = ${JSON.stringify(HEADER_LINKS)};

export function AppShell({ nav = 'sidebar', active, children }: { nav?: 'sidebar' | 'header'; active: string; children: ReactNode }) {
  return (
    <div className={nav === 'header' ? 'app-page app-page--header' : 'app-page'}>
      {nav === 'header' ? (
        <BapsNavbar
          title="Mandir"
          links={HEADER_LINKS}
          activeLink={active}
          end={
            <>
              <BapsIconField>
                <BapsInputIcon><BapsIcon name="search-2" size={16} /></BapsInputIcon>
                <BapsInputText type="search" placeholder="Search" aria-label="Search" />
              </BapsIconField>
              <BapsAvatar size="m" label="NP" />
            </>
          }
        />
      ) : (
        <BapsInternalNavbar className="app-page__nav" items={NAV_ITEMS} activeItem={active} ariaLabel="Main">
          <BapsSidebarCard
            layout="row"
            tone="outline"
            actions={<BapsUtilityButton icon="logout" tooltip="Sign out" />}
          >
            <BapsAvatarLabelGroup size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" />
          </BapsSidebarCard>
        </BapsInternalNavbar>
      )}
      <main className="app-page__main">{children}</main>
    </div>
  );
}`,
};

/**
 * The component.ts comment that opens an Angular page snippet: the data the
 * template binds, as fields. JSON keeps it one source with the story props.
 */
export const dataComment = (data: Record<string, unknown>): string =>
  `<!-- component.ts (inside <app-shell>, see "App frame" on this page):
${Object.entries(data)
  .map(([k, v]) => `${k} = ${literal(v)};`)
  .join('\n')}
-->`;

/** JSON, except a Date prints as `new Date(y, m, d, h, min)` rather than an ISO string. */
const literal = (v: unknown): string => {
  if (v instanceof Date) {
    return `new Date(${[v.getFullYear(), v.getMonth(), v.getDate(), v.getHours(), v.getMinutes()].join(', ')})`;
  }
  if (Array.isArray(v)) return `[${v.map(literal).join(', ')}]`;
  if (v && typeof v === 'object') {
    return `{ ${Object.entries(v)
      .map(([k, x]) => `${k}: ${literal(x)}`)
      .join(', ')} }`;
  }
  return JSON.stringify(v) ?? 'undefined';
};
