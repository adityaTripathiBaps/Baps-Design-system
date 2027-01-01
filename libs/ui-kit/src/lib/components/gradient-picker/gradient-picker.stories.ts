import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { signal } from '@angular/core';

import { BapsGradientPicker, bapsGradientCss, bapsGradientDefaultStops } from './gradient-picker.component';

/**
 * Gradient picker — a gradient editor (linear, radial, angular, diamond) on the colour picker pieces.
 * Swatches are BAPS token references picked for the toolbar brand; no
 * story pins a brand.
 */
const meta: Meta<BapsGradientPicker> = {
  title: 'Components/Molecules/Gradient Picker',
  id: 'components-gradient-picker',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsGradientPicker,
  decorators: [moduleMetadata({ imports: [BapsGradientPicker] })],
  argTypes: {
    multiStop: { control: 'boolean' },
    showType: { control: 'boolean' },
    type: { control: 'select', options: ['linear', 'radial', 'angular', 'diamond'] },
    showCss: { control: 'boolean' },
    disabled: { control: 'boolean' },
    angle: { control: { type: 'range', min: 0, max: 360, step: 1 } },
  },
  args: { multiStop: false, showType: false, type: 'linear', showCss: true, disabled: false, angle: 90 },
};

export default meta;

type Story = StoryObj<BapsGradientPicker>;

type DsBrand = 'mybky' | 'sampark';
const dsBrand = (globals: Record<string, unknown>): DsBrand => (globals['designSystem'] === 'sampark' ? 'sampark' : 'mybky');
const tok = (name: string) => `var(--color-${name})`;

/** Brand ramp plus two neutrals, per brand. */
const SWATCHES: Record<DsBrand, string[]> = {
  mybky: ['blue-100', 'blue-300', 'blue-500', 'blue-700', 'blue-900', 'success-400', 'warning-60', 'info-60', 'mono-0', 'mono-900'].map(
    (s) => tok(`mybky-${s}`),
  ),
  sampark: ['primary-10', 'primary-40', 'primary-60', 'primary-80', 'primary-100', 'success-60', 'warning-60', 'info-60', 'mono-0', 'mono-100'].map(
    (s) => tok(`sampark-${s}`),
  ),
};

export const Playground: Story = {
  render: (args, { globals }) => ({
    props: { ...args, swatches: SWATCHES[dsBrand(globals)] },
    template: `<baps-gradient-picker [multiStop]="multiStop" [showCss]="showCss" [disabled]="disabled" [angle]="angle" [swatches]="swatches" />`,
  }),
};

/** Use case: the background for a sabha event banner, previewed as it is edited. */
export const Example: Story = {
  render: (_args, { globals }) => {
    const ds = dsBrand(globals);
    return {
      props: { swatches: SWATCHES[ds], bannerCss: signal(bapsGradientCss(bapsGradientDefaultStops(ds), 135)) },
      template: `
      <div style="display:flex; flex-wrap:wrap; gap:var(--space-6); align-items:flex-start">
        <baps-gradient-picker ariaLabel="Banner background" [swatches]="swatches" [angle]="135" (cssChange)="bannerCss.set($event)" />
        <figure style="display:grid; gap:var(--space-2); margin:0">
          <div [style.background-image]="bannerCss()" style="width:20rem; height:10rem; border-radius:var(--radius-mybky-md)"></div>
          <figcaption>Yuva sabha banner, Sunday 5 pm, main mandir hall</figcaption>
        </figure>
      </div>
    `,
    };
  },
};

/** Two stops (default): drag a stop or use the arrow keys; pick its colour below. */
export const TwoStop: Story = {
  render: (_args, { globals }) => ({
    props: { swatches: SWATCHES[dsBrand(globals)] },
    template: `<baps-gradient-picker [swatches]="swatches" />`,
  }),
};

/** multiStop: Add stop, Remove stop (never below two), click the track to add, Delete removes the focused stop. */
export const MultiStop: Story = {
  render: (_args, { globals }) => ({
    props: { swatches: SWATCHES[dsBrand(globals)] },
    template: `<baps-gradient-picker [multiStop]="true" [swatches]="swatches" [angle]="45" />`,
  }),
};

/** showType: Linear, Radial, Angular and Diamond. The angle applies to linear and angular only. */
export const Types: Story = {
  render: (_args, { globals }) => ({
    props: { swatches: SWATCHES[dsBrand(globals)] },
    template: `<baps-gradient-picker [showType]="true" type="radial" [multiStop]="true" [swatches]="swatches" />`,
  }),
};

/** No swatches: the minimal picker (hue, opacity, hex) colours the selected stop. */
export const FreeColour: Story = {
  render: () => ({
    template: `<baps-gradient-picker [multiStop]="true" />`,
  }),
};

/** disabled: every control is inert; the CSS stays readable. */
export const Disabled: Story = {
  render: () => ({
    template: `<baps-gradient-picker [disabled]="true" />`,
  }),
};
