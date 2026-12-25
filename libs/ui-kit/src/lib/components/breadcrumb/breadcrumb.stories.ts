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
