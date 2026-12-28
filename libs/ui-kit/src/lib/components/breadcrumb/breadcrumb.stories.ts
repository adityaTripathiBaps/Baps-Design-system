import type { Meta, StoryObj } from '@storybook/angular';
import { BapsBreadcrumb } from './breadcrumb.component';
import { breadcrumbSnippets } from './breadcrumb.snippets';

const meta: Meta<BapsBreadcrumb> = {
  title: 'Components/Molecules/Breadcrumb',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-menu-breadcrumb.
  id: 'components-breadcrumb',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    styleClass: { control: 'text' },
    type: { control: 'inline-radio', options: [undefined, 'text', 'text-line', 'button'] },
    divider: { control: 'inline-radio', options: ['chevron', 'slash'] },
    maxVisibleItems: { control: 'number' },
  },
  component: BapsBreadcrumb,
  parameters: {
    snippets: breadcrumbSnippets,
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-breadcrumb [model]="model" [brand]="brand"></baps-breadcrumb>
    `,
  }),
};

export default meta;

export const Default: StoryObj<BapsBreadcrumb> = {
  args: {
    // Four levels, because a breadcrumb with one item shows none of what the
    // component does: the separators, the muted colour on the ancestors and the
    // bold weight on the current page all only appear in a chain. Restored from
    // the pre-existing visual baseline, which renders exactly this trail.
    model: [
      { label: 'Electronics' },
      { label: 'Computers' },
      { label: 'Accessories' },
      { label: 'Keyboards' },
    ],
  },
};

/**
 * The top of an event's registrations page: the trail back to the event and
 * the events list, so a coordinator can step up one level without the menu.
 */
export const Example: StoryObj<BapsBreadcrumb> = {
  render: () => ({
    props: {
      home: { icon: 'pi pi-home', url: '#' },
      model: [{ label: 'Events', url: '#' }, { label: 'Yuva shibir 2026', url: '#' }, { label: 'Registrations' }],
    },
    template: `<baps-breadcrumb [home]="home" [model]="model"></baps-breadcrumb>`,
  }),
};

/* ── Untitled UI breadcrumbs ──────────────────────────────────────────────
   One story per Untitled example. Each binds [brand] from the toolbar arg,
   so the page shows one brand at a time. */

const TRAIL = [
  { label: 'Mandirs', url: '#' },
  { label: 'Bochasan', url: '#' },
  { label: 'Ravi sabha' },
];
const HOME = { url: '#' };

const untitled = (attrs: string): StoryObj<BapsBreadcrumb>['render'] =>
  (args) => ({
    props: { ...args, trail: TRAIL, homeItem: HOME },
    template: `<baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" ${attrs}></baps-breadcrumb>`,
  });

/** type="text": 14px semibold links, the current page in the brand colour. */
export const TypeText: StoryObj<BapsBreadcrumb> = {
  name: 'Type: text',
  render: untitled('type="text"'),
};

/** type="text-line": the text trail between a rule above and below. */
export const TypeTextLine: StoryObj<BapsBreadcrumb> = {
  name: 'Type: text with line',
  render: untitled('type="text-line"'),
};

/** type="button": padded items with a hover fill; the current page is filled. */
export const TypeButton: StoryObj<BapsBreadcrumb> = {
  name: 'Type: button',
  render: untitled('type="button"'),
};

/** divider="chevron" (default) and divider="slash". */
export const Dividers: StoryObj<BapsBreadcrumb> = {
  render: (args) => ({
    props: { ...args, trail: TRAIL, homeItem: HOME },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem">
        <baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" type="text" divider="chevron"></baps-breadcrumb>
        <baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" type="text" divider="slash"></baps-breadcrumb>
        <baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" type="button" divider="slash"></baps-breadcrumb>
      </div>
    `,
  }),
};

/**
 * maxVisibleItems: a deep trail folds its middle into an ellipsis button,
 * "See all breadcrumb items". Activating it shows every crumb.
 */
export const Collapsed: StoryObj<BapsBreadcrumb> = {
  render: (args) => ({
    props: {
      ...args,
      homeItem: HOME,
      trail: [
        { label: 'Mandirs', url: '#' },
        { label: 'Gujarat', url: '#' },
        { label: 'Bochasan', url: '#' },
        { label: 'Yuva mandal', url: '#' },
        { label: 'Attendance' },
      ],
    },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem">
        <baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" type="text" [maxVisibleItems]="3"></baps-breadcrumb>
        <baps-breadcrumb [brand]="brand" [home]="homeItem" [model]="trail" type="button" [maxVisibleItems]="3"></baps-breadcrumb>
      </div>
    `,
  }),
};

/** The home crumb as an icon only, named "Home" for screen readers. */
export const HomeIcon: StoryObj<BapsBreadcrumb> = {
  name: 'Icon-only home',
  render: untitled('type="button" homeAriaLabel="Home"'),
};

/** A workspace crumb led by its avatar (decorative: the label names it). */
export const AvatarItem: StoryObj<BapsBreadcrumb> = {
  name: 'Avatar workspace',
  render: (args) => ({
    props: {
      ...args,
      trail: [
        { label: 'Bochasan mandir', avatar: 'https://picsum.photos/id/64/80/80', url: '#' },
        { label: 'Volunteers', url: '#' },
        { label: 'Seva roster' },
      ],
    },
    template: `<baps-breadcrumb [brand]="brand" [model]="trail" type="button"></baps-breadcrumb>`,
  }),
};

/**
 * Account switcher: a crumb with `accounts` becomes a button that opens a
 * baps-menu of the other accounts.
 */
export const AccountSwitcher: StoryObj<BapsBreadcrumb> = {
  render: (args) => ({
    props: {
      ...args,
      trail: [
        {
          label: 'Yuva mandal',
          avatar: 'https://picsum.photos/id/64/80/80',
          accounts: [{ label: 'Bal mandal' }, { label: 'Kishore mandal' }, { label: 'Mahila mandal' }],
        },
        { label: 'Members', url: '#' },
        { label: 'Attendance' },
      ],
    },
    template: `<baps-breadcrumb [brand]="brand" [model]="trail" type="button"></baps-breadcrumb>`,
  }),
};
