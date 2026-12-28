import type { Meta, StoryObj } from '@storybook/angular';
import { BapsSpinner } from './spinner.component';

const meta: Meta<BapsSpinner> = {
  title: 'Components/Atoms/Spinner',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-misc-spinner.
  id: 'components-spinner',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: {
    // Design tab — the Figma frame this component implements, node 17512:84149.
    // Harvested from spinner.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=17512-84149' },
  },
  component: BapsSpinner,
  argTypes: {
    value: { control: { type: 'number', min: 0, max: 100 } },
    size: { control: 'select', options: ['small', 'large', 'sm', 'md', 'lg', 'xl'] },
    type: { control: 'inline-radio', options: ['line-simple', 'line-spinner', 'dot-circle'] },
    label: { control: 'text' },
    brand: { control: 'inline-radio', options: ['mybky', 'sampark'] },
  },
};

export default meta;

/** No `value` — the spinning quarter arc. Figma 17512:84149. */
export const Indeterminate: StoryObj<BapsSpinner> = {
  args: { size: 'small' },
};

/**
 * A project dashboard fetching this week's seva assignments: the spinner
 * sits beside a line saying what is loading. The line is hidden from screen
 * readers because the spinner's own label already says it.
 */
export const Example: StoryObj<BapsSpinner> = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 0.75rem; align-items: center">
        <baps-spinner size="small" ariaLabel="Loading this week's sevas"></baps-spinner>
        <span aria-hidden="true">Loading this week's sevas…</span>
      </div>
    `,
  }),
};

/** `value` set — the ring fills clockwise from 12 o'clock. Figma 17512:84516. */
export const Determinate: StoryObj<BapsSpinner> = {
  args: { value: 75 },
};

/** The six states Figma draws for the determinate loader. */
export const DeterminateSteps: StoryObj<BapsSpinner> = {
  args: {},
  render: (args) => ({
    props: { ...args, steps: [0, 25, 50, 75, 90, 100] },
    template: `
      <div style="display: flex; gap: 1.25rem; align-items: center; background: #333; padding: 1.25rem">
        @for (step of steps; track step) {
          <baps-spinner [value]="step" [brand]="brand"></baps-spinner>
        }
      </div>
    `,
  }),
};

/** Both size steps, both brands. */
export const Sizes: StoryObj<BapsSpinner> = {
  // Shows both brands at once — hidden unless the Comparison toolbar toggle is on.
  tags: ['ds:comparison'],
  render: () => ({
    template: `
      <div style="display: flex; gap: 1.25rem; align-items: center; background: #333; padding: 1.25rem">
        <baps-spinner size="small" brand="mybky"></baps-spinner>
        <baps-spinner size="large" brand="mybky"></baps-spinner>
        <baps-spinner size="small" brand="sampark"></baps-spinner>
        <baps-spinner size="large" brand="sampark"></baps-spinner>
      </div>
    `,
  }),
};

/**
 * Untitled "Loading indicators" types: line-simple (arc over a track, the
 * default), line-spinner (a longer arc, no track), dot-circle (a ring of
 * fading dots). All three only rotate.
 */
export const Types: StoryObj<BapsSpinner> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 2rem; align-items: center">
        <baps-spinner type="line-simple" size="md" [brand]="brand" ariaLabel="Loading sevas"></baps-spinner>
        <baps-spinner type="line-spinner" size="md" [brand]="brand" ariaLabel="Loading sevas"></baps-spinner>
        <baps-spinner type="dot-circle" size="md" [brand]="brand" ariaLabel="Loading sevas"></baps-spinner>
      </div>
    `,
  }),
};

/** Untitled sizes, under their own names: sm 32 / md 48 / lg 56 / xl 64. */
export const UntitledSizes: StoryObj<BapsSpinner> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 2rem; align-items: center">
        <baps-spinner size="sm" [brand]="brand" ariaLabel="Loading"></baps-spinner>
        <baps-spinner size="md" [brand]="brand" ariaLabel="Loading"></baps-spinner>
        <baps-spinner size="lg" [brand]="brand" ariaLabel="Loading"></baps-spinner>
        <baps-spinner size="xl" [brand]="brand" ariaLabel="Loading"></baps-spinner>
      </div>
    `,
  }),
};

/**
 * label: visible text under the ring (14px at sm/md, 18px at lg/xl). It is
 * also the accessible name, so the label and the announcement match.
 */
export const WithLabel: StoryObj<BapsSpinner> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 2.5rem; align-items: flex-start">
        <baps-spinner size="sm" label="Loading sabha list" [brand]="brand"></baps-spinner>
        <baps-spinner size="md" type="line-spinner" label="Loading sabha list" [brand]="brand"></baps-spinner>
        <baps-spinner size="lg" type="dot-circle" label="Loading sabha list" [brand]="brand"></baps-spinner>
        <baps-spinner size="xl" label="Loading sabha list" [brand]="brand"></baps-spinner>
      </div>
    `,
  }),
};
