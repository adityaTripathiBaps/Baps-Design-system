import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { FormsModule } from '@angular/forms';
import { BapsDrawer } from '../../components/drawer/drawer.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsAvatarLabelGroup } from '../../components/avatar-label-group/avatar-label-group.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';
import { BapsTextarea } from '../../components/form-field/directives/textarea.directive';
import { BapsSelect } from '../../components/select/select.component';
import { BapsTag } from '../../components/tag/tag.component';
import { BapsDivider } from '../../components/divider/divider.component';
import { BapsBadge } from '../../components/badge/badge.component';
import { BapsActivityFeed } from '../../components/activity-feed/activity-feed.component';
import { BapsMessageComposer } from '../../components/messaging/message-composer.component';
import { BapsCreditCard } from '../../components/credit-card/credit-card.component';
import { BapsCheckboxCard } from '../../components/checkbox-card/checkbox-card.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsDatepicker } from '../../components/datepicker/datepicker.component';
import { BapsEmptyState } from '../../components/empty-state/empty-state.component';
import { BapsFilterRows } from '../../components/filter-bar/filter-rows.component';
import { BapsFileUpload } from '../../components/file-upload/file-upload.component';
import { BapsFileUploadItem } from '../../components/file-upload/file-upload-item.component';
import { BapsProgressBar } from '../../components/progress-bar/progress-bar.component';
import { BapsToggleSwitch } from '../../components/toggle-switch/toggle-switch.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsIcon } from '../../components/icon/icon.component';
import { slideoutSnippets, type SlideoutKey } from './slideouts.snippets';

/**
 * Slideout menus — every Untitled UI slideout-menu use case, composed from
 * `baps-drawer` and existing kit parts. No new component: the panel, header,
 * close button, focus trap and Escape are the drawer's; the content is
 * ordinary kit markup.
 *
 * Each story renders its `primeng` snippet verbatim, so Show code is exactly
 * what the canvas draws. All stories start closed: PrimeNG appends the mask
 * to <body>, and an open drawer on this shared docs page would dim all of it
 * (drawer.stories.ts documents the same trade).
 */
const meta: Meta = {
  title: 'Patterns/Slideout menus',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsDrawer,
        BapsButton,
        BapsAvatarLabelGroup,
        BapsInputText,
        BapsTextarea,
        BapsSelect,
        BapsTag,
        BapsDivider,
        BapsBadge,
        BapsActivityFeed,
        BapsMessageComposer,
        BapsCreditCard,
        BapsCheckboxCard,
        BapsCheckbox,
        BapsDatepicker,
        BapsEmptyState,
        BapsFilterRows,
        BapsFileUpload,
        BapsFileUploadItem,
        BapsProgressBar,
        BapsToggleSwitch,
        BapsFeaturedIcon,
        BapsIcon,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/**
 * One closed drawer and its trigger. The template only ever writes `visible`
 * itself (`[(visible)]`, `visible = true`), so a plain prop is enough, as in
 * drawer.stories.ts.
 */
const slideout = (key: SlideoutKey): Story => ({
  render: () => ({
    props: { visible: false },
    template: slideoutSnippets[key].primeng,
  }),
});

/** The bare anatomy: title, one supporting line, content, footer actions. */
export const Placeholder = slideout('Placeholder');
/** Edit your own profile: avatar, four fields, Cancel / Save changes. */
export const UserSettings = slideout('UserSettings');
/** Read-only view of one volunteer, with the two actions a coordinator takes. */
export const UserProfile = slideout('UserProfile');
/** The inbox: search over one row per conversation, unread count on the right. */
export const Messages = slideout('Messages');
/** One conversation, the composer pinned in the footer. */
export const MessageChat = slideout('MessageChat');
/** Pick how a recurring donation is paid: the card on file, UPI or net banking. */
export const PaymentMethod = slideout('PaymentMethod');
/** Enter a new card. Autocomplete tokens on every field, so the browser can fill it. */
export const PaymentDetails = slideout('PaymentDetails');
/** Choose a recurring contribution; the radio card names the amount and what it does. */
export const Plan = slideout('Plan');
/** Invite by email and see who is on the team, with each person's role. */
export const TeamMembers = slideout('TeamMembers');
/** Grouped checkboxes, a select and a date range. Clear all / Apply. */
export const Filters = slideout('Filters');
/** Advanced filters before any condition exists: an empty state that offers the first one. */
export const FiltersAdvancedEmpty = slideout('FiltersAdvancedEmpty');
/** Advanced filters with two conditions in place, built on `baps-filter-rows`. */
export const FiltersAdvancedActive = slideout('FiltersAdvancedActive');
/** Drop zone and the queue under it: done, uploading and failed. */
export const FileUpload = slideout('FileUpload');
/** Tick the labels that apply to a record, or create a new one. */
export const Labels = slideout('Labels');
/** One event at a glance: status, date, lead, progress and recent activity. */
export const ProjectDetails = slideout('ProjectDetails');
/** Channel grid: one row per kind of update, one checkbox per channel. */
export const NotificationSettingsCheckbox = slideout('NotificationSettingsCheckbox');
/** One switch per kind of update, each with a line on what it sends. */
export const NotificationSettingsToggle = slideout('NotificationSettingsToggle');
/** The notification feed, with Mark all as read in the header row. */
export const Notifications = slideout('Notifications');
/** Line items, total and where to collect, before the order is placed. */
export const OrderSummary = slideout('OrderSummary');
/** When, where and who, with the RSVP in the footer. */
export const CalendarEvent = slideout('CalendarEvent');
/** The assistant on first open: what it can answer, three starter questions. */
export const AssistantIntro = slideout('AssistantIntro');
/** The assistant mid-conversation. */
export const AssistantMessage = slideout('AssistantMessage');
/** A link to copy, an invite field, and who already has access. */
export const ShareProject = slideout('ShareProject');
/** The new-record form: name, date, times, venue, description, registration switch. */
export const CreateEvent = slideout('CreateEvent');
/** One connected service: status, what it syncs, and Disconnect. */
export const Integration = slideout('Integration');

/** Opens from its trigger, and the footer's Cancel closes it. */
export const OpenCancelInteraction: Story = {
  ...slideout('UserSettings'),
  name: 'Interaction — open, then Cancel closes',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: 'Edit profile' }));
    const panel = await waitFor(() => page.getByRole('complementary'), { timeout: 8000 });
    await expect(within(panel).getByLabelText('Full name')).toHaveValue('Nilesh Patel');

    await userEvent.click(within(panel).getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(page.queryByRole('complementary')).not.toBeInTheDocument(), {
      timeout: 8000,
    });
  },
};
