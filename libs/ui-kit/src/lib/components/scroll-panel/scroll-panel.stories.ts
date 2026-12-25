import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsScrollPanel } from './scroll-panel.component';
import { BapsButton } from '../button/button.component';

const meta: Meta<BapsScrollPanel> = {
  title: 'Components/Molecules/ScrollPanel',
  id: 'components-scrollpanel',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsScrollPanel,
  // The toolbar's Design-system toggle drives brand through the page scope.
  argTypes: { step: { control: { type: 'number', min: 1 } }, brand: { control: false } },
  decorators: [moduleMetadata({ imports: [BapsScrollPanel, BapsButton] })],
};
export default meta;
type Story = StoryObj;

const LINES = Array.from({ length: 14 }, (_, i) => `Visit ${i + 1}: the family was at home; sabha attendance and seva interests noted for follow-up.`);
const body = `@for (l of lines; track l) { <p style="margin:0 0 var(--space-3)">{{ l }}</p> }`;
const box = 'style="width:100%;max-width:28rem;height:12rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);padding:var(--space-3)"';

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: { step: 5 },
  render: (args) => ({ props: { ...args, lines: LINES }, template: `<baps-scrollpanel [step]="step" ${box}>${body}</baps-scrollpanel>` }),
};

const AGENDA = [
  { time: '6:00 AM', what: 'Mangla aarti' },
  { time: '7:00 AM', what: 'Breakfast' },
  { time: '8:00 AM', what: 'Morning sabha' },
  { time: '10:00 AM', what: 'Group discussions' },
  { time: '12:30 PM', what: 'Lunch' },
  { time: '2:00 PM', what: 'Seva in teams' },
  { time: '4:00 PM', what: 'Sports' },
  { time: '6:00 PM', what: 'Evening aarti' },
  { time: '7:00 PM', what: 'Dinner' },
  { time: '8:00 PM', what: 'Closing sabha' },
];

/**
 * A day's shibir schedule on an event page: the list is longer than the
 * card, so it scrolls inside a fixed height and the page around it stays put.
 */
export const Example: Story = {
  render: () => ({
    props: { agenda: AGENDA },
    template: `<div style="display:grid;gap:var(--space-2);width:100%;max-width:28rem">
      <strong>Schedule for 3 May</strong>
      <baps-scrollpanel ${box}>
        @for (a of agenda; track a.time) {
          <div style="display:flex;gap:var(--space-3);margin:0 0 var(--space-3)"><span style="min-width:5rem">{{ a.time }}</span><span>{{ a.what }}</span></div>
        }
      </baps-scrollpanel>
    </div>`,
  }),
};

/** PrimeNG "Basic": a fixed-height area with the thin scrollbar. */
export const Basic: Story = {
  args: { step: 5 },
  render: (args) => ({ props: { ...args, lines: LINES }, template: `<baps-scrollpanel [step]="step" ${box}>${body}</baps-scrollpanel>` }),
};

/** Scroll from code: `scrollTop(y)`; `refresh()` after the content changes size. */
export const Methods: Story = {
  render: () => ({
    props: { lines: LINES },
    template: `<div style="display:grid;gap:var(--space-3);justify-items:start">
      <div style="display:flex;gap:var(--space-2)">
        <baps-button label="Top" severity="secondary" [outlined]="true" (click)="sp.scrollTop(0)" />
        <baps-button label="Middle" severity="secondary" [outlined]="true" (click)="sp.scrollTop(220)" />
      </div>
      <baps-scrollpanel #sp ${box}>${body}</baps-scrollpanel>
    </div>`,
  }),
};
