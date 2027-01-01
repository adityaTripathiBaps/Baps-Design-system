import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { BapsIftaLabel } from './ifta-label.component';
import { BapsInputText } from './directives/input-text.directive';
import { BapsSelect } from '../select/select.component';

const meta: Meta<BapsIftaLabel> = {
  title: 'Components/Molecules/IftaLabel',
  id: 'components-iftalabel',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsIftaLabel,
  decorators: [moduleMetadata({ imports: [BapsIftaLabel, BapsInputText, BapsSelect, FormsModule] })],
};
export default meta;
type Story = StoryObj<BapsIftaLabel>;

/**
 * One labelled field driven by the Controls panel. IftaLabel itself only has
 * styling inputs, so the controls drive the label text and the field's state.
 */
export const Playground: StoryObj<{ label: string; invalid: boolean; disabled: boolean }> = {
  args: { label: 'Username', invalid: false, disabled: false },
  render: (args) => ({
    props: { ...args, value: '' },
    template: `
      <baps-iftalabel style="display:block;max-width:18rem">
        <input bapsInputText id="ifta-play" [(ngModel)]="value" [invalid]="invalid" [disabled]="disabled" autocomplete="off" />
        <label for="ifta-play">{{ label }}</label>
      </baps-iftalabel>`,
  }),
};

/**
 * A compact filter row above a volunteer roster, where labels above each
 * field would push the list down the page.
 */
export const Example: Story = {
  render: () => ({
    props: { name: '', centre: 'Robbinsville', centres: ['Robbinsville', 'Edison', 'Atlanta'] },
    template: `
      <div style="display:flex;gap:var(--space-3);flex-wrap:wrap">
        <baps-iftalabel style="display:block;width:14rem">
          <input bapsInputText id="ifta-ex-name" [(ngModel)]="name" autocomplete="off" />
          <label for="ifta-ex-name">Volunteer name</label>
        </baps-iftalabel>
        <baps-iftalabel style="display:block;width:14rem">
          <baps-select inputId="ifta-ex-centre" [options]="centres" [(ngModel)]="centre" />
          <label for="ifta-ex-centre">Centre</label>
        </baps-iftalabel>
      </div>`,
  }),
};

/** PrimeNG "Basic": the label sits inside the field, above the value. */
export const Basic: Story = {
  render: () => ({
    props: { value: '' },
    template: `
      <baps-iftalabel style="display:block;max-width:18rem">
        <input bapsInputText id="ifta-username" [(ngModel)]="value" autocomplete="off" />
        <label for="ifta-username">Username</label>
      </baps-iftalabel>`,
  }),
};

/** PrimeNG "Invalid": an invalid field colours its label too. */
export const Invalid: Story = {
  render: () => ({
    props: { value: '' },
    template: `
      <baps-iftalabel style="display:block;max-width:18rem">
        <input bapsInputText id="ifta-invalid" [(ngModel)]="value" [invalid]="!value" autocomplete="off" />
        <label for="ifta-invalid">Username</label>
      </baps-iftalabel>`,
  }),
};

/** Any kit field works inside: here a select. */
export const WithSelect: Story = {
  render: () => ({
    props: { value: null, cities: ['Robbinsville', 'Edison', 'Atlanta'] },
    template: `
      <baps-iftalabel style="display:block;max-width:18rem">
        <baps-select inputId="ifta-city" ariaLabelledBy="ifta-city-label" [options]="cities" [(ngModel)]="value" />
        <label id="ifta-city-label" for="ifta-city">City</label>
      </baps-iftalabel>`,
  }),
};
