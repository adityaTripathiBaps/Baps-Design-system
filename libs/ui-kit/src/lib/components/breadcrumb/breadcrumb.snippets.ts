/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = setupFor('breadcrumb', true);

const sets = (name: string, props: string, primeng: string): SnippetSet => ({
  react: `${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export function ${name}() {
  return (
    <BapsBreadcrumb
${props}
    />
  );
}`,
  next: `'use client';

${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export default function ${name}() {
  return (
    <BapsBreadcrumb
${props}
    />
  );
}`,
  primeng,
});

const TRAIL_TSX = `      home={{ url: '/' }}
      model={[
        { label: 'Mandirs', url: '/mandirs' },
        { label: 'Bochasan', url: '/mandirs/bochasan' },
        { label: 'Ravi sabha' },
      ]}`;
const TRAIL_NG = `[home]="{ routerLink: '/' }"
  [model]="[
    { label: 'Mandirs', routerLink: '/mandirs' },
    { label: 'Bochasan', routerLink: '/mandirs/bochasan' },
    { label: 'Ravi sabha' }
  ]"`;
const LONG_TSX = `      home={{ url: '/' }}
      model={[
        { label: 'Mandirs', url: '/mandirs' },
        { label: 'Gujarat', url: '/mandirs/gujarat' },
        { label: 'Bochasan', url: '/mandirs/gujarat/bochasan' },
        { label: 'Yuva mandal', url: '/mandirs/gujarat/bochasan/yuva' },
        { label: 'Attendance' },
      ]}`;
const LONG_NG = `[home]="{ routerLink: '/' }"
  [model]="[
    { label: 'Mandirs', routerLink: '/mandirs' },
    { label: 'Gujarat', routerLink: '/mandirs/gujarat' },
    { label: 'Bochasan', routerLink: '/mandirs/gujarat/bochasan' },
    { label: 'Yuva mandal', routerLink: '/mandirs/gujarat/bochasan/yuva' },
    { label: 'Attendance' }
  ]"`;


export const breadcrumbSnippets: Record<string, SnippetSet> = {
  // The page's opening example: the trail on an event's registrations page.
  Example: {
    react: `${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export function Example() {
  return (
    <BapsBreadcrumb
      home={{ icon: 'pi pi-home', url: '/' }}
      model={[
        { label: 'Events', url: '/events' },
        { label: 'Yuva shibir 2026', url: '/events/yuva-shibir-2026' },
        { label: 'Registrations' },
      ]}
    />
  );
}`,
    next: `'use client';

${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export default function Example() {
  return (
    <BapsBreadcrumb
      home={{ icon: 'pi pi-home', url: '/' }}
      model={[
        { label: 'Events', url: '/events' },
        { label: 'Yuva shibir 2026', url: '/events/yuva-shibir-2026' },
        { label: 'Registrations' },
      ]}
    />
  );
}`,
    primeng: `<baps-breadcrumb
  [home]="{ icon: 'pi pi-home', routerLink: '/' }"
  [model]="[
    { label: 'Events', routerLink: '/events' },
    { label: 'Yuva shibir 2026', routerLink: '/events/yuva-shibir-2026' },
    { label: 'Registrations' }
  ]"
></baps-breadcrumb>`,
  },
  Default: {
    react: `${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export function Default() {
  return (
    <BapsBreadcrumb
      brand="sampark"
      model={[
        { label: 'Electronics' },
        { label: 'Computers' },
        { label: 'Accessories' },
        { label: 'Keyboards' },
      ]}
    />
  );
}`,
    next: `'use client';

${SETUP}

import { BapsBreadcrumb } from '@org/ui-kit-react';

export default function Default() {
  return (
    <BapsBreadcrumb
      brand="sampark"
      model={[
        { label: 'Electronics' },
        { label: 'Computers' },
        { label: 'Accessories' },
        { label: 'Keyboards' },
      ]}
    />
  );
}`,
    primeng: `<baps-breadcrumb
  brand="sampark"
  [model]="[
    { label: 'Electronics' },
    { label: 'Computers' },
    { label: 'Accessories' },
    { label: 'Keyboards' }
  ]"
></baps-breadcrumb>`,
  },
  TypeText: sets('TextBreadcrumb', `      type="text"
${TRAIL_TSX}`, `<baps-breadcrumb
  type="text"
  ${TRAIL_NG}
></baps-breadcrumb>`),
  TypeTextLine: sets('TextLineBreadcrumb', `      type="text-line"
${TRAIL_TSX}`, `<baps-breadcrumb
  type="text-line"
  ${TRAIL_NG}
></baps-breadcrumb>`),
  TypeButton: sets('ButtonBreadcrumb', `      type="button"
${TRAIL_TSX}`, `<baps-breadcrumb
  type="button"
  ${TRAIL_NG}
></baps-breadcrumb>`),
  Dividers: sets('SlashBreadcrumb', `      type="text"
      divider="slash"
${TRAIL_TSX}`, `<baps-breadcrumb type="text" divider="chevron" ${TRAIL_NG}></baps-breadcrumb>
<baps-breadcrumb type="text" divider="slash" ${TRAIL_NG}></baps-breadcrumb>`),
  Collapsed: sets('CollapsedBreadcrumb', `      type="text"
      maxVisibleItems={3}
${LONG_TSX}`, `<baps-breadcrumb
  type="text"
  [maxVisibleItems]="3"
  ${LONG_NG}
></baps-breadcrumb>`),
  HomeIcon: sets('HomeBreadcrumb', `      type="button"
      homeAriaLabel="Home"
${TRAIL_TSX}`, `<baps-breadcrumb
  type="button"
  homeAriaLabel="Home"
  ${TRAIL_NG}
></baps-breadcrumb>`),
  AvatarItem: sets('WorkspaceBreadcrumb', `      type="button"
      model={[
        { label: 'Bochasan mandir', avatar: '/img/bochasan.png', url: '/mandir' },
        { label: 'Volunteers', url: '/mandir/volunteers' },
        { label: 'Seva roster' },
      ]}`, `<baps-breadcrumb
  type="button"
  [model]="[
    { label: 'Bochasan mandir', avatar: '/img/bochasan.png', routerLink: '/mandir' },
    { label: 'Volunteers', routerLink: '/mandir/volunteers' },
    { label: 'Seva roster' }
  ]"
></baps-breadcrumb>`),
  AccountSwitcher: sets('AccountBreadcrumb', `      type="button"
      model={[
        {
          label: 'Yuva mandal',
          avatar: '/img/yuva.png',
          accounts: [
            { label: 'Bal mandal', command: () => window.location.assign('/teams/bal') },
            { label: 'Kishore mandal', command: () => window.location.assign('/teams/kishore') },
          ],
        },
        { label: 'Members', url: '/members' },
        { label: 'Attendance' },
      ]}`, `<baps-breadcrumb
  type="button"
  [model]="[
    {
      label: 'Yuva mandal',
      avatar: '/img/yuva.png',
      accounts: [
        { label: 'Bal mandal', command: switchToBal },
        { label: 'Kishore mandal', command: switchToKishore }
      ]
    },
    { label: 'Members', routerLink: '/members' },
    { label: 'Attendance' }
  ]"
></baps-breadcrumb>`),
};
