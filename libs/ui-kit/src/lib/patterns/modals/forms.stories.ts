import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsSelect } from '../../components/select/select.component';
import { BapsInputGroup } from '../../components/input-group/input-group.component';
import { BapsFileUpload } from '../../components/file-upload/file-upload.component';
import { BapsFileUploadItem } from '../../components/file-upload/file-upload-item.component';
import { BapsImagePicker } from '../../components/image-picker/image-picker.component';
import { BapsChipsInput } from '../../components/chips-input/chips-input.component';
import { BapsEditor } from '../../components/editor/editor.component';
import { BapsTag } from '../../components/tag/tag.component';
import { BapsTagGroup } from '../../components/tag/tag-group.component';
import { BapsSectionFooter } from '../../components/section-footer/section-footer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';
import { BapsTextarea } from '../../components/form-field/directives/textarea.directive';

/**
 * Untitled UI "Modals" — forms: upload, profile, two long forms, a new
 * project, a text editor and a new message (empty and filled).
 *
 * Long forms are `align="start"` and scroll inside the panel; the footer
 * stays put with a hairline above it (`baps-modal-panel--divider`).
 * "Save as draft" style secondary actions sit opposite the buttons in a
 * baps-section-footer.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Forms',
  id: 'patterns-modals-forms',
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
        BapsSelect,
        BapsInputGroup,
        BapsFileUpload,
        BapsFileUploadItem,
        BapsImagePicker,
        BapsChipsInput,
        BapsEditor,
        BapsTag,
        BapsTagGroup,
        BapsSectionFooter,
        BapsInputText,
        BapsTextarea,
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

/** Untitled "File upload": a drop zone, then each file with its progress. */
export const FileUpload: Story = {
  render: modal(
    'Attach files',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Upload and attach files" description="Attach the seva plan and site map to this event.">
    <baps-featured-icon modalHeaderMedia icon="cloud-upload" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <baps-file-upload [multiple]="true" hint="PDF, PNG or JPG, up to 10 MB" />
    <div role="list" class="baps-file-upload-list" aria-label="Uploads">
      <baps-file-upload-item name="Annakut seva plan.pdf" [size]="209920" [progress]="100" />
      <baps-file-upload-item name="Parking site map.png" [size]="1153434" [progress]="40" />
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Attach files" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/**
 * Untitled "Profile settings": photo, username with its address prefix, an
 * introduction, terms, and "Copy link" opposite the buttons.
 */
export const ProfileSettings: Story = {
  render: modal(
    'Complete profile',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider baps-modal-panel--actions-end" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Complete your volunteer profile" description="Add a photo and a short introduction for your coordinators.">
    <baps-featured-icon modalHeaderMedia icon="user-id" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <baps-image-picker label="Profile photo" hint="PNG or JPG, at least 400 by 400 pixels" />
    <div class="baps-modal-field">
      <label for="profile-username">Username</label>
      <baps-input-group prefix="seva.baps.org/">
        <input id="profile-username" autocomplete="username" bapsInputText [(ngModel)]="ui.username" />
      </baps-input-group>
    </div>
    <div class="baps-modal-field">
      <label for="profile-intro">Introduction</label>
      <textarea id="profile-intro" bapsTextarea rows="4" placeholder="The seva you enjoy, and the days you can usually help" [(ngModel)]="ui.intro"></textarea>
    </div>
    <baps-checkbox [binary]="true" [(ngModel)]="ui.terms" label="I agree to the volunteer guidelines" />
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Copy link" icon="link" severity="secondary" [text]="true" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Save profile" [disabled]="!ui.terms" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { username: 'nileshpatel', intro: '', terms: false },
  ),
};

/**
 * Untitled "Form 01" (add experience): a long two-column form that scrolls
 * inside the panel, with "Save as draft" opposite the main action.
 */
export const Form01: Story = {
  render: modal(
    'Add seva experience',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider baps-modal-panel--actions-end" width="40rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Add seva experience" description="Coordinators see this when they plan teams.">
    <baps-featured-icon modalHeaderMedia icon="clipboard-heart" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-row">
      <div class="baps-modal-field">
        <label for="exp-role">Role</label>
        <input id="exp-role" bapsInputText placeholder="What did you do?" [(ngModel)]="ui.role" />
      </div>
      <div class="baps-modal-field">
        <label id="exp-mandir-label">Mandir</label>
        <baps-select ariaLabelledBy="exp-mandir-label" appendTo="body" placeholder="Search for a mandir" [filter]="true"
          [options]="['Shahibaug, Ahmedabad', 'Neasden, London', 'Robbinsville, New Jersey', 'Akshardham, New Delhi']" [(ngModel)]="ui.mandir" />
      </div>
    </div>
    <div class="baps-modal-row">
      <div class="baps-modal-field">
        <label id="exp-team-label">Team</label>
        <baps-select ariaLabelledBy="exp-team-label" appendTo="body"
          [options]="['Kitchen', 'Parking', 'Security', 'Decoration', 'Audio and video']" [(ngModel)]="ui.team" />
      </div>
      <div class="baps-modal-field">
        <label id="exp-commitment-label">Commitment</label>
        <baps-select ariaLabelledBy="exp-commitment-label" appendTo="body"
          [options]="['Every week', 'Festivals only', 'Once a month']" [(ngModel)]="ui.commitment" />
      </div>
    </div>
    <div class="baps-modal-field">
      <label for="exp-description">What you did</label>
      <textarea id="exp-description" bapsTextarea rows="4"
        placeholder="e.g. Led the parking team for Annakut, about 40 volunteers across two shifts." [(ngModel)]="ui.description"></textarea>
    </div>
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Save as draft" severity="secondary" [text]="true" (click)="ui.open = false" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Add experience" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { role: '', mandir: null, team: 'Parking', commitment: 'Festivals only', description: '' },
  ),
};

/** Untitled "Form 02" (add your company): a profile for a centre, with a logo and keywords. */
export const Form02: Story = {
  render: modal(
    'Add centre',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="43rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Add your centre" description="Create a profile so families nearby can find your sabha.">
    <baps-featured-icon modalHeaderMedia icon="home" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-row">
      <div class="baps-modal-field">
        <label for="centre-name">Centre name</label>
        <input id="centre-name" bapsInputText placeholder="e.g. BAPS Leicester" [(ngModel)]="ui.name" />
      </div>
      <div class="baps-modal-field">
        <label for="centre-site">Website</label>
        <baps-input-group prefix="https://">
          <input id="centre-site" type="url" autocomplete="url" bapsInputText placeholder="www.example.org" [(ngModel)]="ui.site" />
        </baps-input-group>
      </div>
    </div>
    <baps-image-picker label="Centre logo" shape="square" hint="SVG, PNG or JPG, at least 200 by 200 pixels" />
    <div class="baps-modal-field">
      <label id="centre-keywords-label">Keywords</label>
      <baps-chips-input aria-labelledby="centre-keywords-label" placeholder="Add up to 10, e.g. bal sabha, Gujarati classes" [(ngModel)]="ui.keywords" />
    </div>
    <div class="baps-modal-field">
      <label for="centre-about">About</label>
      <textarea id="centre-about" bapsTextarea rows="3" placeholder="A few sentences about your centre and when sabha meets" [(ngModel)]="ui.about"></textarea>
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Add centre" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { name: '', site: '', keywords: ['bal sabha', 'yuva sabha'], about: '' },
  ),
};

/**
 * Untitled "New project": an image, a name, a team picker and tags, with
 * two secondary actions ("Save as draft", "Schedule") before the main one.
 */
export const NewProject: Story = {
  render: modal(
    'New campaign',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider baps-modal-panel--actions-end" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Create a campaign" description="Add a cover image, then name the campaign and its team.">
    <baps-featured-icon modalHeaderMedia icon="layers" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <baps-file-upload accept="image/*" hint="PNG or JPG, 1600 by 480 pixels" />
    <div class="baps-modal-field">
      <label for="campaign-name">Campaign name</label>
      <input id="campaign-name" bapsInputText [(ngModel)]="ui.name" />
    </div>
    <div class="baps-modal-field">
      <label id="campaign-team-label">Team</label>
      <baps-select ariaLabelledBy="campaign-team-label" appendTo="body"
        [options]="['Annadan seva', 'Yuvak mandal', 'Mahila mandal']" [(ngModel)]="ui.team" />
    </div>
    <div class="baps-modal-field">
      <span class="baps-modal-label">Tags (optional)</span>
      <baps-tag-group ariaLabel="Campaign tags" [removable]="true" (tagRemove)="ui.tags.splice(ui.tags.indexOf($event), 1)">
        @for (tag of ui.tags; track tag) {
          <baps-tag [value]="tag" />
        }
      </baps-tag-group>
    </div>
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Save as draft" severity="secondary" [text]="true" (click)="ui.open = false" />
      <baps-button label="Schedule" severity="secondary" [outlined]="true" icon="calendar" (click)="ui.open = false" />
      <baps-button label="Create campaign" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { name: 'Annakut food drive', team: 'Annadan seva', tags: ['Festival', 'Kitchen', 'Donations'] },
  ),
};

/** Untitled "Text editor": a rich-text field with the advanced toolbar, wide. */
export const TextEditor: Story = {
  render: modal(
    'Edit announcement',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="45rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Edit announcement" description="Shown on the mandir page and sent to the sabha list.">
    <baps-featured-icon modalHeaderMedia icon="edit" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <baps-editor ariaLabel="Announcement" toolbar="advanced" [(ngModel)]="ui.text" />
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Save changes" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    {
      text:
        '<p>Annakut darshan is on Sunday 8 November 2026 from 4:00 PM to 9:00 PM.</p>' +
        '<p>Parking opens at 3:00 PM in the north lot. Please bring a donation of dry food for the Annadan seva table.</p>',
    },
  ),
};

/**
 * Untitled "New message empty state" and "New message filled": To and CC as
 * removable recipients, a subject, the body, attachments, and "Send later"
 * opposite Send. Empty is the same panel with nothing filled in.
 */
const NEW_MESSAGE = `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider baps-modal-panel--actions-end" width="40rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="New message" />
  <div class="baps-modal-body">
    <div class="baps-modal-field">
      <span class="baps-modal-label" id="msg-to-label">To</span>
      <baps-chips-input aria-labelledby="msg-to-label" placeholder="Add a name or email" [(ngModel)]="ui.to" />
    </div>
    <div class="baps-modal-field">
      <span class="baps-modal-label" id="msg-cc-label">Cc</span>
      <baps-chips-input aria-labelledby="msg-cc-label" placeholder="Add a name or email" [(ngModel)]="ui.cc" />
    </div>
    <input bapsInputText aria-label="Subject" placeholder="Subject" [(ngModel)]="ui.subject" />
    <textarea bapsTextarea rows="6" aria-label="Message" placeholder="Write your message" [(ngModel)]="ui.body"></textarea>
    <div role="list" class="baps-file-upload-list" aria-label="Attachments">
      @for (file of ui.files; track file.name) {
        <baps-file-upload-item [name]="file.name" [size]="file.size" [progress]="file.progress" />
      }
    </div>
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Attach" icon="paperclip" severity="secondary" [text]="true" />
      <baps-button label="Send later" severity="secondary" [outlined]="true" icon="clock" (click)="ui.open = false" />
      <baps-button label="Send" icon="send" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`;

export const NewMessageEmpty: Story = {
  render: modal('New message', NEW_MESSAGE, { to: [], cc: [], subject: '', body: '', files: [] }),
};

export const NewMessageFilled: Story = {
  render: modal('New message', NEW_MESSAGE, {
    to: ['priya.shah@example.org', 'kiran.desai@example.org'],
    cc: ['amit.joshi@example.org'],
    subject: 'Annakut parking plan',
    body:
      'Jai Swaminarayan all,\n\nThe parking plan for Annakut is attached. Please check your shift times and ' +
      'confirm by Thursday so we can finalise the roster.\n\nThank you,\nNilesh',
    files: [
      { name: 'Annakut parking plan.pdf', size: 471040, progress: 100 },
      { name: 'Site map.zip', size: 11534336, progress: 36 },
    ],
  }),
};
