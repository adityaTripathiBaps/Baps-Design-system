import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsToggleSwitch } from '../../components/toggle-switch/toggle-switch.component';
import { BapsSelect } from '../../components/select/select.component';
import { BapsInputGroup } from '../../components/input-group/input-group.component';
import { BapsTag } from '../../components/tag/tag.component';
import { BapsTagGroup } from '../../components/tag/tag-group.component';
import { BapsSectionFooter } from '../../components/section-footer/section-footer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — the confirmation family: stacked and horizontal,
 * each in success, warning and destructive, then the same confirm carrying
 * one extra control (checkboxes, toggles, a link, a dropdown, an input,
 * labels, a photo).
 *
 * Every template is baps-dialog with `styleClass="baps-modal-panel"` (the
 * 24px Untitled frame) and a baps-modal-header in its `dialog-title` slot, so
 * the dialog is named by the heading on screen. Size follows Untitled;
 * colour follows the brand toolbar, so no story pins a brand.
 *
 * Each story opens on its own page and starts closed on the docs page, where
 * fifty open masks would stack on top of each other.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Confirmation',
  id: 'patterns-modals-confirmation',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsDialog,
        BapsModalHeader,
        BapsButton,
        BapsFeaturedIcon,
        BapsCheckbox,
        BapsToggleSwitch,
        BapsSelect,
        BapsInputGroup,
        BapsTag,
        BapsTagGroup,
        BapsSectionFooter,
        BapsInputText,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/**
 * A trigger button plus the modal. State hangs off one `ui` object: Storybook
 * copies props by value into its wrapper, so a captured `let open` mutated
 * from a handler would never reach the template (see crud-form.stories.ts).
 */
const modal =
  (trigger: string, template: string, state: Record<string, unknown> = {}) =>
  (_args: unknown, context: { viewMode?: string }) => ({
    props: { ui: { open: context.viewMode === 'story', ...state } },
    template: `<baps-button label="${trigger}" severity="secondary" [outlined]="true" (click)="ui.open = true" />
${template}`,
  });

const FOOTER = `
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Confirm" (click)="ui.open = false" />
  </div>`;

/** Untitled "Stacked left aligned": icon, heading and text down the left, a full-width pair below. */
export const StackedLeftAligned: Story = {
  render: modal(
    'Publish seva report',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Seva report published"
    description="The Diwali seva report is live. Coordinators can edit it and publish changes.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  ${FOOTER}
</baps-dialog>`,
  ),
};

/** Untitled "Warning stacked left aligned": a decision about unsaved work. */
export const WarningStackedLeftAligned: Story = {
  render: modal(
    'Leave roster',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Unsaved changes"
    description="Do you want to save or discard your changes to the volunteer roster?">
    <baps-featured-icon modalHeaderMedia icon="alert-triangle" severity="warning" theme="modern" size="md" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-button label="Discard" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Save changes" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/**
 * Untitled "Destructive stacked left aligned". `role="alertdialog"` so the
 * consequence is announced on open; Cancel is first and holds focus. For a
 * delete that takes other records with it, use Patterns → Delete confirmation.
 */
export const DestructiveStackedLeftAligned: Story = {
  render: modal(
    'Delete event',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [role]="'alertdialog'" [closable]="true">
  <baps-modal-header dialog-title heading="Delete event"
    description="Delete Annakut 2026 and its seva sign-ups? This cannot be undone.">
    <baps-featured-icon modalHeaderMedia icon="trash" severity="error" theme="modern" size="md" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" [autofocus]="true" (click)="ui.open = false" />
    <baps-button label="Delete" severity="danger" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/**
 * Untitled "Horizontal": icon beside the text, a "Don't show again" box
 * opposite intrinsic-width buttons. The footer row is a baps-section-footer
 * in the footer slot; `baps-modal-panel--actions-end` stops the buttons
 * stretching.
 */
export const Horizontal: Story = {
  render: modal(
    'Publish seva report',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="34rem" align="start" [closable]="true">
  <baps-modal-header dialog-title layout="horizontal" heading="Seva report published"
    description="The Diwali seva report is live. Coordinators can edit it and publish changes.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-checkbox sectionFooterStart [binary]="true" [(ngModel)]="ui.dontShow" label="Don't show this again" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Confirm" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { dontShow: false },
  ),
};

/** Untitled "Warning horizontal". */
export const WarningHorizontal: Story = {
  render: modal(
    'Leave roster',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="34rem" align="start" [closable]="true">
  <baps-modal-header dialog-title layout="horizontal" heading="Unsaved changes"
    description="Do you want to save or discard your changes to the volunteer roster?">
    <baps-featured-icon modalHeaderMedia icon="alert-triangle" severity="warning" theme="modern" size="md" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-checkbox sectionFooterStart [binary]="true" [(ngModel)]="ui.dontShow" label="Don't show this again" />
      <baps-button label="Discard" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Save changes" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { dontShow: false },
  ),
};

/** Untitled "Destructive horizontal". */
export const DestructiveHorizontal: Story = {
  render: modal(
    'Delete event',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="34rem" align="start" [role]="'alertdialog'" [closable]="true">
  <baps-modal-header dialog-title layout="horizontal" heading="Delete event"
    description="Delete Annakut 2026 and its seva sign-ups? This cannot be undone.">
    <baps-featured-icon modalHeaderMedia icon="trash" severity="error" theme="modern" size="md" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-checkbox sectionFooterStart [binary]="true" [(ngModel)]="ui.dontShow" label="Don't show this again" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" [autofocus]="true" (click)="ui.open = false" />
      <baps-button label="Delete" severity="danger" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { dontShow: false },
  ),
};

/** Untitled "Checkboxes": where else to share what was just published. */
export const Checkboxes: Story = {
  render: modal(
    'Publish seva report',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Seva report published"
    description="The Diwali seva report is live. Choose who else should hear about it.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Share the report</legend>
    <baps-checkbox [binary]="true" [(ngModel)]="ui.sanchalaks" label="Email the sanchalaks" />
    <baps-checkbox [binary]="true" [(ngModel)]="ui.board" label="Post on the mandir notice board" />
    <baps-checkbox [binary]="true" [(ngModel)]="ui.volunteers" label="Message the volunteer list" />
  </fieldset>
  ${FOOTER}
</baps-dialog>`,
    { sanchalaks: false, board: false, volunteers: false },
  ),
};

/** Untitled "Toggles": the same choice as switches, each with the channel it posts to. */
export const Toggles: Story = {
  render: modal(
    'Publish seva report',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Seva report published"
    description="The Diwali seva report is live. Choose where to announce it.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <baps-toggleswitch [(ngModel)]="ui.whatsapp" label="Announce in the seva group" hint="Diwali seva 2026, 214 members" />
    <baps-toggleswitch [(ngModel)]="ui.board" label="Post on the notice board" hint="Shahibaug mandir" />
    <baps-toggleswitch [(ngModel)]="ui.email" label="Email the sabha list" hint="1,260 subscribers" />
  </div>
  ${FOOTER}
</baps-dialog>`,
    { whatsapp: true, board: true, email: false },
  ),
};

/** Untitled "Link field": a read-only link with a copy button in the input's trailing slot. */
export const LinkField: Story = {
  render: modal(
    'Share sign-up link',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Sign-up page published"
    description="Volunteers can now sign up for Diwali seva. Share the link with your mandal.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-field">
    <label for="modal-share-link">Share link</label>
    <baps-input-group>
      <input id="modal-share-link" bapsInputText readonly value="seva.baps.org/diwali-2026" />
      <baps-button input-group-trailing-control icon="copy" severity="secondary" [text]="true" ariaLabel="Copy link" />
    </baps-input-group>
  </div>
  ${FOOTER}
</baps-dialog>`,
  ),
};

/** Untitled "Dropdown": assign a lead before confirming. */
export const Dropdown: Story = {
  render: modal(
    'Assign team lead',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Parking team created"
    description="Choose who leads the parking team on Diwali night.">
    <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-field">
    <label id="modal-lead-label">Team lead</label>
    <baps-select ariaLabelledBy="modal-lead-label" appendTo="body" placeholder="Select a volunteer"
      [options]="['Nilesh Patel', 'Priya Shah', 'Kiran Desai', 'Hetal Amin', 'Rohan Mehta']" [(ngModel)]="ui.lead" />
  </div>
  ${FOOTER}
</baps-dialog>`,
    { lead: 'Nilesh Patel' },
  ),
};

/** Untitled "Input field": name the thing that was just created. */
export const InputField: Story = {
  render: modal(
    'New event',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Event created" description="Give this event a name volunteers will recognise.">
    <baps-featured-icon modalHeaderMedia icon="calendar-add" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-field">
    <label for="modal-event-name">Event name</label>
    <input id="modal-event-name" bapsInputText placeholder="e.g. Annakut 2026" [(ngModel)]="ui.name" />
  </div>
  ${FOOTER}
</baps-dialog>`,
    { name: '' },
  ),
};

/**
 * Untitled "Labels": a search field, then the labels already on the event as
 * removable tags. Removing a tag edits `ui.labels` directly.
 */
export const Labels: Story = {
  render: modal(
    'Edit labels',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Add labels to event" description="Labels help coordinators sort events.">
    <baps-featured-icon modalHeaderMedia icon="flag" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <input bapsInputText aria-label="Search for a label" placeholder="Search for a label" />
    <baps-tag-group ariaLabel="Event labels" [removable]="true" (tagRemove)="ui.labels.splice(ui.labels.indexOf($event), 1)">
      @for (label of ui.labels; track label) {
        <baps-tag [value]="label" />
      }
    </baps-tag-group>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Add labels" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { labels: ['Festival', 'Youth', 'Kitchen seva'] },
  ),
};

/** Untitled "Centered photo": a photo in the media slot, centred heading, two actions. */
export const CenteredPhoto: Story = {
  render: modal(
    'Publish album',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Annakut album published"
    description="Families can view and download the photos from the mandir page.">
    <img modalHeaderMedia class="baps-modal-media" src="https://primefaces.org/cdn/primeng/images/demo/galleria/galleria5.jpg" alt="" width="352" height="264" />
  </baps-modal-header>
  <div dialog-footer>
    <baps-button label="Copy link" severity="secondary" [outlined]="true" icon="link" (click)="ui.open = false" />
    <baps-button label="Done" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};
