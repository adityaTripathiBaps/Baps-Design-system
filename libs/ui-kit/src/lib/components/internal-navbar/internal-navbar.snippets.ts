/**
 * Framework snippets for the Internal navbar docs page.
 *
 * ## Proven standalone, and what it took
 *
 * `tools/check-standalone.mjs` reported this component as NOT standalone for
 * a long time: four differences across two elements. Three attempts went at it
 * as a layout problem and changed nothing.
 *
 * Dumping both sides element by element showed what the summary had hidden —
 * every box on the raw page was exactly ONE pixel wider. The nav carries
 * `border-width: 0 1px 0 0`; in Storybook that border sits inside the box, on
 * a bare page it sits outside, and every child inherited the shift. The cause
 * was a missing `box-sizing: border-box` reset, which Storybook supplies and
 * no ui-kit partial does. See `.agents/rules/app-shell-host-page.md`.
 *
 * With the reset, all seven elements match the live component on every
 * property. `_internal-navbar.scss` carries 105 rules and no `.p-*` selector
 * at all.
 *
 * ## Inputs become structure, not classes
 *
 * This is the first component on the site where the Angular inputs are not a
 * class map. `items` is an array the component expands into list rows, so
 * outside Angular you write the rows:
 *
 *   items           the <li> + <button> rows, written out or mapped
 *   activeItem      class="baps-internal-nav__item--active" on that row,
 *                   plus aria-current="page" on its button
 *   title           the optional __header / __title block
 *   collapsed       class="baps-internal-nav--collapsed" on the nav
 *   brand="sampark" class="baps-sampark" on the HOST element
 *
 * One more lives in the items array rather than the template, and it decides
 * which ELEMENT the row's icon is:
 *
 *   iconName  a BAPS glyph, drawn as an SVG by <baps-icon>
 *   icon      a PrimeIcons class string, drawn as <i class="… pi pi-cog">
 *
 * These snippets use `iconName` throughout, and so do all three app shells.
 * `icon` is back-compat the component's own docstring tells you not to prefer;
 * it also costs a consumer the whole primeicons font package for glyphs the
 * BAPS set already has. Reading a story template alone would not tell you
 * which is in play — the fact is in the items array.
 *
 * Every row is a real `<button type="button">`, not a div with a click
 * handler: it has to be reachable by keyboard and announced as actionable,
 * and the native element does both without help.
 *
 * ## The React detail that costs an hour
 *
 * `className` does not reach a custom element's class attribute in React 18.
 * Measured in a real app: `<baps-icon className="baps-internal-nav__icon">`
 * rendered with `class = null` while its inline `style` landed fine. The host
 * `<baps-internal-navbar>` is a custom element, so its brand class goes on
 * through a ref callback, and so does the glyph's layout class — which is why
 * the rows below render icons through `<Glyph>` (the helper the icon page
 * defines) rather than putting `className` on `<baps-icon>` directly. The
 * `<li>` and `<button>` around them are ordinary elements, where `className`
 * behaves normally.
 *
 * Nothing warns you. The component still renders — it just renders in the
 * wrong skin, or without the layout rule, and looks close enough to pass.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('internal-navbar');

export const internalNavbarSnippets: Record<string, SnippetSet> = {
  // Nesting is not a mode you switch on: it activates because some item has
  // `children`. That one fact changes every row, including the flat ones —
  // once any item nests, EVERY row grows a chevron slot (empty on leaves, so
  // labels stay aligned) and an aria-level. A flat items array renders with
  // no chevrons at all.
  //
  // Only expanded branches contribute rows. At rest nothing is expanded, so
  // the children below are absent from the DOM rather than hidden — which is
  // why the raw markup has five rows and the items array has eleven entries.
  //
  // data-level is omitted at level 0 (the component writes `row.level || null`)
  // and carries 1, 2, 3 below that; the 18px-per-level indent is keyed off it.
  // aria-level is the same number plus one, because ARIA counts from 1.
  Example: {
    primeng: `<baps-internal-navbar [items]="items" activeItem="Registrations" title="Diwali 2026" (itemClick)="onNav($event)" />

<!-- On the component:
     items: InternalNavItem[] = [
       { label: 'Overview', iconName: 'widget' },
       { label: 'Registrations', iconName: 'clipboard-list', badge: 12 },
       { label: 'Volunteers', iconName: 'users-2' },
       { label: 'Schedule', iconName: 'calendar' },
       { separator: true, label: 'sep-1' },
       { label: 'Settings', iconName: 'settings' },
     ] -->`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

export function EventNav() {
  const [active, setActive] = useState('Registrations');

  return (
    <BapsInternalNavbar
      title="Diwali 2026"
      items={[
        { label: 'Overview', iconName: 'widget' },
        { label: 'Registrations', iconName: 'clipboard-list', badge: 12 },
        { label: 'Volunteers', iconName: 'users-2' },
        { label: 'Schedule', iconName: 'calendar' },
        { separator: true, label: 'sep-1' },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={active}
      onItemClick={(item) => setActive(item.label)}
    />
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

export default function EventNav() {
  const [active, setActive] = useState('Registrations');

  return (
    <BapsInternalNavbar
      title="Diwali 2026"
      items={[
        { label: 'Overview', iconName: 'widget' },
        { label: 'Registrations', iconName: 'clipboard-list', badge: 12 },
        { label: 'Volunteers', iconName: 'users-2' },
        { label: 'Schedule', iconName: 'calendar' },
        { separator: true, label: 'sep-1' },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={active}
      onItemClick={(item) => setActive(item.label)}
    />
  );
}`,
  },
  Nested: {
    primeng: `<baps-internal-navbar [items]="items" activeItem="Dashboard" title="Navigation" />

<!-- On the component — nesting comes from a children array, nothing else:
     items = [
       { label: 'Dashboard', iconName: 'widget' },
       { label: 'Events', iconName: 'calendar', children: [
         { label: 'Seminars', children: [
           { label: 'Regional', children: [{ label: 'North Zone' }, { label: 'South Zone' }] },
           { label: 'National' },
         ] },
         { label: 'Workshops', badge: 4 },
       ] },
       { label: 'Members', iconName: 'users-2', children: [{ label: 'Karyakars' }, { label: 'Volunteers' }] },
       { separator: true, label: 'sep-1' },
       { label: 'Settings', iconName: 'settings' },
     ] -->`,
    custom: `<!-- The five rows the component renders AT REST. Events and Members hold
     children, but nothing is expanded yet, so those children have no elements
     here at all — expanding is what creates them.

     Every row carries a chevron because one item nests; Dashboard and Settings
     get the --empty variant, which holds the same width so their labels line
     up with Events and Members. Drop the chevron spans entirely and the labels
     shift left by the chevron's width.

     data-level is absent at level 0 and appears as data-level="1" and up on
     expanded children, carrying the 18px-per-level indent. -->
<baps-internal-navbar>
  <nav class="baps-internal-nav" aria-label="Section navigation">
    <div class="baps-internal-nav__header">
      <span class="baps-internal-nav__title">Navigation</span>
    </div>
    <ul class="baps-internal-nav__list">
      <li class="baps-internal-nav__item baps-internal-nav__item--active" aria-level="1">
        <button type="button" class="baps-internal-nav__link" aria-current="page">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <span class="baps-internal-nav__chevron baps-internal-nav__chevron--empty" aria-hidden="true">
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 1.5 3.5 3.5-3.5 3.5" /></svg>
          </span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['widget'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Dashboard</span>
        </button>
      </li>
      <li class="baps-internal-nav__item" aria-level="1">
        <button type="button" class="baps-internal-nav__link" aria-expanded="false">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <span class="baps-internal-nav__chevron" aria-hidden="true">
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 1.5 3.5 3.5-3.5 3.5" /></svg>
          </span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['calendar'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Events</span>
        </button>
      </li>
      <li class="baps-internal-nav__item" aria-level="1">
        <button type="button" class="baps-internal-nav__link" aria-expanded="false">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <span class="baps-internal-nav__chevron" aria-hidden="true">
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 1.5 3.5 3.5-3.5 3.5" /></svg>
          </span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['users-2'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Members</span>
        </button>
      </li>
      <li class="baps-internal-nav__separator"></li>
      <li class="baps-internal-nav__item" aria-level="1">
        <button type="button" class="baps-internal-nav__link">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <span class="baps-internal-nav__chevron baps-internal-nav__chevron--empty" aria-hidden="true">
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 1.5 3.5 3.5-3.5 3.5" /></svg>
          </span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['settings'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Settings</span>
        </button>
      </li>
    </ul>
    <div class="baps-internal-nav__footer"></div>
  </nav>
</baps-internal-navbar>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

export function NestedNav() {
  const [active, setActive] = useState('Dashboard');

  return (
    <BapsInternalNavbar
      title="Navigation"
      // Inline, so each iconName is checked against the icon set. Hoisted to a
      // plain const, a TypeScript file widens it to string and rejects it.
      items={[
        { label: 'Dashboard', iconName: 'widget' },
        { label: 'Events', iconName: 'calendar', children: [
          { label: 'Seminars', children: [
            { label: 'Regional', children: [{ label: 'North Zone' }, { label: 'South Zone' }] },
            { label: 'National' },
          ] },
          { label: 'Workshops', badge: 4 },
        ] },
        { label: 'Members', iconName: 'users-2', children: [{ label: 'Karyakars' }, { label: 'Volunteers' }] },
        { separator: true, label: 'sep-1' },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={active}
      onItemClick={(item) => !item.children && setActive(item.label)}
    />
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

export default function NestedNav() {
  const [active, setActive] = useState('Dashboard');

  return (
    <BapsInternalNavbar
      title="Navigation"
      // Inline, so each iconName is checked against the icon set. Hoisted to a
      // plain const, a TypeScript file widens it to string and rejects it.
      items={[
        { label: 'Dashboard', iconName: 'widget' },
        { label: 'Events', iconName: 'calendar', children: [
          { label: 'Seminars', children: [
            { label: 'Regional', children: [{ label: 'North Zone' }, { label: 'South Zone' }] },
            { label: 'National' },
          ] },
          { label: 'Workshops', badge: 4 },
        ] },
        { label: 'Members', iconName: 'users-2', children: [{ label: 'Karyakars' }, { label: 'Volunteers' }] },
        { separator: true, label: 'sep-1' },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={active}
      onItemClick={(item) => !item.children && setActive(item.label)}
    />
  );
}`,
  },

  // The Sampark rail: dark 72px tiles, icon over label, from the Sampark
  // Portal Figma (node 13197:89998). This is the shape both app shells use
  // for their sidebar.
  //
  // Three inputs do the work, and each lands somewhere different:
  //   brand="sampark"     class on the HOST element, not the nav
  //   [collapsed]="true"  class on the NAV element
  //   activeItem          a class on the row plus aria-current on its button
  //
  // Collapsed under Sampark still shows the label — that is the rail's whole
  // shape. Generic collapsed hides it, which is why the CSS keys the label's
  // display off the brand scope rather off collapsed alone.
  SamparkRail: {
    primeng: `<baps-internal-navbar brand="sampark" [collapsed]="true" [items]="items" activeItem="Settings" />

<!-- On the component:
     items = [
       { label: 'Dashboard', iconName: 'widget' },
       { label: 'Reports', iconName: 'bar-chart', notification: true },
       { label: 'Settings', iconName: 'settings' },
     ] -->`,
    custom: `<baps-internal-navbar class="baps-sampark">
  <nav class="baps-internal-nav baps-internal-nav--collapsed" aria-label="Section navigation">
    <ul class="baps-internal-nav__list">
      <li class="baps-internal-nav__item">
        <button type="button" class="baps-internal-nav__link">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['widget'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Dashboard</span>
        </button>
      </li>
      <li class="baps-internal-nav__item">
        <button type="button" class="baps-internal-nav__link">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['bar-chart'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Reports</span>
          <span class="baps-internal-nav__status-dot" aria-hidden="true"></span>
        </button>
      </li>
      <li class="baps-internal-nav__item baps-internal-nav__item--active">
        <button type="button" class="baps-internal-nav__link" aria-current="page">
          <span class="baps-internal-nav__bar" aria-hidden="true"></span>
          <baps-icon class="baps-internal-nav__icon"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['settings'] --></span></baps-icon>
          <span class="baps-internal-nav__label">Settings</span>
        </button>
      </li>
    </ul>
    <div class="baps-internal-nav__footer"></div>
  </nav>
</baps-internal-navbar>`,
    react: `${SETUP}

import { BapsInternalNavbar } from '@org/ui-kit-react';

export function SamparkRail({ active = 'Settings', onSelect }) {
  return (
    <BapsInternalNavbar
      brand="sampark"
      collapsed
      items={[
        { label: 'Dashboard', iconName: 'widget' },
        { label: 'Reports', iconName: 'bar-chart', notification: true },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={active}
      onItemClick={(item) => onSelect(item.label)}
    />
  );
}`,
    next: `'use client';

${SETUP}

import { usePathname, useRouter } from 'next/navigation';
import { BapsInternalNavbar } from '@org/ui-kit-react';

const ROUTES = {
  Dashboard: '/dashboard',
  Reports: '/reports',
  Settings: '/settings',
};

export default function SamparkRail() {
  const pathname = usePathname();
  const router = useRouter();

  const current = Object.keys(ROUTES).find((label) => ROUTES[label] === pathname);

  return (
    <BapsInternalNavbar
      brand="sampark"
      collapsed
      items={[
        { label: 'Dashboard', iconName: 'widget' },
        { label: 'Reports', iconName: 'bar-chart', notification: true },
        { label: 'Settings', iconName: 'settings' },
      ]}
      activeItem={current}
      onItemClick={(item) => router.push(ROUTES[item.label])}
    />
  );
}`,
  },

  // The meta's own story, and the simplest case: three links projected into
  // the component rather than passed as `items`. The nav chrome is the
  // component's; the anchors are yours.
  //
  // Projected content needs no list markup — the component's own <ul> stays
  // empty and the anchors sit beside it, which is why this example has no
  // __item or __link classes at all.
  Default: {
    primeng: `<baps-internal-navbar>
  <a href="#" class="active">Overview</a>
  <a href="#">Settings</a>
  <a href="#">Members</a>
</baps-internal-navbar>`,
    custom: `<!-- The nav element and its empty list are the component's structure; the
     anchors are projected, so they are written as-is. aria-current, not a
     class, is what a screen reader reads for "you are here" — the class only
     paints it. -->
<baps-internal-navbar>
  <nav class="baps-internal-nav" aria-label="Section navigation">
    <ul class="baps-internal-nav__list"></ul>
    <div class="baps-internal-nav__footer"></div>
  </nav>
  <a href="#" class="active" aria-current="page">Overview</a>
  <a href="#">Settings</a>
  <a href="#">Members</a>
</baps-internal-navbar>`,
    react: `${SETUP}

import { BapsInternalNavbar } from '@org/ui-kit-react';

const LINKS = [
  { label: 'Overview', active: true },
  { label: 'Settings', active: false },
  { label: 'Members', active: false },
];

export function Example() {
  return (
    <BapsInternalNavbar>
      {LINKS.map(({ label, active }) => (
        <a
          key={label}
          href="#"
          className={active ? 'active' : undefined}
          aria-current={active ? 'page' : undefined}
        >
          {label}
        </a>
      ))}
    </BapsInternalNavbar>
  );
}`,
    next: `${SETUP}

import Link from 'next/link';
import { BapsInternalNavbar } from '@org/ui-kit-react';

const LINKS = [
  ['Overview', '/overview'],
  ['Settings', '/settings'],
  ['Members', '/members'],
];

export default function Example({ pathname = '/overview' }) {
  return (
    <BapsInternalNavbar>
      {LINKS.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className={pathname === href ? 'active' : undefined}
          aria-current={pathname === href ? 'page' : undefined}
        >
          {label}
        </Link>
      ))}
    </BapsInternalNavbar>
  );
}`,
  },
  SamparkRailCompact: {
    primeng: `<baps-internal-navbar brand="sampark" [collapsed]="true" [compact]="true" [items]="items" [activeItem]="active" />`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

/* compact: the live SPM Portal rail, 80px wide (72px tiles) and filling its
   column's height, instead of Figma's 104px frame. */
export function CompactRail() {
  const [active, setActive] = useState('Settings');

  return (
    <div style={{ height: 360 }}>
      <BapsInternalNavbar
        brand="sampark"
        collapsed
        compact
        // Inline, so each iconName is checked against the icon set.
        items={[
          { label: 'Dashboard', iconName: 'widget' },
          { label: 'Reports', iconName: 'bar-chart', notification: true },
          { label: 'Settings', iconName: 'settings' },
        ]}
        activeItem={active}
        onItemClick={(item) => setActive(item.label)}
      />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

/* compact: the live SPM Portal rail, 80px wide (72px tiles) and filling its
   column's height, instead of Figma's 104px frame. */
export default function CompactRail() {
  const [active, setActive] = useState('Settings');

  return (
    <div style={{ height: 360 }}>
      <BapsInternalNavbar
        brand="sampark"
        collapsed
        compact
        // Inline, so each iconName is checked against the icon set.
        items={[
          { label: 'Dashboard', iconName: 'widget' },
          { label: 'Reports', iconName: 'bar-chart', notification: true },
          { label: 'Settings', iconName: 'settings' },
        ]}
        activeItem={active}
        onItemClick={(item) => setActive(item.label)}
      />
    </div>
  );
}`,
  },
  SamparkRailFlyout: {
    primeng: `<baps-internal-navbar brand="sampark" [collapsed]="true" [compact]="true" [items]="[{ label: 'Sampark', iconName: 'users-2', children: [...] }]" [activeItem]="active" />`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

/* On the collapsed Sampark rail a parent opens its children as a flyout
   menu beside the tile; a click outside or Escape closes it. onItemClick
   fires for the child that was picked. */
export function FlyoutRail() {
  const [active, setActive] = useState('Templates');

  return (
    <div style={{ height: 320 }}>
      <BapsInternalNavbar
        brand="sampark"
        collapsed
        compact
        items={[
          {
            label: 'Sampark',
            iconName: 'users-2',
            children: [
              { label: 'Dashboard', iconName: 'widget' },
              { label: 'Templates', iconName: 'window-frame' },
              { label: 'Projects', iconName: 'briefcase' },
            ],
          },
        ]}
        activeItem={active}
        onItemClick={(item) => setActive(item.label)}
      />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsInternalNavbar } from '@org/ui-kit-react';

/* On the collapsed Sampark rail a parent opens its children as a flyout
   menu beside the tile; a click outside or Escape closes it. onItemClick
   fires for the child that was picked. */
export default function FlyoutRail() {
  const [active, setActive] = useState('Templates');

  return (
    <div style={{ height: 320 }}>
      <BapsInternalNavbar
        brand="sampark"
        collapsed
        compact
        items={[
          {
            label: 'Sampark',
            iconName: 'users-2',
            children: [
              { label: 'Dashboard', iconName: 'widget' },
              { label: 'Templates', iconName: 'window-frame' },
              { label: 'Projects', iconName: 'briefcase' },
            ],
          },
        ]}
        activeItem={active}
        onItemClick={(item) => setActive(item.label)}
      />
    </div>
  );
}`,
  },
};
