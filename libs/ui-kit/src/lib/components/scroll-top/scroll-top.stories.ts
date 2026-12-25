import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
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

const NOTICES = [
  'Sunday sabha starts at 4:00 PM this week. Parking opens at 3:15 PM.',
  'Volunteer badges for Diwali are ready. Collect yours from the welcome desk.',
  'The youth library is closed on 12 May for repairs.',
  'Annakut seva sign-ups close on 20 May. Teams of six are still needed for kitchen and serving.',
  'Bal sabha moves to the lower hall from June.',
  'Please bring a water bottle to shibir. Refill stations are by the main entrance.',
  'Lost and found items are kept at the office for two weeks.',
  'The next blood drive is on 8 June, 9:00 AM to 1:00 PM.',
];

/**
 * A centre's announcement feed inside a card: after scrolling a few notices
 * down, the button appears and takes the reader back to the newest one.
 */
export const Example: Story = {
  render: () => ({
    props: { notices: NOTICES },
    template: `<div tabindex="0" role="region" aria-label="Centre announcements" style="position:relative;height:250px;overflow:auto;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);padding:var(--space-4)">
        @for (n of notices; track n) { <p>{{ n }}</p> }
        <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" buttonAriaLabel="Back to latest announcements" />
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

/* ── Interactions ────────────────────────────────────────────────────────── */

export const ScrollBackInteraction: Story = {
  name: 'Interaction — scroll back to top',
  render: () => ({
    props: { paras: Array(6).fill(PARA) },
    template: `<div tabindex="0" role="region" aria-label="Article" style="position:relative;height:250px;overflow:auto;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);padding:var(--space-4)">
        @for (p of paras; track $index) { <p>{{ p }}</p> }
        <baps-scroll-top target="parent" [threshold]="100" behavior="auto" buttonAriaLabel="Scroll to top" />
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole('region', { name: 'Article' });
    // Below the threshold the button is not rendered at all.
    await expect(canvas.queryByRole('button', { name: 'Scroll to top' })).not.toBeInTheDocument();
    region.scrollTop = region.scrollHeight;
    region.dispatchEvent(new Event('scroll'));
    const button = await waitFor(() => canvas.getByRole('button', { name: 'Scroll to top' }), { timeout: 8000 });
    await userEvent.click(button);
    await waitFor(() => expect(region.scrollTop).toBe(0), { timeout: 8000 });
  },
};
