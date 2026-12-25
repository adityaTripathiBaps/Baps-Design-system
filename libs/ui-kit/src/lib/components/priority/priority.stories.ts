import type { Meta, StoryObj } from '@storybook/angular';
import { BapsPriority } from './priority.component';

const meta: Meta<BapsPriority> = {
  title: 'Components/Atoms/Priority',
  id: 'components-priority',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/PKHWEQTVUKl6FAeQSIkXMW/?node-id=5959-99251',
    },
  },
  component: BapsPriority,
  args: { level: 'high', interactive: false },
  argTypes: {
    level: { control: 'inline-radio', options: ['high', 'medium', 'low', 'none'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
  },
  render: (args) => ({
    props: args,
    template: `<baps-priority [level]="level" [interactive]="interactive" [brand]="brand" />`,
  }),
};

export default meta;
type Story = StoryObj<BapsPriority>;

export const Playground: Story = {};

/**
 * A project task list for an upcoming event: each row leads with its
 * priority so the urgent work is found at a glance. Read-only, so no
 * `interactive`.
 */
export const Example: Story = {
  render: () => ({
    props: {
      tasks: [
        { level: 'high', title: 'Book the main hall' },
        { level: 'medium', title: 'Print volunteer badges' },
        { level: 'low', title: 'Order flowers for the stage' },
      ],
    },
    template: `
      <ul style="list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem;">
        @for (t of tasks; track t.title) {
          <li style="display:flex; align-items:center; gap:0.5rem;"><baps-priority [level]="t.level" /> {{ t.title }}</li>
        }
      </ul>
    `,
  }),
};

/**
 * Figma's two rows: the four levels at rest, and the same four with
 * `interactive` set. Hover the bottom row to see the filled square.
 */
export const Levels: Story = {
  render: () => ({
    props: { levels: ['high', 'medium', 'low', 'none'] },
    template: `
      <div style="display:grid; grid-template-columns:repeat(4, 1.5rem); gap:1.25rem;">
        @for (l of levels; track l) { <baps-priority [level]="l" /> }
        @for (l of levels; track l) { <baps-priority [level]="l" [interactive]="true" /> }
      </div>
    `,
  }),
};
