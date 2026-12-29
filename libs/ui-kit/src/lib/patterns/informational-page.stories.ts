import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { BapsActivityFeed } from '../components/activity-feed/activity-feed.component';
import { BapsAvatar } from '../components/avatar/avatar.component';
import { BapsAvatarGroup } from '../components/avatar/avatar-group.component';
import { BapsAvatarLabelGroup } from '../components/avatar-label-group/avatar-label-group.component';
import { BapsBadge } from '../components/badge/badge.component';
import { BapsBreadcrumb } from '../components/breadcrumb/breadcrumb.component';
import { BapsButton } from '../components/button/button.component';
import { BapsCalendar } from '../components/calendar/calendar.component';
import { BapsCard } from '../components/card/card.component';
import { BapsCardHeader } from '../components/card-header/card-header.component';
import { BapsDatepicker } from '../components/datepicker/datepicker.component';
import { BapsEditor } from '../components/editor/editor.component';
import { BapsFeaturedIcon } from '../components/featured-icon/featured-icon.component';
import { BapsFileUpload } from '../components/file-upload/file-upload.component';
import { BapsFileUploadItem } from '../components/file-upload/file-upload-item.component';
import { BapsFilterBar } from '../components/filter-bar/filter-bar.component';
import { BapsIcon } from '../components/icon/icon.component';
import { BapsIconField } from '../components/form-field/icon-field.component';
import { BapsInputIcon } from '../components/form-field/input-icon.component';
import { BapsInputText } from '../components/form-field/directives/input-text.directive';
import { BapsInternalNavbar } from '../components/internal-navbar/internal-navbar.component';
import { BapsMessageComposer } from '../components/messaging/message-composer.component';
import { BapsMessageThread } from '../components/messaging/message-thread.component';
import { BapsMetric } from '../components/metric/metric.component';
import { BapsNavbar } from '../components/navbar/navbar.component';
import { BapsPageHeader } from '../components/page-header/page-header.component';
import { BapsPaginationBar } from '../components/pagination/pagination-bar.component';
import { BapsProgressBar } from '../components/progress-bar/progress-bar.component';
import { BapsSegmented } from '../components/segmented/segmented.component';
import { BapsSelect } from '../components/select/select.component';
import { BapsSidebarCard } from '../components/sidebar-card/sidebar-card.component';
import { BapsTable } from '../components/table/table.component';
import { BapsTableCard } from '../components/table/table-card.component';
import { BapsTag } from '../components/tag/tag.component';
import { BapsTimeline } from '../components/timeline/timeline.component';
import { BapsUtilityButton } from '../components/utility-button/utility-button.component';
import { NAV_ARG_TYPES, shell, shellProps, type AppPageNav } from './app-page-shell';
import { INFORMATIONAL_DATA, INFORMATIONAL_TEMPLATES } from './informational-page.snippets';

/**
 * Informational pages: Untitled UI's "Informational pages 01 and 02", the
 * screens that show records rather than edit settings (history tables, file
 * libraries, directories, calendars, chat, project pages, profiles and an
 * editor). Each story is one page; the nav control switches the 01 frame
 * (sidebar) and the 02 frame (header navigation). Templates and data live in
 * informational-page.snippets.ts so the Show code tabs are the same markup.
 */
const meta: Meta<PageArgs> = {
  title: 'Patterns/Informational pages',
  id: 'patterns-informational-pages',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        SharedModule,
        BapsActivityFeed,
        BapsAvatar,
        BapsAvatarGroup,
        BapsAvatarLabelGroup,
        BapsBadge,
        BapsBreadcrumb,
        BapsButton,
        BapsCalendar,
        BapsCard,
        BapsCardHeader,
        BapsDatepicker,
        BapsEditor,
        BapsFeaturedIcon,
        BapsFileUpload,
        BapsFileUploadItem,
        BapsFilterBar,
        BapsIcon,
        BapsIconField,
        BapsInputIcon,
        BapsInputText,
        BapsInternalNavbar,
        BapsMessageComposer,
        BapsMessageThread,
        BapsMetric,
        BapsNavbar,
        BapsPageHeader,
        BapsPaginationBar,
        BapsProgressBar,
        BapsSegmented,
        BapsSelect,
        BapsSidebarCard,
        BapsTable,
        BapsTableCard,
        BapsTag,
        BapsTimeline,
        BapsUtilityButton,
      ],
    }),
  ],
};

export default meta;

type PageArgs = { nav: AppPageNav };
type PageStory = StoryObj<PageArgs>;

const page = (key: string, active: string): PageStory => ({
  args: { nav: 'sidebar' },
  argTypes: NAV_ARG_TYPES,
  render: (args) => ({
    props: { ...shellProps(args.nav, active), ...INFORMATIONAL_DATA[key] },
    template: shell(INFORMATIONAL_TEMPLATES[key]),
  }),
});

/** Untitled Informational page 01 and 02 (trade history): donation history with metrics, a filter bar, a table card and pagination. */
export const Transactions: PageStory = page('Transactions', 'Donations');

/** Untitled Informational page 03 (project assets): renovation files table, an upload drop zone and files in progress. */
export const ProjectAssets: PageStory = page('ProjectAssets', 'Seva');

/** Untitled Informational page 04 and 05 (orders): status tabs, search and an orders table with row actions. */
export const Orders: PageStory = page('Orders', 'Dashboard');

/** Untitled Informational page 06 (customer overview): member header with avatar, metrics, donations, details and activity. */
export const CustomerOverview: PageStory = page('CustomerOverview', 'Members');

/** Untitled Informational page 07 (directory): member directory with filters and contact actions. */
export const Directory: PageStory = page('Directory', 'Members');

/** Untitled Informational page 08 and 10 (calendar, personal calendar): month view with an upcoming list. */
export const Calendar: PageStory = page('Calendar', 'Sabha');

/** Untitled Informational page 09 (calendar, week): the same calendar in week view. */
export const CalendarWeek: PageStory = page('CalendarWeek', 'Sabha');

/** Untitled Informational page 11 and 12 (messages): conversation list, thread and composer. */
export const Messages: PageStory = page('Messages', 'Messages');

/** Untitled Informational page 13 (project overview): header tabs, progress, team, metrics and a task table. */
export const ProjectOverview: PageStory = page('ProjectOverview', 'Seva');

/** Untitled Informational page 14 (project details): description, activity, files and a details side card. */
export const ProjectDetails: PageStory = page('ProjectDetails', 'Seva');

/** Untitled Informational page 15 (data sources): connected registers with status and sync, plus sources to connect. */
export const DataSources: PageStory = page('DataSources', 'Settings');

/** Untitled Informational page 16 (property search): hall and venue search with filters and a card grid. */
export const VenueSearch: PageStory = page('VenueSearch', 'Sabha');

/** Untitled Informational page 17 and 18 (user profile): banner header, stats, seva history, badges and contact. */
export const UserProfile: PageStory = page('UserProfile', 'Members');

/** Untitled Informational page 19 (content editor): newsletter title and body editor with a settings card. */
export const ContentEditor: PageStory = page('ContentEditor', 'Home');

/** The frame alone, for the "App frame" block on the docs page. A docs page that renders one story twice leaves the second copy without props, so the block gets its own story. */
export const AppFrame: PageStory = { ...page('Transactions', 'Donations'), name: 'App frame' };
