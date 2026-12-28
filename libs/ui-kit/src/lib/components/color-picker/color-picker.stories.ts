import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { BapsColorPicker } from './color-picker.component';
import { BapsColorSwatches } from './color-swatches.component';
import { BapsColorSlider } from './color-slider.component';
import { BapsColorPickerPanel } from './color-picker-panel.component';

const meta: Meta<BapsColorPicker> = {
  title: 'Components/Molecules/ColorPicker',
  id: 'components-colorpicker',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsColorPicker,
  decorators: [moduleMetadata({ imports: [BapsColorPicker, FormsModule, ReactiveFormsModule, JsonPipe] })],
};
export default meta;
type Story = StoryObj<BapsColorPicker>;

const row = 'display:flex;gap:var(--space-4);align-items:center;flex-wrap:wrap';

/** Args-driven: the main inputs are live in the Controls panel. */
export const Playground: Story = {
  args: { inputId: 'cp-playground', inline: false, format: 'hex', disabled: false },
  argTypes: { format: { control: 'inline-radio', options: ['hex', 'rgb', 'hsb'] } },
  render: (args) => ({
    props: { ...args, color: '#6466f1' },
    template: `<div style="${row}">
      <label [for]="inputId">Colour</label>
      <baps-color-picker [inputId]="inputId" [inline]="inline" [format]="format" [disabled]="disabled" [(ngModel)]="color" />
      <code>{{ color | json }}</code>
    </div>`,
  }),
};

/**
 * Setting the calendar colour for one event category, so every Yuva Sabha
 * event shows in that colour on the shared calendar.
 */
export const Example: Story = {
  render: () => ({
    props: { color: '#6466f1' },
    template: `<div style="display:grid;gap:var(--space-1);justify-items:start">
      <div style="${row}">
        <label for="cp-example">Calendar colour</label>
        <baps-color-picker inputId="cp-example" [(ngModel)]="color" />
      </div>
      <span>Used for every Yuva Sabha event on the calendar.</span>
    </div>`,
  }),
};

/** PrimeNG "Basic": a swatch that opens the picker in a popup. */
export const Basic: Story = {
  render: () => ({
    props: { color: '#6466f1' },
    template: `<div style="${row}">
      <label for="cp-basic">Colour</label>
      <baps-color-picker inputId="cp-basic" [(ngModel)]="color" />
      <code>{{ color }}</code>
    </div>`,
  }),
};

/** PrimeNG "Inline": the picker sits in the page. */
export const Inline: Story = {
  render: () => ({
    props: { color: '#6466f1' },
    template: `<div style="${row}">
      <baps-color-picker [inline]="true" [(ngModel)]="color" />
      <code>{{ color }}</code>
    </div>`,
  }),
};

/** PrimeNG "Format": the value as hex, rgb or hsb. */
export const Format: Story = {
  render: () => ({
    props: { hex: '#6466f1', rgb: { r: 100, g: 102, b: 241 }, hsb: { h: 239, s: 59, b: 95 } },
    template: `<div style="${row};gap:var(--space-6)">
      <div style="display:grid;gap:var(--space-2);justify-items:start">
        <span>HEX</span><baps-color-picker format="hex" [(ngModel)]="hex" /><code>{{ hex }}</code>
      </div>
      <div style="display:grid;gap:var(--space-2);justify-items:start">
        <span>RGB</span><baps-color-picker format="rgb" [(ngModel)]="rgb" /><code>{{ rgb | json }}</code>
      </div>
      <div style="display:grid;gap:var(--space-2);justify-items:start">
        <span>HSB</span><baps-color-picker format="hsb" [(ngModel)]="hsb" /><code>{{ hsb | json }}</code>
      </div>
    </div>`,
  }),
};

/** PrimeNG "Disabled". */
export const Disabled: Story = {
  render: () => ({
    props: { color: '#6466f1' },
    template: `<baps-color-picker [(ngModel)]="color" [disabled]="true" />`,
  }),
};

/** PrimeNG "Forms": a required colour in a reactive form. */
export const ReactiveForm: Story = {
  render: () => ({
    props: { control: new FormControl<string | null>(null, Validators.required) },
    template: `<div style="${row}">
      <baps-color-picker [formControl]="control" defaultColor="ff0000" />
      <code>value: {{ control.value ?? 'null' }} · valid: {{ control.valid }} · touched: {{ control.touched }}</code>
    </div>`,
  }),
};

/* ══════════════════════════════════════════════════════════════════════
   Untitled UI "Color pickers": pure-code swatches, sliders and panels.
   "Color picker" itself is the PrimeNG picker above (Basic / Inline).
   Every colour is a BAPS token reference, picked for the toolbar brand.
   ══════════════════════════════════════════════════════════════════════ */

type DsBrand = 'mybky' | 'sampark';
const dsBrand = (globals: Record<string, unknown>): DsBrand =>
  globals['designSystem'] === 'sampark' ? 'sampark' : 'mybky';
const tok = (name: string) => `var(--color-${name})`;
const ramp = (prefix: string, steps: (number | string)[]) => steps.map((s) => tok(`${prefix}-${s}`));

/** The brand ramp: MyBKY blue, Sampark primary. */
const BRAND_SWATCHES: Record<DsBrand, string[]> = {
  mybky: ramp('mybky-blue', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
  sampark: ramp('sampark-primary', [0, 10, 20, 40, 60, 80, 100]),
};
/** The neutral ramp. */
const GRAY_SWATCHES: Record<DsBrand, string[]> = {
  mybky: ramp('mybky-mono', [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
  sampark: ramp('sampark-mono', [0, 5, 10, 20, 40, 60, 80, 100]),
};
/** Brand plus status colours, for the swatch picker grid. */
const GRID_SWATCHES: Record<DsBrand, string[]> = {
  mybky: [
    ...ramp('mybky-blue', [100, 300, 500, 600, 800, 900]),
    ...ramp('mybky-success', [400, 600]),
    ...ramp('mybky-warning', [60, 80]),
    ...ramp('mybky-error', [80, 100]),
    ...ramp('mybky-info', [60, 80]),
    ...ramp('mybky-mono', [500, 900]),
  ],
  sampark: [
    ...ramp('sampark-primary', [20, 40, 60, 80, 100]),
    ...ramp('sampark-success', [40, 60, 80]),
    ...ramp('sampark-warning', [40, 60, 80]),
    ...ramp('sampark-error', [40, 60, 80]),
    ...ramp('sampark-info', [60, 80]),
  ],
};
const panelModules = moduleMetadata({ imports: [BapsColorSwatches, BapsColorSlider, BapsColorPickerPanel] });

/** Untitled "Color swatch picker": a grid of tokens, a preview and the hex field. */
export const SwatchPicker: Story = {
  decorators: [panelModules],
  render: (args, { globals }) => {
    const ds = dsBrand(globals);
    return {
      props: { brand: args.brand, swatches: GRID_SWATCHES[ds], color: GRID_SWATCHES[ds][3] },
      template: `<baps-color-picker-panel mode="swatch" ariaLabel="Category colour" [brand]="brand" [swatches]="swatches" [(ngModel)]="color" />`,
    };
  },
};

const savedStory = (size: 'sm' | 'md'): Story => ({
  decorators: [panelModules],
  render: (args, { globals }) => {
    const ds = dsBrand(globals);
    const reserve = GRID_SWATCHES[ds];
    return {
      props: {
        brand: args.brand,
        size,
        saved: reserve.slice(0, 5),
        color: reserve[0],
        addNext(this: { saved: string[] }) {
          const next = reserve.find((c) => !this.saved.includes(c));
          if (next) this.saved = [...this.saved, next];
        },
      },
      template: `<div style="display:grid; gap:var(--space-2); justify-items:start">
        <span id="saved-${size}">Saved colours</span>
        <baps-color-swatches [size]="size" [brand]="brand" [colors]="saved" [addable]="true" addLabel="Save current colour"
          ariaLabel="Saved colours" [(ngModel)]="color" (add)="addNext()" />
      </div>`,
    };
  },
});

/** Untitled "Saved swatches small": 24px swatches with Add. */
export const SavedSwatchesSmall: Story = savedStory('sm');
/** Untitled "Saved swatches medium": 32px swatches with Add. */
export const SavedSwatchesMedium: Story = savedStory('md');

/** Untitled "Brand swatches": the brand ramp, MyBKY blue or Sampark primary. */
export const BrandSwatches: Story = {
  decorators: [panelModules],
  render: (args, { globals }) => {
    const ds = dsBrand(globals);
    return {
      props: { brand: args.brand, colors: BRAND_SWATCHES[ds], color: BRAND_SWATCHES[ds][4] },
      template: `<baps-color-swatches [brand]="brand" [colors]="colors" ariaLabel="Brand colours" [(ngModel)]="color" />`,
    };
  },
};

/** Untitled "Gray swatches": the neutral ramp. */
export const GraySwatches: Story = {
  decorators: [panelModules],
  render: (args, { globals }) => {
    const ds = dsBrand(globals);
    return {
      props: { brand: args.brand, colors: GRAY_SWATCHES[ds], color: GRAY_SWATCHES[ds][2] },
      template: `<baps-color-swatches [brand]="brand" [colors]="colors" ariaLabel="Gray colours" [(ngModel)]="color" />`,
    };
  },
};

/**
 * Untitled "Minimal picker": eye dropper (Chromium's EyeDropper API only),
 * hue and transparency sliders, a format select, the value and the opacity.
 */
export const MinimalPicker: Story = {
  decorators: [panelModules],
  render: (args, { globals }) => ({
    props: { brand: args.brand, color: BRAND_SWATCHES[dsBrand(globals)][5], alpha: 100 },
    template: `<div style="display:grid; gap:var(--space-2); justify-items:start">
      <baps-color-picker-panel mode="minimal" ariaLabel="Banner colour" [brand]="brand" [(ngModel)]="color" [(alpha)]="alpha" />
      <code>{{ color }} · {{ alpha }}%</code>
    </div>`,
  }),
};

/** Untitled "Hue slider": 0 to 360 degrees on a native range input. */
export const HueSlider: Story = {
  decorators: [panelModules],
  render: (args) => ({
    props: { brand: args.brand, hue: 220 },
    template: `<div style="display:grid; gap:var(--space-2); width:16rem">
      <baps-color-slider channel="hue" [brand]="brand" [(ngModel)]="hue" />
      <code>{{ hue }}°</code>
    </div>`,
  }),
};

/** Untitled "Transparency slider": transparent to the colour over a checkerboard. */
export const TransparencySlider: Story = {
  decorators: [panelModules],
  render: (args, { globals }) => ({
    props: { brand: args.brand, alpha: 60, color: BRAND_SWATCHES[dsBrand(globals)][5] },
    template: `<div style="display:grid; gap:var(--space-2); width:16rem">
      <baps-color-slider channel="alpha" [color]="color" [brand]="brand" [(ngModel)]="alpha" />
      <code>{{ alpha }}%</code>
    </div>`,
  }),
};
