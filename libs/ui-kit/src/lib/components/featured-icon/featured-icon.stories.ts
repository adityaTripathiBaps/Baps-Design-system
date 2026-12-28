import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsFeaturedIcon } from './featured-icon.component';

/**
 * Featured icon — anatomy and variants after Untitled UI "Featured icons"
 * (light, dark, outline, modern; sm–xl). Colours are BAPS tokens and follow
 * the brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsFeaturedIcon> = {
  title: 'Components/Atoms/Featured Icon',
  id: 'components-featured-icon',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsFeaturedIcon,
  decorators: [moduleMetadata({ imports: [BapsFeaturedIcon] })],
  argTypes: {
    icon: { control: 'text' },
    severity: {
      control: 'select',
      options: ['primary', 'grey', 'info', 'success', 'warning', 'error'],
    },
    theme: {
      control: 'radio',
      options: ['light', 'gradient', 'dark', 'dark-square', 'outline', 'modern', 'modern-neue'],
    },
    size: { control: 'radio', options: ['sm', 'md', 'lg', 'xl'] },
    ariaLabel: { control: 'text' },
  },
  args: {
    icon: 'check-circle',
    severity: 'success',
    theme: 'light',
    size: 'lg',
  },
};

export default meta;

type Story = StoryObj<BapsFeaturedIcon>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <baps-featured-icon [icon]="icon" [severity]="severity" [theme]="theme" [size]="size" [ariaLabel]="ariaLabel" />
    `,
  }),
};

/**
 * The confirmation a volunteer sees after signing up for a shift. The icon is
 * decorative: the heading beside it carries the meaning, so no ariaLabel.
 */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:flex-start; gap:1rem; max-width:24rem">
        <baps-featured-icon icon="check-circle" severity="success" theme="light" size="lg" />
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>Registration confirmed</strong>
          <span>Nilesh, you are on the parking team for Diwali, 8 November at 4:00 PM.</span>
        </div>
      </div>
    `,
  }),
};

/** The seven shape treatments, one colour. gradient, dark-square and modern-neue are Untitled's gradient, dark and modern-neue. */
export const Themes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:2rem">
        <baps-featured-icon icon="notification" theme="light" size="lg" />
        <baps-featured-icon icon="notification" theme="dark" size="lg" />
        <baps-featured-icon icon="notification" theme="outline" size="lg" />
        <baps-featured-icon icon="notification" theme="modern" size="lg" />
        <baps-featured-icon icon="notification" theme="gradient" size="lg" />
        <baps-featured-icon icon="notification" theme="dark-square" size="lg" />
        <baps-featured-icon icon="notification" theme="modern-neue" size="lg" />
      </div>
    `,
  }),
};

/** Every severity in the light and dark themes. `primary` follows the brand. */
export const Severities: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(6, max-content); gap:1rem 1.5rem">
        <baps-featured-icon icon="notification" severity="primary" />
        <baps-featured-icon icon="inbox" severity="grey" />
        <baps-featured-icon icon="info-circle" severity="info" />
        <baps-featured-icon icon="check-circle" severity="success" />
        <baps-featured-icon icon="alert-triangle" severity="warning" />
        <baps-featured-icon icon="alert-circle" severity="error" />
        <baps-featured-icon icon="notification" severity="primary" theme="dark" />
        <baps-featured-icon icon="inbox" severity="grey" theme="dark" />
        <baps-featured-icon icon="info-circle" severity="info" theme="dark" />
        <baps-featured-icon icon="check-circle" severity="success" theme="dark" />
        <baps-featured-icon icon="alert-triangle" severity="warning" theme="dark" />
        <baps-featured-icon icon="alert-circle" severity="error" theme="dark" />
      </div>
    `,
  }),
};

/** sm 32 · md 40 · lg 48 · xl 56; the glyph is half the box. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:1.5rem">
        <baps-featured-icon icon="check-circle" severity="success" size="sm" />
        <baps-featured-icon icon="check-circle" severity="success" size="md" />
        <baps-featured-icon icon="check-circle" severity="success" size="lg" />
        <baps-featured-icon icon="check-circle" severity="success" size="xl" />
      </div>
    `,
  }),
};

/** Any SVG can be projected instead of a named icon. */
export const CustomGlyph: Story = {
  render: () => ({
    template: `
      <baps-featured-icon severity="info" size="lg" ariaLabel="Verified">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </baps-featured-icon>
    `,
  }),
};

/** Untitled's grid: every theme in brand, gray, success, warning and error (rows), at lg. */
export const ThemeMatrix: Story = {
  render: () => ({
    props: { themes: ['light','gradient','dark','dark-square','outline','modern','modern-neue'] },
    template: `
      <div style="display:grid; grid-template-columns:repeat(7, max-content); gap:1.5rem 2rem; align-items:center">
        @for (theme of themes; track theme) { <baps-featured-icon icon="notification" severity="primary" [theme]="theme" size="lg" /> }
        @for (theme of themes; track theme) { <baps-featured-icon icon="inbox" severity="grey" [theme]="theme" size="lg" /> }
        @for (theme of themes; track theme) { <baps-featured-icon icon="check-circle" severity="success" [theme]="theme" size="lg" /> }
        @for (theme of themes; track theme) { <baps-featured-icon icon="alert-triangle" severity="warning" [theme]="theme" size="lg" /> }
        @for (theme of themes; track theme) { <baps-featured-icon icon="alert-circle" severity="error" [theme]="theme" size="lg" /> }
      </div>
    `,
  }),
};
