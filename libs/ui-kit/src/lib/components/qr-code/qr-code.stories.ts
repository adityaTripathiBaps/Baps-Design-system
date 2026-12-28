import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsQrCode } from './qr-code.component';

/**
 * QR code — Untitled UI "QR code": md, lg, gradient scan and custom options.
 * Drawn by the kit's own encoder; the frame follows the brand toolbar.
 */
const meta: Meta<BapsQrCode> = {
  title: 'Components/Atoms/QR Code',
  id: 'components-qr-code',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsQrCode,
  decorators: [moduleMetadata({ imports: [BapsQrCode] })],
  argTypes: {
    value: { control: 'text' },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    color: { control: 'inline-radio', options: ['default', 'primary'] },
    scan: { control: 'boolean' },
    ariaLabel: { control: 'text' },
  },
  args: {
    value: 'https://www.baps.org',
    size: 'md',
    color: 'default',
    scan: false,
    ariaLabel: 'QR code for baps.org',
  },
};

export default meta;

type Story = StoryObj<BapsQrCode>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-qr-code [value]="value" [size]="size" [color]="color" [scan]="scan" [ariaLabel]="ariaLabel" />`,
  }),
};

/** A sabha check-in pass: scan at the mandir entrance. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:1.5rem; max-width:28rem">
        <baps-qr-code value="https://www.baps.org/checkin/ravi-sabha" size="lg" ariaLabel="Check-in code for Ravi sabha" />
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>Ravi sabha, 4 January 2027</strong>
          <span>Show this code at the entrance from 5:30 PM.</span>
        </div>
      </div>
    `,
  }),
};

/** size="md" (default): a 96px code in an 8px frame. */
export const Default: Story = {
  render: () => ({
    template: `<baps-qr-code value="https://www.baps.org" ariaLabel="QR code for baps.org" />`,
  }),
};

/** size="lg": a 128px code in a 12px frame. */
export const Large: Story = {
  render: () => ({
    template: `<baps-qr-code value="https://www.baps.org" size="lg" ariaLabel="QR code for baps.org" />`,
  }),
};

/** [scan]="true": a calm, static brand band over the bottom half, as if a scanner is reading it. */
export const GradientScan: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:flex-end; gap:2rem">
        <baps-qr-code value="https://www.baps.org" [scan]="true" ariaLabel="QR code for baps.org" />
        <baps-qr-code value="https://www.baps.org" size="lg" [scan]="true" ariaLabel="QR code for baps.org" />
      </div>
    `,
  }),
};

/** color="primary" tints the modules; projected content becomes a centre logo. */
export const CustomOptions: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:flex-end; gap:2rem">
        <baps-qr-code value="https://www.baps.org/seva" size="lg" color="primary" ariaLabel="QR code for seva sign-up" />
        <baps-qr-code value="https://www.baps.org/seva" size="lg" color="primary" ariaLabel="QR code for seva sign-up">
          <img src="favicon.svg" alt="" />
        </baps-qr-code>
      </div>
    `,
  }),
};
