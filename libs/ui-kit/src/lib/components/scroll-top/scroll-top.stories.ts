import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsScrollTop } from './scroll-top.component';

const meta: Meta<BapsScrollTop> = {
  title: 'Components/Molecules/ScrollTop',
  id: 'components-scrolltop',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsScrollTop,
  decorators: [moduleMetadata({ imports: [BapsScrollTop] })],
};
export default meta;
type Story = StoryObj<BapsScrollTop>;

const PARA =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

/** Drive the inputs from the Controls panel; scroll the box to show the button. */
export const Playground: Story = {
  argTypes: {
    target: { control: 'inline-radio', options: ['window', 'parent'] },
    behavior: { control: 'inline-radio', options: ['smooth', 'auto'] },
  },
  args: {
    target: 'parent',
    threshold: 100,
    icon: 'pi pi-arrow-up',
    behavior: 'smooth',
    buttonAriaLabel: 'Scroll to top',
  },
  render: (args) => ({
    props: { ...args, paras: Array(6).fill(PARA) },
    template: `<div tabindex="0" role="region" aria-label="Article" style="position:relative;height:250px;overflow:auto;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);padding:var(--space-4)">
        @for (p of paras; track $index) { <p>{{ p }}</p> }
        <baps-scroll-top [target]="target" [threshold]="threshold" [icon]="icon" [behavior]="behavior" [buttonAriaLabel]="buttonAriaLabel" />
      </div>`,
  }),
};

/** PrimeNG "Basic": scroll the page down; the button shows bottom-right. */
export const Basic: Story = {
  render: () => ({
    props: { paras: Array(12).fill(PARA) },
    template: `<p style="margin-top:0">Scroll down the page to display the button.</p>
      @for (p of paras; track $index) { <p>{{ p }}</p> }
      <baps-scroll-top />`,
  }),
};

/** PrimeNG "Element": the button watches its scrolling parent instead. */
export const Element: Story = {
  render: () => ({
    props: { paras: Array(6).fill(PARA) },
    template: `<div tabindex="0" role="region" aria-label="Article" style="position:relative;height:250px;overflow:auto;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);padding:var(--space-4)">
        @for (p of paras; track $index) { <p>{{ p }}</p> }
        <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" />
      </div>`,
  }),
};
