import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { expect, userEvent, within } from '@storybook/test';
import { BapsInputOtp } from './input-otp.component';

const meta: Meta<BapsInputOtp> = {
  title: 'Components/Molecules/Input OTP',
  id: 'components-inputotp',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/PKHWEQTVUKl6FAeQSIkXMW/?node-id=754-4740',
    },
  },
  decorators: [moduleMetadata({ imports: [BapsInputOtp, FormsModule] })],
  component: BapsInputOtp,
  args: {
    length: 6,
    integerOnly: true,
    disabled: false,
    readonly: false,
    invalid: false,
  },
  argTypes: {
    length: { control: 'inline-radio', options: [4, 6] },
    separator: { control: 'boolean' },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    size: { control: 'inline-radio', options: [undefined, 'sm', 'md', 'lg'] },
  },
  render: (args) => ({
    props: { ...args, code: '' },
    template: `
      <baps-input-otp
        [(ngModel)]="code"
        [length]="length"
        [separator]="separator"
        [integerOnly]="integerOnly"
        [disabled]="disabled"
        [readonly]="readonly"
        [invalid]="invalid"
        [brand]="brand"
        [size]="size"
      />
    `,
  }),
};

export default meta;
type Story = StoryObj<BapsInputOtp>;

export const Playground: Story = {};

/** Use case: confirming a member's mobile number with the 4-digit code sent by SMS. */
export const Example: Story = {
  render: () => ({
    props: { code: '' },
    template: `
      <div style="display:flex; flex-direction:column; gap:8px;">
        <label for="otp-example">Enter the code sent to +91 98765 43210</label>
        <baps-input-otp inputId="otp-example" [length]="4" [(ngModel)]="code" />
      </div>
    `,
  }),
};

/**
 * Untitled UI "Verification code input field" sizes: sm 64, md 80, lg 96px
 * cells with 48 / 48 / 60px digits. Unset keeps the 36px BAPS cell.
 */
export const Sizes: Story = {
  render: () => ({
    props: { sm: '', md: '', lg: '' },
    template: `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; flex-direction:column; gap:8px;">
          <label for="otp-sm">Small, for the seva check-in kiosk</label>
          <baps-input-otp inputId="otp-sm" size="sm" [length]="4" [(ngModel)]="sm" />
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <label for="otp-md">Medium</label>
          <baps-input-otp inputId="otp-md" size="md" [length]="4" [(ngModel)]="md" />
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <label for="otp-lg">Large</label>
          <baps-input-otp inputId="otp-lg" size="lg" [length]="4" [(ngModel)]="lg" />
        </div>
      </div>
    `,
  }),
};

/* Untitled UI "Verification code input field" examples, md cells. The brand
   follows the toolbar. */

/** Four digits (Untitled Digits=4), with the label and hint around the field. */
export const FourDigits: Story = {
  render: (args) => ({
    props: { brand: args.brand, code: '' },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-1-5);">
        <label for="otp-four">Check-in code</label>
        <baps-input-otp inputId="otp-four" size="md" [length]="4" [brand]="brand" [(ngModel)]="code" />
        <small class="input-hint">The 4-digit code on your sabha pass.</small>
      </div>
    `,
  }),
};

/** Disabled: every cell is inert and keeps the code it holds. */
export const Disabled: Story = {
  render: (args) => ({
    props: { brand: args.brand, code: '2468' },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-1-5);">
        <label for="otp-disabled">Check-in code</label>
        <baps-input-otp inputId="otp-disabled" size="md" [length]="4" [disabled]="true" [brand]="brand" [(ngModel)]="code" />
        <small class="input-hint">Check-in has closed for this sabha.</small>
      </div>
    `,
  }),
};

/** Invalid: error borders on every cell and a concrete error message under them. */
export const Invalid: Story = {
  render: (args) => ({
    props: { brand: args.brand, code: '1357' },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-1-5);">
        <label for="otp-invalid">Check-in code</label>
        <baps-input-otp inputId="otp-invalid" size="md" [length]="4" [invalid]="true" [brand]="brand" [(ngModel)]="code" />
        <small class="input-hint p-error">This code does not match your sabha pass.</small>
      </div>
    `,
  }),
};

/**
 * Every Figma state, 4 and 6 digits, with the label and hint composed around
 * the field the way a Sampark form does it. Hover and focus are live: point at
 * or tab into a box.
 */
export const SamparkStates: Story = {
  tags: ['!ds:mybky'],
  name: 'Sampark States',
  render: () => ({
    props: { empty4: '', empty6: '', full4: '1234', full6: '123456' },
    template: `
      <div class="baps-ds-sampark" style="display:grid; grid-template-columns:auto auto; gap:24px 32px; justify-content:start;">
        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-p4">Verification code</label>
          <baps-input-otp inputId="otp-p4" [length]="4" [(ngModel)]="empty4" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-p6">Verification code</label>
          <baps-input-otp inputId="otp-p6" [length]="6" [(ngModel)]="empty6" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>

        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-f4">Filled</label>
          <baps-input-otp inputId="otp-f4" [length]="4" [(ngModel)]="full4" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-f6">Filled</label>
          <baps-input-otp inputId="otp-f6" [length]="6" [(ngModel)]="full6" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>

        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-e4">Error <span class="p-error">*</span></label>
          <baps-input-otp inputId="otp-e4" [length]="4" [invalid]="true" [ngModel]="''" />
          <small class="input-hint p-error">Enter the code we sent you.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-e6">Error filled <span class="p-error">*</span></label>
          <baps-input-otp inputId="otp-e6" [length]="6" [invalid]="true" [ngModel]="'123456'" />
          <small class="input-hint p-error">That code did not match.</small>
        </div>

        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-d4">Disabled</label>
          <baps-input-otp inputId="otp-d4" [length]="4" [disabled]="true" [ngModel]="''" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label for="otp-d6">Disabled</label>
          <baps-input-otp inputId="otp-d6" [length]="6" [disabled]="true" [ngModel]="''" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
      </div>
    `,
  }),
};

/**
 * Typing fills one box at a time and moves on; a letter is refused because
 * the field is digits-only, and the separator does not stop the caret.
 * Backspace walks back across it.
 */
export const TypeInteraction: Story = {
  tags: ['!ds:mybky'],
  render: () => ({
    props: { code: '' },
    template: `
      <div class="baps-ds-sampark">
        <baps-input-otp [length]="6" [(ngModel)]="code" />
        <p data-testid="value">{{ code }}</p>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = canvasElement.querySelectorAll<HTMLInputElement>('input.p-inputotp-input');
    await expect(boxes.length).toBe(6);
    await userEvent.click(boxes[0]);
    await userEvent.keyboard('1a23456');
    await expect(await canvas.findByText('123456')).toBeInTheDocument();
    await expect(document.activeElement).toBe(boxes[5]);
    // Each Backspace clears the box and steps back one, across the separator.
    await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
    await expect(await canvas.findByText('12')).toBeInTheDocument();
    await expect(document.activeElement).toBe(boxes[1]);
  },
};
