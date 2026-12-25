import { signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsButton } from '../button/button.component';
import { BapsSteps } from './steps.component';

const items = [
  { label: 'Personal info' },
  { label: 'Reservation' },
  { label: 'Review' },
];

const volunteerSteps = [
  { label: 'Your details' },
  { label: 'Choose seva' },
  { label: 'Confirm' },
];

const meta: Meta<BapsSteps> = {
  title: 'Components/Molecules/Steps',
  id: 'components-steps',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsSteps,
  decorators: [moduleMetadata({ imports: [BapsSteps, BapsButton] })],
};
export default meta;
type Story = StoryObj<BapsSteps>;

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: { model: items, activeIndex: 1, readonly: true },
  argTypes: { activeIndex: { control: { type: 'number', min: 0, max: 2 } } },
  render: (args) => ({
    props: args,
    template: `<baps-steps [model]="model" [activeIndex]="activeIndex" [readonly]="readonly" />`,
  }),
};

/** A volunteer sign-up form, part way through: details done, seva next. */
export const Example: Story = {
  render: () => ({
    props: { volunteerSteps },
    template: `<baps-steps [model]="volunteerSteps" [activeIndex]="1" />`,
  }),
};

/** PrimeNG "Basic": the first step is active; steps cannot be clicked. */
export const Basic: Story = {
  render: () => ({
    props: { items },
    template: `<baps-steps [model]="items" />`,
  }),
};

/** PrimeNG "Interactive": `readonly` off, so clicking a step moves to it. */
export const Interactive: Story = {
  render: () => ({
    props: { items, active: signal(0) },
    template: `<baps-steps [model]="items" [readonly]="false" [activeIndex]="active()" (activeIndexChange)="active.set($event)" />`,
  }),
};

/** PrimeNG "Controlled": the app moves the active step with its own buttons. */
export const Controlled: Story = {
  render: () => ({
    props: { items, active: signal(0) },
    template: `<div style="display:flex;gap:0.5rem;margin-bottom:1.5rem">
        <baps-button label="Back" severity="secondary" [disabled]="active() === 0" (click)="active.set(active() - 1)" />
        <baps-button label="Next" [disabled]="active() === 2" (click)="active.set(active() + 1)" />
      </div>
      <baps-steps [model]="items" [activeIndex]="active()" />`,
  }),
};
