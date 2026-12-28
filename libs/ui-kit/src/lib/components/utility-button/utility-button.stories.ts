import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsCloseButton } from './close-button.component';
import { BapsUtilityButton } from './utility-button.component';

/**
 * Utility buttons — Untitled UI "Utility buttons": secondary and tertiary,
 * xs and sm, disabled, link, and the Close X in light and dark at xs-lg.
 * Colours follow the brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsUtilityButton> = {
  title: 'Components/Atoms/Utility Button',
  id: 'components-utility-button',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsUtilityButton,
  decorators: [moduleMetadata({ imports: [BapsUtilityButton, BapsCloseButton] })],
  argTypes: {
    icon: { control: 'text' },
    tooltip: { control: 'text' },
    color: { control: 'inline-radio', options: ['secondary', 'tertiary'] },
    size: { control: 'inline-radio', options: ['xs', 'sm'] },
    disabled: { control: 'boolean' },
    tooltipPosition: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
  },
  args: {
    icon: 'copy',
    tooltip: 'Copy receipt number',
    color: 'secondary',
    size: 'sm',
    disabled: false,
    tooltipPosition: 'top',
  },
};

export default meta;

type Story = StoryObj<BapsUtilityButton>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-utility-button [icon]="icon" [tooltip]="tooltip" [color]="color" [size]="size" [disabled]="disabled" [tooltipPosition]="tooltipPosition" />`,
  }),
};

/** The row actions on a donation receipt: copy, download, share. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; max-width:28rem">
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>Receipt BAPS-2026-04417</strong>
          <span>₹ 5,100 to Annadan Seva, 12 April 2026</span>
        </div>
        <div style="display:flex; gap:0.25rem">
          <baps-utility-button icon="copy" tooltip="Copy receipt number" color="tertiary" />
          <baps-utility-button icon="download" tooltip="Download receipt" color="tertiary" />
          <baps-utility-button icon="share" tooltip="Share receipt" color="tertiary" />
        </div>
      </div>
    `,
  }),
};

/** The default: secondary, sm, a tooltip that is also the accessible name. */
export const Default: Story = {
  render: () => ({
    template: `<baps-utility-button icon="copy" tooltip="Copy receipt number" />`,
  }),
};

/** color="secondary": a white tile with a hairline and a small shadow. */
export const Secondary: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:0.5rem">
        <baps-utility-button icon="copy" tooltip="Copy" />
        <baps-utility-button icon="edit" tooltip="Edit" />
        <baps-utility-button icon="download" tooltip="Download" />
        <baps-utility-button icon="trash" tooltip="Delete" />
      </div>
    `,
  }),
};

/** color="tertiary": the icon alone; the tile appears on hover. */
export const Tertiary: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:0.5rem">
        <baps-utility-button icon="copy" tooltip="Copy" color="tertiary" />
        <baps-utility-button icon="edit" tooltip="Edit" color="tertiary" />
        <baps-utility-button icon="download" tooltip="Download" color="tertiary" />
        <baps-utility-button icon="trash" tooltip="Delete" color="tertiary" />
      </div>
    `,
  }),
};

/** size="xs" (16px icon, 28px box) and size="sm" (20px icon, 32px box), in both colours. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:0.5rem">
        <baps-utility-button icon="edit" tooltip="Edit seva" size="xs" />
        <baps-utility-button icon="edit" tooltip="Edit seva" size="sm" />
        <baps-utility-button icon="edit" tooltip="Edit seva" size="xs" color="tertiary" />
        <baps-utility-button icon="edit" tooltip="Edit seva" size="sm" color="tertiary" />
      </div>
    `,
  }),
};

/** [disabled]="true": half opacity, no hover, no tooltip, not focusable. */
export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:0.5rem">
        <baps-utility-button icon="download" tooltip="Download receipt" [disabled]="true" />
        <baps-utility-button icon="download" tooltip="Download receipt" color="tertiary" [disabled]="true" />
      </div>
    `,
  }),
};

/** href renders a link instead of a button, for a download or a page. */
export const AsLink: Story = {
  render: () => ({
    template: `<baps-utility-button icon="download" tooltip="Download sabha notes" href="#" />`,
  }),
};

/** baps-close-button theme="light" (default): a muted X, tinted tile on hover. */
export const CloseLight: Story = {
  render: () => ({
    template: `<baps-close-button />`,
  }),
};

/** theme="dark": white at 70% for dark surfaces and imagery. */
export const CloseDark: Story = {
  render: () => ({
    template: `
      <div style="display:inline-flex; padding:var(--space-4); background:var(--color-accent-slate-800)">
        <baps-close-button theme="dark" label="Close video" />
      </div>
    `,
  }),
};

/** The four close sizes: xs 28, sm 36, md 40, lg 44. */
export const CloseSizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:0.5rem">
        <baps-close-button size="xs" />
        <baps-close-button size="sm" />
        <baps-close-button size="md" />
        <baps-close-button size="lg" />
      </div>
    `,
  }),
};
