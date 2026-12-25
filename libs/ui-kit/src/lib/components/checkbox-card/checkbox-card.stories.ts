import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsAvatar } from '../avatar/avatar.component';
import { BapsTag } from '../tag/tag.component';
import { BapsCheckboxCard } from './checkbox-card.component';

/**
 * Checkbox card — after Untitled UI "Checkbox groups" (Checkbox, Radio button,
 * Icon simple, Avatar, Icon card). Colours are BAPS tokens and follow the brand
 * toolbar; no story pins a brand.
 */
const meta: Meta<BapsCheckboxCard> = {
  title: 'Components/Atoms/Checkbox Card',
  id: 'components-checkbox-card',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCheckboxCard,
  decorators: [moduleMetadata({ imports: [BapsCheckboxCard, BapsAvatar, BapsTag, FormsModule] })],
  argTypes: {
    type: { control: 'radio', options: ['checkbox', 'radio'] },
    indicator: { control: 'radio', options: ['leading', 'trailing'] },
    size: { control: 'radio', options: ['sm', 'md'] },
    label: { control: 'text' },
    labelMeta: { control: 'text' },
    hint: { control: 'text' },
    icon: { control: 'text' },
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
  args: {
    type: 'checkbox',
    indicator: 'leading',
    size: 'sm',
    label: 'Parking seva',
    labelMeta: '4 to 8 PM',
    hint: 'Guide cars into the north lot from gate 2.',
    disabled: false,
    checked: true,
  },
};

export default meta;

type Story = StoryObj<BapsCheckboxCard>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:32rem">
        <baps-checkbox-card [type]="type" [indicator]="indicator" [size]="size" [label]="label"
          [labelMeta]="labelMeta" [hint]="hint" [icon]="icon" [disabled]="disabled" [(checked)]="checked" />
      </div>
    `,
  }),
};

/**
 * A volunteer picks one shift for the Diwali festival. Radio cards share a
 * name and one model, so choosing one clears the others.
 */
export const Example: Story = {
  render: () => ({
    props: { shift: 'evening' },
    template: `
      <fieldset style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <legend style="margin-bottom:0.75rem; font-weight:500">Choose your shift</legend>
        <baps-checkbox-card type="radio" name="shift" value="morning" icon="clock" indicator="trailing"
          label="Morning" labelMeta="8 AM to 12 PM" hint="Set up the stage and the shoe racks." [(ngModel)]="shift" />
        <baps-checkbox-card type="radio" name="shift" value="evening" icon="clock" indicator="trailing"
          label="Evening" labelMeta="4 to 8 PM" hint="Guide families to the fireworks area." [(ngModel)]="shift" />
        <baps-checkbox-card type="radio" name="shift" value="night" icon="clock" indicator="trailing"
          label="Night" labelMeta="8 to 11 PM" hint="Clear the hall and stack the chairs." [(ngModel)]="shift" />
      </fieldset>
      <p style="margin-top:1rem">Selected: {{ shift }}</p>
    `,
  }),
};

/** Leading checkbox: any number can be on. */
export const Checkboxes: Story = {
  render: () => ({
    props: { parking: true, kitchen: false },
    template: `
      <fieldset style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <legend style="margin-bottom:0.75rem; font-weight:500">Where can you help?</legend>
        <baps-checkbox-card label="Parking" hint="Guide cars into the north lot." [(ngModel)]="parking" />
        <baps-checkbox-card label="Kitchen" hint="Serve prasad after the arti." [(ngModel)]="kitchen" />
      </fieldset>
    `,
  }),
};

/** Leading radio: a dot, as baps-radio. */
export const Radios: Story = {
  render: () => ({
    props: { size: 'family' },
    template: `
      <fieldset style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <legend style="margin-bottom:0.75rem; font-weight:500">Pass type</legend>
        <baps-checkbox-card type="radio" name="pass" value="single" label="Single" hint="One person." [(ngModel)]="size" />
        <baps-checkbox-card type="radio" name="pass" value="family" label="Family" hint="Up to six people from one home." [(ngModel)]="size" />
      </fieldset>
    `,
  }),
};

/** Any leading visual goes in the bapsCardMedia slot: here an avatar. */
export const WithAvatar: Story = {
  render: () => ({
    props: { lead: 'nilesh' },
    template: `
      <fieldset style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <legend style="margin-bottom:0.75rem; font-weight:500">Team lead</legend>
        <baps-checkbox-card type="radio" name="lead" value="nilesh" indicator="trailing"
          label="Nilesh Patel" labelMeta="Parking" hint="Leads 12 volunteers." [(ngModel)]="lead">
          <baps-avatar bapsCardMedia label="NP" size="s" aria-hidden="true" />
        </baps-checkbox-card>
        <baps-checkbox-card type="radio" name="lead" value="priya" indicator="trailing"
          label="Priya Shah" labelMeta="Kitchen" hint="Leads 8 volunteers." [(ngModel)]="lead">
          <baps-avatar bapsCardMedia label="PS" size="s" aria-hidden="true" />
        </baps-checkbox-card>
      </fieldset>
    `,
  }),
};

/** The default slot sits under the text: a tag, a price, a short list. */
export const WithContent: Story = {
  render: () => ({
    props: { plan: 'yearly' },
    template: `
      <fieldset style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <legend style="margin-bottom:0.75rem; font-weight:500">Membership</legend>
        <baps-checkbox-card type="radio" name="plan" value="monthly" icon="calendar" indicator="trailing" size="md"
          label="Monthly" labelMeta="₹100 a month" hint="Cancel any time." [(ngModel)]="plan" />
        <baps-checkbox-card type="radio" name="plan" value="yearly" icon="calendar" indicator="trailing" size="md"
          label="Yearly" labelMeta="₹1,000 a year" hint="Two months free." [(ngModel)]="plan">
          <baps-tag value="Best value" severity="success" />
        </baps-checkbox-card>
      </fieldset>
    `,
  }),
};

/** sm: 14px text, 16px control · md: 16px text, 22px control. */
export const Sizes: Story = {
  render: () => ({
    props: { a: true, b: true },
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; max-width:32rem">
        <baps-checkbox-card size="sm" label="Small" hint="14px text, 16px control." [(ngModel)]="a" />
        <baps-checkbox-card size="md" label="Medium" hint="16px text, 22px control." [(ngModel)]="b" />
      </div>
    `,
  }),
};

/** Resting, selected, and both disabled, for each indicator. */
export const States: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:0.75rem; max-width:48rem">
        <baps-checkbox-card label="Available" hint="Not selected." />
        <baps-checkbox-card label="Selected" hint="Accent border and tint." [checked]="true" />
        <baps-checkbox-card label="Disabled" hint="Cannot be changed." [disabled]="true" />
        <baps-checkbox-card label="Disabled, selected" hint="Kept, cannot be changed." [disabled]="true" [checked]="true" />
        <baps-checkbox-card indicator="trailing" icon="home" label="Available" hint="Not selected." />
        <baps-checkbox-card indicator="trailing" icon="home" label="Selected" hint="Filled check circle." [checked]="true" />
        <baps-checkbox-card indicator="trailing" icon="home" label="Disabled" hint="Cannot be changed." [disabled]="true" />
        <baps-checkbox-card indicator="trailing" icon="home" label="Disabled, selected" hint="Kept, cannot be changed." [disabled]="true" [checked]="true" />
      </div>
    `,
  }),
};
