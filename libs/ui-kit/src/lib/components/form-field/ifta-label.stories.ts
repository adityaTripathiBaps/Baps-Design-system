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
        <baps-select inputId="ifta-city" [options]="cities" [(ngModel)]="value" />
        <label for="ifta-city">City</label>
      </baps-iftalabel>`,
  }),
};
