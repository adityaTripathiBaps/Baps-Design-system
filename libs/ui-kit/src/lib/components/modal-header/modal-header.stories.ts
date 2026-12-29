import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsModalHeader } from './modal-header.component';
import { BapsDialog } from '../dialog/dialog.component';
import { BapsButton } from '../button/button.component';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.component';

/**
 * Modal header — Untitled UI modal head: media, heading, supporting text,
 * stacked or horizontal. Colours follow the brand toolbar; no story pins a
 * brand. The full templates live under Patterns → Modals.
 */
const meta: Meta<BapsModalHeader> = {
  title: 'Components/Molecules/Modal Header',
  id: 'components-modal-header',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsModalHeader,
  decorators: [moduleMetadata({ imports: [BapsModalHeader, BapsDialog, BapsButton, BapsFeaturedIcon] })],
  argTypes: {
    layout: { control: 'inline-radio', options: ['stacked', 'horizontal'] },
    align: { control: 'inline-radio', options: ['start', 'center'] },
  },
  args: {
    heading: 'Seva shift confirmed',
    description: 'You are on the parking team for Diwali, 8 November at 4:00 PM.',
    layout: 'stacked',
    align: 'start',
  },
};

export default meta;
type Story = StoryObj<BapsModalHeader>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:25rem">
        <baps-modal-header [heading]="heading" [description]="description" [layout]="layout" [align]="align">
          <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
        </baps-modal-header>
      </div>
    `,
  }),
};

/** Stacked, start-aligned: Untitled's default. */
export const Stacked: Story = {
  render: () => ({
    template: `
      <div style="max-width:25rem">
        <baps-modal-header heading="Unsaved changes" description="Do you want to save or discard your changes to the volunteer roster?">
          <baps-featured-icon modalHeaderMedia icon="alert-triangle" severity="warning" theme="modern" size="md" />
        </baps-modal-header>
      </div>
    `,
  }),
};

/** Stacked and centred, for welcomes and photos. */
export const Centred: Story = {
  render: () => ({
    template: `
      <div style="max-width:25rem">
        <baps-modal-header align="center" heading="Registration confirmed" description="We will remind you the evening before your shift.">
          <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="lg" />
        </baps-modal-header>
      </div>
    `,
  }),
};

/** Media beside the text; leaves room on the right for a close button. */
export const Horizontal: Story = {
  render: () => ({
    template: `
      <div style="max-width:34rem">
        <baps-modal-header layout="horizontal" heading="Delete event" description="Delete Annakut 2026 and its seva sign-ups? This cannot be undone.">
          <baps-featured-icon modalHeaderMedia icon="trash" severity="error" theme="modern" size="md" />
        </baps-modal-header>
      </div>
    `,
  }),
};

/**
 * In a dialog: the header goes in the `dialog-title` slot, so the dialog is
 * named by the heading, and `styleClass="baps-modal-panel"` moves the shell
 * onto the 24px Untitled frame. Open on its own page, closed on the docs page.
 */
export const InDialog: Story = {
  render: (_args, context) => ({
    props: { ui: { open: context.viewMode === 'story' } },
    template: `
      <baps-button label="Confirm shift" severity="secondary" [outlined]="true" (click)="ui.open = true" />
      <baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
        <baps-modal-header dialog-title heading="Seva shift confirmed"
          description="You are on the parking team for Diwali, 8 November at 4:00 PM.">
          <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
        </baps-modal-header>
        <div dialog-footer>
          <baps-button label="Close" severity="secondary" [outlined]="true" (click)="ui.open = false" />
          <baps-button label="Add to calendar" (click)="ui.open = false" />
        </div>
      </baps-dialog>
    `,
  }),
};
