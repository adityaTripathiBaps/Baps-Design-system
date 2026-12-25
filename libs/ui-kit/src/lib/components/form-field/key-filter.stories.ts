import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BapsKeyFilter } from './directives/key-filter.directive';
import { BapsInputText } from './directives/input-text.directive';

const meta: Meta = {
  title: 'Components/Molecules/KeyFilter',
  id: 'components-keyfilter',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [moduleMetadata({ imports: [BapsKeyFilter, BapsInputText, FormsModule, ReactiveFormsModule] })],
};
export default meta;
type Story = StoryObj;

const field = (label: string, id: string, filter: string) => `
  <div style="display:grid;gap:var(--space-1)">
    <label for="${id}">${label}</label>
    <input bapsInputText id="${id}" ${filter} [(ngModel)]="v['${id}']" />
  </div>`;

/**
 * One field driven by the Controls panel. The directive's inputs come from a
 * PrimeNG host directive, which compodoc cannot see, so they are listed here.
 */
export const Playground: Story = {
  args: { bapsKeyFilter: 'int', validateOnly: false },
  argTypes: {
    bapsKeyFilter: {
      control: 'select',
      options: ['pint', 'int', 'pnum', 'num', 'money', 'hex', 'email', 'alpha', 'alphanum'],
      description: 'A preset name, or a RegExp from code.',
    },
    validateOnly: { control: 'boolean', description: 'Accept every keystroke; only mark the control invalid.' },
  },
  render: (args) => ({
    props: { ...args, value: '' },
    template: `<div style="display:grid;gap:var(--space-1);max-width:16rem">
      <label for="kf-play">Value</label>
      <input bapsInputText id="kf-play" [bapsKeyFilter]="bapsKeyFilter" [validateOnly]="validateOnly" [(ngModel)]="value" />
    </div>`,
  }),
};

/**
 * The guest count on a Diwali dinner registration. `pint` stops letters,
 * signs and decimals at the keyboard, so the count cannot be typed wrong.
 */
export const Example: Story = {
  render: () => ({
    props: { guests: '' },
    template: `<div style="display:grid;gap:var(--space-1);max-width:16rem">
      <label for="kf-guests">Number of guests</label>
      <input bapsInputText id="kf-guests" bapsKeyFilter="pint" inputmode="numeric" aria-describedby="kf-guests-help" [(ngModel)]="guests" />
      <small id="kf-guests-help">Include yourself.</small>
    </div>`,
  }),
};

/** PrimeNG "Presets". */
export const Presets: Story = {
  render: () => ({
    props: { v: {} },
    template: `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:var(--space-4)">
      ${field('Integer', 'kf-int', 'bapsKeyFilter="int"')}
      ${field('Number', 'kf-num', 'bapsKeyFilter="num"')}
      ${field('Money', 'kf-money', 'bapsKeyFilter="money"')}
      ${field('Hex', 'kf-hex', 'bapsKeyFilter="hex"')}
      ${field('Alphabetic', 'kf-alpha', 'bapsKeyFilter="alpha"')}
      ${field('Alphanumeric', 'kf-alnum', 'bapsKeyFilter="alphanum"')}
    </div>`,
  }),
};

/** PrimeNG "Regex": any RegExp; here, no special characters. */
export const Regex: Story = {
  render: () => ({
    props: { v: {}, blockChars: /^[^<>*!]+$/, blockSpace: /^[^\s]+$/ },
    template: `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:var(--space-4)">
      ${field('Block space', 'kf-space', '[bapsKeyFilter]="blockSpace"')}
      ${field('Block < > * !', 'kf-chars', '[bapsKeyFilter]="blockChars"')}
    </div>`,
  }),
};

/** `validateOnly`: typing is free; the form control turns invalid instead. */
export const ValidateOnly: Story = {
  render: () => ({
    props: { control: new FormControl('') },
    template: `<div style="display:grid;gap:var(--space-2);max-width:18rem">
      <label for="kf-validate">Integer (validate only)</label>
      <input bapsInputText id="kf-validate" bapsKeyFilter="int" [validateOnly]="true" [formControl]="control" />
      <code>value: "{{ control.value }}" · valid: {{ control.valid }}</code>
    </div>`,
  }),
};
