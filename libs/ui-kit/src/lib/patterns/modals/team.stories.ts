import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsAvatar } from '../../components/avatar/avatar.component';
import { BapsAvatarGroup } from '../../components/avatar/avatar-group.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsSelect } from '../../components/select/select.component';
import { BapsInputGroup } from '../../components/input-group/input-group.component';
import { BapsInputNumber } from '../../components/input-number/input-number.component';
import { BapsSectionFooter } from '../../components/section-footer/section-footer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — people: an access request, invites by email and by
 * name, the three "stacked with team" welcomes, sharing, and buying seats.
 *
 * A person is always avatar, full name, then a second line (email or
 * handle), in a `baps-modal-person` row. Lists of people are real `<ul>`s.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Team',
  id: 'patterns-modals-team',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsDialog,
        BapsModalHeader,
        BapsButton,
        BapsFeaturedIcon,
        BapsAvatar,
        BapsAvatarGroup,
        BapsCheckbox,
        BapsSelect,
        BapsInputGroup,
        BapsInputNumber,
        BapsSectionFooter,
        BapsInputText,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/** Trigger plus modal; open on its own page, closed on the docs page. State lives on `ui`. */
const modal =
  (trigger: string, template: string, state: Record<string, unknown> = {}) =>
  (_args: unknown, context: { viewMode?: string }) => ({
    props: { ui: { open: context.viewMode === 'story', ...state } },
    template: `<baps-button label="${trigger}" severity="secondary" [outlined]="true" (click)="ui.open = true" />
${template}`,
  });

const AMY = 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
const ASIYA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const ONYAMA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png';
const IONI = 'https://primefaces.org/cdn/primeng/images/demo/avatar/ionibowcher.png';

const TEAM_GROUP = `<baps-avatargroup modalHeaderMedia size="l" aria-label="Parking team">
      <baps-avatar image="${AMY}" shape="circle" size="l" />
      <baps-avatar image="${ASIYA}" shape="circle" size="l" />
      <baps-avatar image="${ONYAMA}" shape="circle" size="l" />
    </baps-avatargroup>`;

/** Untitled "Access request": who is asking, for what, with their row shown. */
export const AccessRequest: Story = {
  render: modal(
    'Review request',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Priya has asked to edit"
    description="A volunteer has asked for edit access to the Annakut 2026 seva roster.">
    <baps-featured-icon modalHeaderMedia icon="user-hand-up" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-person">
    <baps-avatar image="${ASIYA}" shape="circle" />
    <span class="baps-modal-person__text">
      <span class="baps-modal-person__name">Priya Shah</span>
      <span>priya.shah&#64;example.org</span>
    </span>
  </div>
  <div dialog-footer>
    <baps-button label="Decline" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Allow edit access" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/** Untitled "Email invite": one email row per person and an "Add another" link-button. */
export const EmailInvite: Story = {
  render: modal(
    'Invite coordinators',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Invite coordinators"
    description="Your event is ready. Invite coordinators to plan the seva with you.">
    <baps-featured-icon modalHeaderMedia icon="user-plus" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-field">
      <span class="baps-modal-label" id="invite-emails-label">Email address</span>
      @for (row of ui.emails; track $index) {
        <input type="email" autocomplete="off" bapsInputText placeholder="name&#64;example.org"
          [attr.aria-labelledby]="'invite-emails-label'" [(ngModel)]="ui.emails[$index]" />
      }
    </div>
    <div>
      <baps-button label="Add another" icon="plus" [text]="true" size="small" (click)="ui.emails.push('')" />
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Send invites" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { emails: ['', ''] },
  ),
};

/** Untitled "User invite": who already has access, each removable, then a picker for one more. */
export const UserInvite: Story = {
  render: modal(
    'Share roster',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Share with volunteers" description="These volunteers can see the parking roster.">
    <baps-featured-icon modalHeaderMedia icon="users-2" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <ul class="baps-modal-list">
      @for (person of ui.people; track person.email) {
        <li class="baps-modal-person">
          <baps-avatar [image]="person.image" [label]="person.initials" shape="circle" />
          <span class="baps-modal-person__text">
            <span class="baps-modal-person__name">{{ person.name }}</span>
            <span>{{ person.email }}</span>
          </span>
          <baps-button label="Remove" severity="secondary" [text]="true" size="small"
            [ariaLabel]="'Remove ' + person.name" (click)="ui.people.splice($index, 1)" />
        </li>
      }
    </ul>
    <div class="baps-modal-field">
      <label id="invite-member-label">Volunteer</label>
      <baps-select ariaLabelledBy="invite-member-label" appendTo="body" placeholder="Select a volunteer" [filter]="true"
        [options]="['Hetal Amin', 'Rohan Mehta', 'Jay Trivedi', 'Mira Joshi', 'Dev Parikh']" [(ngModel)]="ui.next" />
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Done" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    {
      next: null,
      people: [
        { name: 'Priya Shah', email: 'priya.shah@example.org', image: ASIYA, initials: undefined },
        { name: 'Kiran Desai', email: 'kiran.desai@example.org', image: undefined, initials: 'KD' },
        { name: 'Amit Joshi', email: 'amit.joshi@example.org', image: IONI, initials: undefined },
      ],
    },
  ),
};

/** Untitled "Stacked with team": a centred welcome under the team's faces. */
export const StackedWithTeam: Story = {
  render: modal(
    'Accept invite',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="You have joined the parking team"
    description="Thank you for accepting the invite. You are on the team as a shift lead.">
    ${TEAM_GROUP}
  </baps-modal-header>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="View my shifts" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/** Untitled "Stacked with team and link": the same welcome with an invite link to copy. */
export const StackedWithTeamAndLink: Story = {
  render: modal(
    'Invite team',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Invite your team"
    description="Your seva team is set up. Share this link so volunteers can join.">
    ${TEAM_GROUP}
  </baps-modal-header>
  <div class="baps-modal-field">
    <label for="team-link">Invite link</label>
    <baps-input-group>
      <input id="team-link" bapsInputText readonly value="seva.baps.org/join/parking" />
      <baps-button input-group-trailing-control icon="copy" severity="secondary" [text]="true" ariaLabel="Copy link" />
    </baps-input-group>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Continue" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/**
 * Untitled "Stacked with team and invites": tick who to add, each with their
 * role. The footer has a hairline above it (`baps-modal-panel--divider`).
 */
export const StackedWithTeamAndInvites: Story = {
  render: modal(
    'Add team members',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Add your team"
    description="Your seva team is set up. Choose who to add to it.">
    ${TEAM_GROUP}
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Volunteers to add</legend>
    <ul class="baps-modal-list">
      @for (person of ui.people; track person.handle) {
        <li class="baps-modal-person">
          <baps-checkbox [binary]="true" [(ngModel)]="person.picked" [ariaLabel]="'Add ' + person.name" />
          <baps-avatar [image]="person.image" [label]="person.initials" shape="circle" />
          <span class="baps-modal-person__text">
            <span class="baps-modal-person__name">{{ person.name }}</span>
            <span>{{ person.handle }}</span>
          </span>
          <span class="baps-modal-hint">{{ person.role }}</span>
        </li>
      }
    </ul>
  </fieldset>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Add to team" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    {
      people: [
        { name: 'Priya Shah', handle: '@priya', role: 'Lead', image: ASIYA, initials: undefined, picked: true },
        { name: 'Kiran Desai', handle: '@kiran', role: 'Lead', image: undefined, initials: 'KD', picked: true },
        { name: 'Amit Joshi', handle: '@amit', role: 'Volunteer', image: IONI, initials: undefined, picked: true },
        { name: 'Neha Patel', handle: '@neha', role: 'Volunteer', image: AMY, initials: undefined, picked: true },
      ],
    },
  ),
};

/**
 * Untitled "Share project": link access with its level, the link to copy, a
 * search to add people, who has access with each role, and an "embed" action
 * opposite the buttons.
 */
export const ShareProject: Story = {
  render: modal(
    'Share roster',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider baps-modal-panel--actions-end" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Share this roster" description="Invite coordinators to review and edit the seva roster.">
    <baps-featured-icon modalHeaderMedia icon="share" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-split">
      <span class="baps-modal-label" id="share-access-label">Anyone with the link</span>
      <baps-select ariaLabelledBy="share-access-label" size="small" appendTo="body"
        [options]="['can view', 'can edit']" [(ngModel)]="ui.linkAccess" />
    </div>
    <baps-input-group>
      <input bapsInputText readonly aria-label="Roster link" value="seva.baps.org/roster/annakut-2026" />
      <baps-button input-group-trailing-control icon="copy" severity="secondary" [text]="true" ariaLabel="Copy link" />
    </baps-input-group>
    <div class="baps-modal-field">
      <span class="baps-modal-label">Who has access</span>
      <input bapsInputText aria-label="Search by name or email" placeholder="Search by name or email" />
    </div>
    <ul class="baps-modal-list">
      @for (person of ui.people; track person.email) {
        <li class="baps-modal-person">
          <baps-avatar [image]="person.image" shape="circle" />
          <span class="baps-modal-person__text">
            <span class="baps-modal-person__name">{{ person.name }}</span>
            <span>{{ person.email }}</span>
          </span>
          <baps-select size="small" appendTo="body" [ariaLabel]="'Access for ' + person.name"
            [options]="['Owner', 'Can edit', 'Can view']" [(ngModel)]="person.role" />
        </li>
      }
    </ul>
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Get embed code" icon="copy" severity="secondary" [text]="true" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Done" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    {
      linkAccess: 'can edit',
      people: [
        { name: 'Nilesh Patel', email: 'nilesh.patel@example.org', image: IONI, role: 'Owner' },
        { name: 'Priya Shah', email: 'priya.shah@example.org', image: ASIYA, role: 'Can edit' },
        { name: 'Neha Patel', email: 'neha.patel@example.org', image: AMY, role: 'Can edit' },
      ],
    },
  ),
};

/**
 * Untitled "User selection" (purchase seats): a stepper for the count, then
 * the price per seat and the total. Here: seats on the yatra coach, with the
 * total computed in the template.
 */
export const UserSelection: Story = {
  render: modal(
    'Reserve seats',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Reserve coach seats" description="Choose how many seats your family needs for the Sarangpur yatra.">
    <baps-featured-icon modalHeaderMedia icon="users-2" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-field">
      <label for="seat-count">Seats</label>
      <baps-input-number inputId="seat-count" [showButtons]="true" buttonLayout="horizontal" [min]="1" [max]="12" [(ngModel)]="ui.seats" />
    </div>
    <dl class="baps-modal-summary">
      <dt>Fare per seat</dt>
      <dd>₹ 650</dd>
      <dt>Total</dt>
      <dd>₹ {{ (ui.seats * 650).toLocaleString('en-IN') }}</dd>
    </dl>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Reserve seats" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { seats: 4 },
  ),
};
