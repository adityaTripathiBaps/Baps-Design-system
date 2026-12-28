import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsSocialButton } from './social-button.component';

/**
 * Social button — Untitled UI "Social button" (1256:130788), matched exactly.
 * The provider's colours do not follow the brand toolbar, by design.
 */
const meta: Meta<BapsSocialButton> = {
  title: 'Components/Atoms/Social Button',
  id: 'components-social-button',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsSocialButton,
  decorators: [moduleMetadata({ imports: [BapsSocialButton] })],
  argTypes: {
    social: {
      control: 'select',
      options: ['google', 'facebook', 'apple', 'twitter', 'figma', 'dribbble'],
    },
    theme: { control: 'radio', options: ['brand', 'color-brand', 'color', 'gray'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    href: { control: 'text' },
    iconOnly: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { social: 'google', theme: 'brand', size: 'lg', iconOnly: false, disabled: false },
};

export default meta;

type Story = StoryObj<BapsSocialButton>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-social-button [social]="social" [theme]="theme" [iconOnly]="iconOnly" [label]="label" [disabled]="disabled" [size]="size" [href]="href" />`,
  }),
};

/** The sign-in card of a volunteer portal: full-width buttons, stacked. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:grid; gap:0.75rem; max-width:22.5rem">
        <baps-social-button social="google" />
        <baps-social-button social="facebook" />
        <baps-social-button social="apple" />
      </div>
    `,
  }),
};

const ALL = ['google', 'facebook', 'apple', 'twitter', 'figma', 'dribbble'];

/** brand: the provider's fill (Google stays white). */
export const Brand: Story = {
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:grid; grid-template-columns:max-content max-content; gap:1rem 1.5rem; align-items:center">
        @for (s of all; track s) {
          <baps-social-button [social]="s" theme="brand" />
          <baps-social-button [social]="s" theme="brand" [iconOnly]="true" />
        }
      </div>
    `,
  }),
};

/** color-brand: white with the provider's colour logo. */
export const ColorBrand: Story = {
  name: 'Color with brand',
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:grid; grid-template-columns:max-content max-content; gap:1rem 1.5rem; align-items:center">
        @for (s of all; track s) {
          <baps-social-button [social]="s" theme="color-brand" />
          <baps-social-button [social]="s" theme="color-brand" [iconOnly]="true" />
        }
      </div>
    `,
  }),
};

/** color: white with a grey logo, for a quieter page. */
export const Color: Story = {
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:grid; grid-template-columns:max-content max-content; gap:1rem 1.5rem; align-items:center">
        @for (s of all; track s) {
          <baps-social-button [social]="s" theme="color" />
          <baps-social-button [social]="s" theme="color" [iconOnly]="true" />
        }
      </div>
    `,
  }),
};

/** A row of icon-only buttons under a sign-in form. */
export const IconOnly: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:0.75rem">
        <baps-social-button social="google" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="facebook" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="apple" theme="color-brand" [iconOnly]="true" />
      </div>
    `,
  }),
};

/** gray: Untitled's name for `color` — white, grey logo. Same rendering, so Untitled code ports as written. */
export const Gray: Story = {
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:grid; grid-template-columns:max-content max-content; gap:1rem 1.5rem; align-items:center">
        @for (s of all; track s) {
          <baps-social-button [social]="s" theme="gray" />
          <baps-social-button [social]="s" theme="gray" [iconOnly]="true" />
        }
      </div>
    `,
  }),
};

/** size="lg" (default, 44px) and size="md" (Untitled md, 40px), with and without a label. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:max-content max-content; gap:1rem 1.5rem; align-items:center">
        <baps-social-button social="google" theme="color-brand" size="lg" />
        <baps-social-button social="google" theme="color-brand" size="lg" [iconOnly]="true" />
        <baps-social-button social="google" theme="color-brand" size="md" />
        <baps-social-button social="google" theme="color-brand" size="md" [iconOnly]="true" />
      </div>
    `,
  }),
};

/** href renders an <a>: for a sign-in route the server handles. A disabled link drops its href. */
export const Link: Story = {
  render: () => ({
    template: `
      <div style="display:grid; gap:0.75rem; max-width:22.5rem">
        <baps-social-button social="google" theme="color-brand" href="#auth-google" />
        <baps-social-button social="apple" theme="color-brand" href="#auth-apple" [disabled]="true" />
      </div>
    `,
  }),
};

/** Untitled "brand" group: full-width buttons, stacked, in the providers' fills. */
export const BrandGroup: Story = {
  name: 'Brand group',
  render: () => ({
    template: `
      <div style="display:grid; gap:0.75rem; max-width:22.5rem">
        <baps-social-button social="google" theme="brand" />
        <baps-social-button social="facebook" theme="brand" />
        <baps-social-button social="apple" theme="brand" />
        <baps-social-button social="twitter" theme="brand" />
      </div>
    `,
  }),
};

/** Untitled "icon brand" group: a row of icon-only buttons in the providers' fills. */
export const IconBrandGroup: Story = {
  name: 'Icon brand group',
  render: () => ({
    template: `
      <div style="display:flex; gap:0.75rem">
        <baps-social-button social="google" theme="brand" [iconOnly]="true" />
        <baps-social-button social="facebook" theme="brand" [iconOnly]="true" />
        <baps-social-button social="apple" theme="brand" [iconOnly]="true" />
        <baps-social-button social="twitter" theme="brand" [iconOnly]="true" />
        <baps-social-button social="figma" theme="brand" [iconOnly]="true" />
        <baps-social-button social="dribbble" theme="brand" [iconOnly]="true" />
      </div>
    `,
  }),
};

/** Untitled "color" group (`theme="color-brand"`): white buttons with colour logos, stacked. */
export const ColorGroup: Story = {
  name: 'Color group',
  render: () => ({
    template: `
      <div style="display:grid; gap:0.75rem; max-width:22.5rem">
        <baps-social-button social="google" theme="color-brand" />
        <baps-social-button social="facebook" theme="color-brand" />
        <baps-social-button social="apple" theme="color-brand" />
        <baps-social-button social="twitter" theme="color-brand" />
      </div>
    `,
  }),
};

/** Untitled "icon color" group: a row of white icon-only buttons with colour logos. */
export const IconColorGroup: Story = {
  name: 'Icon color group',
  render: () => ({
    template: `
      <div style="display:flex; gap:0.75rem">
        <baps-social-button social="google" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="facebook" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="apple" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="twitter" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="figma" theme="color-brand" [iconOnly]="true" />
        <baps-social-button social="dribbble" theme="color-brand" [iconOnly]="true" />
      </div>
    `,
  }),
};

/** Untitled "gray" group (`theme="gray"`): white buttons with grey logos, stacked. */
export const GrayGroup: Story = {
  name: 'Gray group',
  render: () => ({
    template: `
      <div style="display:grid; gap:0.75rem; max-width:22.5rem">
        <baps-social-button social="google" theme="gray" />
        <baps-social-button social="facebook" theme="gray" />
        <baps-social-button social="apple" theme="gray" />
        <baps-social-button social="twitter" theme="gray" />
      </div>
    `,
  }),
};
