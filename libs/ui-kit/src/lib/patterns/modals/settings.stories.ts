import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsAvatar } from '../../components/avatar/avatar.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsCheckboxCard } from '../../components/checkbox-card/checkbox-card.component';
import { BapsSelect } from '../../components/select/select.component';
import { BapsInputGroup } from '../../components/input-group/input-group.component';
import { BapsCalendarCard } from '../../components/datepicker/calendar-card.component';
import { BapsDatepicker } from '../../components/datepicker/datepicker.component';
import { BapsColorSwatches } from '../../components/color-picker/color-swatches.component';
import { BapsSectionFooter } from '../../components/section-footer/section-footer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — dates and settings: a range picker, creating an
 * event, choosing a header image, banner and calendar appearance, and a
 * profile with a cover photo.
 *
 * Colour choices are BAPS token references for the brand the toolbar
 * selects, the way the Color picker page builds its swatches, never raw hex.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Settings',
  id: 'patterns-modals-settings',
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
        BapsCheckbox,
        BapsCheckboxCard,
        BapsSelect,
        BapsInputGroup,
        BapsCalendarCard,
        BapsDatepicker,
        BapsColorSwatches,
        BapsSectionFooter,
        BapsInputText,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

type Context = { viewMode?: string; globals?: Record<string, unknown> };

/** Trigger plus modal; open on its own page, closed on the docs page. State lives on `ui`. */
const modal =
  (trigger: string, template: string, state: (context: Context) => Record<string, unknown> = () => ({})) =>
  (_args: unknown, context: Context) => ({
    props: { ui: { open: context.viewMode === 'story', ...state(context) } },
    template: `<baps-button label="${trigger}" severity="secondary" [outlined]="true" (click)="ui.open = true" />
${template}`,
  });

const GALLERY = 'https://primefaces.org/cdn/primeng/images/demo/galleria';
const IONI = 'https://primefaces.org/cdn/primeng/images/demo/avatar/ionibowcher.png';

/** Untitled "Date picker": presets beside a two-month range, in its own Apply / Cancel card. */
export const DatePicker: Story = {
  render: modal(
    'Choose dates',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="auto" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Attendance report dates" />
  <baps-calendar-card selectionMode="range" [showPresets]="true" ariaLabel="Report dates"
    (apply)="ui.open = false" (dismiss)="ui.open = false" />
</baps-dialog>`,
  ),
};

/**
 * Untitled "Create event": a month calendar beside the event's title, start
 * and end. The calendar and the start field share one value.
 */
export const CreateEvent: Story = {
  render: modal(
    'Create event',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="50rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Create event" description="Choose the date and time, then add the details.">
    <baps-featured-icon modalHeaderMedia icon="calendar-add" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-row">
    <baps-datepicker [inline]="true" ariaLabel="Event date" [(ngModel)]="ui.start" />
    <div class="baps-modal-body">
      <div class="baps-modal-field">
        <label for="event-title">Title</label>
        <input id="event-title" bapsInputText placeholder="Event name" [(ngModel)]="ui.title" />
      </div>
      <div class="baps-modal-field">
        <label id="event-start-label">Starts</label>
        <baps-datepicker ariaLabelledBy="event-start-label" [showTime]="true" hourFormat="12" appendTo="body" [(ngModel)]="ui.start" />
      </div>
      <div class="baps-modal-field">
        <label id="event-end-label">Ends</label>
        <baps-datepicker ariaLabelledBy="event-end-label" [showTime]="true" hourFormat="12" appendTo="body" [(ngModel)]="ui.end" />
      </div>
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Create event" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    () => ({
      title: 'Yuva shibir',
      start: new Date(2026, 10, 8, 10, 0),
      end: new Date(2026, 10, 10, 12, 0),
    }),
  ),
};

/**
 * Untitled "Image crop": the header image large, a row of alternatives to
 * pick from, and an upload button opposite the actions. The picks are
 * toggle buttons (`aria-pressed`), one on at a time.
 *
 * The kit has no crop surface, so Untitled's drag handles are not drawn:
 * this is the choose-an-image half. Reported as a gap.
 */
export const ImageCrop: Story = {
  render: modal(
    'Change header image',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="35rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Header image" description="Use an image at least 1600 by 480 pixels.">
    <img modalHeaderMedia class="baps-modal-media" [src]="ui.images[ui.picked]" alt="" width="512" height="312" />
  </baps-modal-header>
  <div class="baps-modal-thumbs" role="group" aria-label="Header images">
    @for (image of ui.images; track image; let i = $index) {
      <button type="button" class="baps-modal-thumb" [attr.aria-pressed]="ui.picked === i"
        [attr.aria-label]="'Image ' + (i + 1)" (click)="ui.picked = i">
        <img [src]="image" alt="" width="40" height="40" />
      </button>
    }
  </div>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Upload" icon="upload" severity="secondary" [text]="true" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Save changes" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    () => ({
      picked: 0,
      images: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${GALLERY}/galleria${n}.jpg`),
    }),
  ),
};

/**
 * Untitled "Banner appearance": four radio cards; the custom one has an
 * "Edit CSS" action, kept outside the card because the card is a label.
 */
export const BannerAppearance: Story = {
  render: modal(
    'Banner settings',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="34.25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Announcement banner" description="Choose how the festival banner appears on the mandir page.">
    <baps-featured-icon modalHeaderMedia icon="image" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Banner style</legend>
    <baps-checkbox-card type="radio" name="banner" value="default" label="Full colour" hint="The brand colour behind the text." [(ngModel)]="ui.style" />
    <baps-checkbox-card type="radio" name="banner" value="simple" label="Simple" hint="A thin line above the page, text only." [(ngModel)]="ui.style" />
    <baps-checkbox-card type="radio" name="banner" value="none" label="Hidden" hint="No banner, even during festivals." [(ngModel)]="ui.style" />
    <div class="baps-modal-field">
      <baps-checkbox-card type="radio" name="banner" value="custom" label="Custom" hint="Your own styles, managed in CSS." [(ngModel)]="ui.style" />
      <span class="baps-modal-actions">
        <baps-button label="Edit CSS" icon="edit" severity="secondary" [text]="true" size="small" [disabled]="ui.style !== 'custom'" />
      </span>
    </div>
  </fieldset>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Get help" severity="secondary" [text]="true" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Save changes" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    () => ({ style: 'simple' }),
  ),
};

/** Token references only; which ramp depends on the toolbar's brand. */
const tok = (name: string) => `var(--color-${name})`;
const EVENT_COLOURS: Record<'mybky' | 'sampark', string[]> = {
  mybky: ['blue-300', 'blue-500', 'blue-700', 'blue-900', 'info-60', 'warning-60', 'mono-500'].map((n) =>
    tok(`mybky-${n}`),
  ),
  sampark: ['primary-60', 'secondary-60', 'tertiary-60', 'error-60', 'info-60', 'success-60', 'warning-60'].map((n) =>
    tok(`sampark-${n}`),
  ),
};

/**
 * Untitled "Appearance settings": a colour, a display mode, and "apply to
 * all". Here: how a mandir's events look in the calendar.
 */
export const AppearanceSettings: Story = {
  render: modal(
    'Calendar appearance',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="43rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Calendar appearance" description="Change how this mandir's events look in the calendar.">
    <baps-featured-icon modalHeaderMedia icon="color-cards" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <div class="baps-modal-body">
    <div class="baps-modal-field">
      <span class="baps-modal-label">Event colour</span>
      <p class="baps-modal-hint">Used for this mandir's events in every calendar view.</p>
      <baps-color-swatches [colors]="ui.colours" ariaLabel="Event colour" [(ngModel)]="ui.colour" />
    </div>
    <fieldset class="baps-modal-field">
      <legend class="baps-modal-label">Display</legend>
      <div class="baps-modal-row">
        <baps-checkbox-card type="radio" name="display" value="system" label="Match device" [(ngModel)]="ui.display" />
        <baps-checkbox-card type="radio" name="display" value="light" label="Light" [(ngModel)]="ui.display" />
        <baps-checkbox-card type="radio" name="display" value="dark" label="Dark" [(ngModel)]="ui.display" />
      </div>
    </fieldset>
    <baps-checkbox [binary]="true" [(ngModel)]="ui.all" label="Apply to all mandirs in the region" />
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Save changes" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    (context) => {
      const colours = EVENT_COLOURS[context.globals?.['designSystem'] === 'sampark' ? 'sampark' : 'mybky'];
      return { colours, colour: colours[1], display: 'system', all: false };
    },
  ),
};

/**
 * Untitled "User settings": a cover photo with the avatar over its edge, the
 * person's numbers, then their details. Email shows when it was verified.
 */
export const UserSettings: Story = {
  render: modal(
    'Edit profile',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="40rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Nilesh Patel" description="&#64;nileshpatel · Shahibaug mandir">
    <span modalHeaderMedia class="baps-modal-cover">
      <img class="baps-modal-media" src="${GALLERY}/galleria6.jpg" alt="" width="592" height="128" />
      <baps-avatar image="${IONI}" shape="circle" size="xl" />
    </span>
  </baps-modal-header>
  <div class="baps-modal-body">
    <dl class="baps-modal-summary">
      <dt>Seva hours this year</dt>
      <dd>312</dd>
      <dt>Events</dt>
      <dd>48</dd>
      <dt>Teams</dt>
      <dd>3</dd>
    </dl>
    <div class="baps-modal-row">
      <div class="baps-modal-field">
        <label for="user-first">First name</label>
        <input id="user-first" autocomplete="given-name" bapsInputText [(ngModel)]="ui.first" />
      </div>
      <div class="baps-modal-field">
        <label for="user-last">Last name</label>
        <input id="user-last" autocomplete="family-name" bapsInputText [(ngModel)]="ui.last" />
      </div>
    </div>
    <div class="baps-modal-field">
      <label for="user-email">Email</label>
      <input id="user-email" type="email" autocomplete="email" aria-describedby="user-email-hint" bapsInputText [(ngModel)]="ui.email" />
      <p id="user-email-hint" class="baps-modal-hint">Verified on 2 January 2026</p>
    </div>
    <div class="baps-modal-field">
      <label for="user-name">Username</label>
      <baps-input-group prefix="seva.baps.org/&#64;">
        <input id="user-name" autocomplete="username" bapsInputText [(ngModel)]="ui.username" />
      </baps-input-group>
    </div>
    <div class="baps-modal-field">
      <label id="user-country-label">Country</label>
      <baps-select ariaLabelledBy="user-country-label" appendTo="body" [filter]="true"
        [options]="['India', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Kenya']" [(ngModel)]="ui.country" />
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Save changes" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    () => ({ first: 'Nilesh', last: 'Patel', email: 'nilesh.patel@example.org', username: 'nileshpatel', country: 'India' }),
  ),
};
