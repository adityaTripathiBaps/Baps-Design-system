import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { BapsAlert } from './alert.component';
import { BapsAlertFloating, BapsAlertFullWidth, type BapsAlertColor } from './alert-floating.component';

/** The component's inputs plus the output spies these stories bind. */
type Args = BapsAlert & Record<'onClosed' | 'onPrimaryActionClick' | 'onSecondaryActionClick', (event?: unknown) => void>;

const meta: Meta<Args> = {
  title: 'Components/Molecules/Alert',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-messages-alert.
  id: 'components-alert',
  parameters: {
    // Design tab — the Figma frame this component implements, node 13197:89157.
    // Harvested from alert.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-89157' },
  },
  // Design-system availability — drives the sidebar filter in .storybook/manager.ts.
  // No 'autodocs': the docs page comes from alert.mdx, and tagging both makes the
  // Storybook indexer reject the entry outright ("created a component docs page
  // ... but also tagged ... autodocs"), which silently drops it from index.json.
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsAlert,
  argTypes: {
    closed: { control: false },
    primaryActionClick: { control: false },
    secondaryActionClick: { control: false },
    severity: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    appearance: { control: 'inline-radio', options: ['inline', 'card'] },
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    closable: { control: 'boolean' },
    title: { control: 'text' },
    text: { control: 'text' },
    avatarLabel: { control: 'text' },
    timestamp: { control: 'text' },
    primaryAction: { control: 'text' },
    secondaryAction: { control: 'text' },
    progress: { control: { type: 'number', min: 0, max: 100 } },
  },
  args: {
    severity: 'info',
    appearance: 'inline',
    closable: true,
    title: 'Document update',
    text: 'A new file has been uploaded to your center.',
  },
  render: (args) => ({
    props: { ...args, onClosed: action('closed'), onPrimaryActionClick: action('primaryActionClick'), onSecondaryActionClick: action('secondaryActionClick') },
    template: `
      <baps-alert
        [severity]="severity"
        [appearance]="appearance"
        [brand]="brand"
        [closable]="closable"
        [icon]="icon"
        [title]="title"
        [text]="text"
        [avatarLabel]="avatarLabel"
        [timestamp]="timestamp"
        [primaryAction]="primaryAction"
        [secondaryAction]="secondaryAction"
        [progress]="progress"
        (closed)="onClosed($event)"
        (primaryActionClick)="onPrimaryActionClick($event)"
        (secondaryActionClick)="onSecondaryActionClick($event)">
        This is an alert message!
      </baps-alert>
    `,
  }),
};

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

/**
 * The top of a shibir registration page in its last week: a warning with a
 * headline, a date and the seats left, so a visitor knows to act today.
 */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="max-width: 32rem;">
        <baps-alert severity="warning" title="Registration closes on 3 May">
          18 of 120 seats are left for the Yuva shibir. Register before 6:00 PM.
        </baps-alert>
      </div>
    `,
  }),
};

/** All four severities, MyBKY (default brand). */
export const Severities: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <baps-alert severity="info">This is an info alert.</baps-alert>
        <baps-alert severity="success">This is a success alert.</baps-alert>
        <baps-alert severity="warning">This is a warning alert.</baps-alert>
        <baps-alert severity="error">This is an error alert.</baps-alert>
      </div>
    `,
  }),
};

/**
 * A bold title above the body text, for alerts that need a headline before
 * the explanation. Without `title` the alert is a single text line.
 */
export const WithTitle: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <baps-alert severity="warning" title="Session expiring">
          You will be signed out in 5 minutes. Save your work.
        </baps-alert>
        <baps-alert severity="error" title="Upload failed" [closable]="true">
          3 of 12 files could not be processed. Check the file format and retry.
        </baps-alert>
      </div>
    `,
  }),
};

/**
 * Dismissible vs persistent. `closable` only renders the button and emits
 * `closed` — the component does NOT remove itself, so the consumer owns the
 * dismissal state. That's deliberate: an alert that hid itself couldn't be
 * re-shown, re-rendered from state, or animated out by its parent.
 */
export const Dismissible: Story = {
  render: () => ({
    props: { dismissed: false },
    template: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        @if (!dismissed) {
          <baps-alert severity="info" [closable]="true" (closed)="dismissed = true">
            Dismiss me — the parent owns the state, not the alert.
          </baps-alert>
        } @else {
          <button type="button" (click)="dismissed = false">Restore alert</button>
        }
        <baps-alert severity="warning">
          Persistent — no close button, cannot be dismissed.
        </baps-alert>
      </div>
    `,
  }),
};

/**
 * Form validation summary — a page/section-level error listing what failed,
 * placed above the form. This complements per-field inline messages
 * (`baps-message`), it does not replace them; see the Do's and Don'ts table.
 */
export const FormValidation: Story = {
  render: () => ({
    template: `
      <div style="max-width: 26rem;">
        <baps-alert severity="error" title="Could not save this karyakar">
          Name is required. Email is not a valid address.
        </baps-alert>
      </div>
    `,
  }),
};

/**
 * `appearance="card"` — the Sampark Portal "Alert & Notification" card
 * (Figma 13197:89157). Same component, different skin: it reuses `severity`,
 * `icon`, `closable` and `closed`, and adds `timestamp`, `progress`,
 * `progressLabel`, `primaryAction` and `secondaryAction` on top.
 *
 * Deliberately NO accent bar — the Figma card drops it. Severity tints only
 * the leading icon; the progress bar stays green in every variant because it
 * reports upload progress, not severity. Figma's four variants map to
 * severity info (neutral glyph) / success / error, plus `avatarLabel` for the
 * Avatar variant.
 */
export const Card: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:20px; padding:8px;">
        <baps-alert
          appearance="card"
          severity="info"
          title="New feature released"
          timestamp="2 mins ago"
          text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur."
          [closable]="true"
          [progress]="60"
          progressLabel="60% uploaded..."
          primaryAction="Cancel"
          secondaryAction="Upload other"
        ></baps-alert>

        <baps-alert
          appearance="card"
          severity="success"
          title="Upload complete"
          timestamp="just now"
          text="All 12 files were processed without errors."
          [closable]="true"
          [progress]="100"
          progressLabel="100% uploaded"
          primaryAction="Dismiss"
          secondaryAction="View files"
        ></baps-alert>

        <baps-alert
          appearance="card"
          severity="error"
          title="Upload failed"
          timestamp="5 mins ago"
          text="3 of 12 files could not be processed. Check the file format and retry."
          [closable]="true"
          [progress]="25"
          progressLabel="25% uploaded..."
          primaryAction="Retry"
          secondaryAction="Upload other"
        ></baps-alert>

        <baps-alert
          appearance="card"
          avatarLabel="GP"
          title="Ghanshyam Pandey"
          timestamp="2 mins ago"
          text="Shared the Regional Leadership Seminar 2024 roster with you."
          [closable]="true"
          primaryAction="Open"
          secondaryAction="Ignore"
        ></baps-alert>
      </div>
    `,
  }),
};

/**
 * Every card part is optional. Drop the progress bar, the actions, the
 * timestamp or the close button and the card reflows — the minimum is a
 * leading icon plus text.
 */
export const CardParts: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:20px; padding:8px;">
        <baps-alert
          appearance="card"
          severity="success"
          title="Saved"
          timestamp="1 min ago"
          text="No progress bar and no actions — just the header."
          [closable]="true"
        ></baps-alert>

        <baps-alert
          appearance="card"
          severity="info"
          text="Text only: no title, no timestamp, no close."
        ></baps-alert>

        <baps-alert
          appearance="card"
          severity="info"
          title="Syncing"
          text="Progress bar without a caption or actions."
          [progress]="40"
        ></baps-alert>
      </div>
    `,
  }),
};

/** Same four severities under the Sampark skin, via `brand="sampark"` (scoped, no page-wide toggle needed). */
export const Sampark: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <baps-alert severity="info" brand="sampark">This is an info alert.</baps-alert>
        <baps-alert severity="success" brand="sampark">This is a success alert.</baps-alert>
        <baps-alert severity="warning" brand="sampark">This is a warning alert.</baps-alert>
        <baps-alert severity="error" brand="sampark">This is an error alert.</baps-alert>
      </div>
    `,
  }),
};

/* ── Untitled UI alerts: floating card and full-width banner ───────────── */

/** BAPS copy for each Untitled colour, shared by both layouts. */
const ALERT_COPY: Record<BapsAlertColor, { title: string; description: string; confirm: string }> = {
  default: {
    title: 'Attendance now works offline',
    description: 'Mark sabha attendance without a signal. Your list syncs the next time you are online.',
    confirm: 'View changes',
  },
  brand: {
    title: 'Yuva shibir registration is open',
    description: 'Register by 3 May to keep a seat for the summer shibir at Robbinsville.',
    confirm: 'Register now',
  },
  gray: {
    title: 'Weekly report is ready',
    description: 'The bal mandal attendance report for 5 to 11 May is ready to download.',
    confirm: 'Open report',
  },
  error: {
    title: 'Receipt could not be sent',
    description: 'The donation receipt for 12 May bounced. Check the email address and send it again.',
    confirm: 'Update details',
  },
  warning: {
    title: 'Your session ends in 5 minutes',
    description: 'Save the attendance you have marked so far, or stay signed in to keep working.',
    confirm: 'Stay signed in',
  },
  success: {
    title: 'Attendance saved',
    description: '84 members were marked present for Sunday sabha on 12 May.',
    confirm: 'View report',
  },
};

const untitled = moduleMetadata({ imports: [BapsAlertFloating, BapsAlertFullWidth] });

const floating = (color: BapsAlertColor): Story => ({
  decorators: [untitled],
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, copy: ALERT_COPY[color], onDismissed: action('dismissed'), onConfirmed: action('confirmed') },
    template: `
      <div style="max-width:40rem">
        <baps-alert-floating
          color="${color}"
          [brand]="brand"
          [title]="copy.title"
          [description]="copy.description"
          [confirmLabel]="copy.confirm"
          (dismissed)="onDismissed()"
          (confirmed)="onConfirmed()"
        />
      </div>
    `,
  }),
});

const fullWidth = (color: BapsAlertColor, actionType: 'button' | 'link' = 'button'): Story => ({
  decorators: [untitled],
  parameters: { layout: 'fullscreen', controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, copy: ALERT_COPY[color], onDismissed: action('dismissed'), onConfirmed: action('confirmed') },
    template: `
      <baps-alert-full-width
        color="${color}"
        actionType="${actionType}"
        [brand]="brand"
        [title]="copy.title"
        [description]="copy.description"
        [confirmLabel]="copy.confirm"
        (dismissed)="onDismissed()"
        (confirmed)="onConfirmed()"
      />
    `,
  }),
});

/** Untitled AlertFloating, colour default: neutral card, framed grey icon. */
export const FloatingDefault = floating('default');
/** Colour brand: the brand primary icon (MyBKY blue, Sampark maroon). */
export const FloatingBrand = floating('brand');
/** Colour gray: the ringed grey icon. */
export const FloatingGray = floating('gray');
/** Colour error. An error alert is role="alert"; every other colour is role="status". */
export const FloatingError = floating('error');
export const FloatingWarning = floating('warning');
export const FloatingSuccess = floating('success');

/** Untitled AlertFullWidth, colour default, secondary + primary buttons. */
export const FullWidthDefault = fullWidth('default');
export const FullWidthBrand = fullWidth('brand');
export const FullWidthGray = fullWidth('gray');
export const FullWidthError = fullWidth('error');
export const FullWidthWarning = fullWidth('warning');
export const FullWidthSuccess = fullWidth('success');

/** `actionType="link"`: grey and colour text links instead of buttons. */
export const FullWidthLinks: Story = {
  decorators: [untitled],
  parameters: { layout: 'fullscreen', controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, copy: ALERT_COPY, colors: Object.keys(ALERT_COPY) },
    template: `
      <div style="display:flex; flex-direction:column; gap:1.5rem">
        @for (color of colors; track color) {
          <baps-alert-full-width
            [color]="color"
            actionType="link"
            [brand]="brand"
            [title]="copy[color].title"
            [description]="copy[color].description"
            [confirmLabel]="copy[color].confirm"
          />
        }
      </div>
    `,
  }),
};
