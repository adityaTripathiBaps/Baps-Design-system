import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { BapsAvatar } from '../components/avatar/avatar.component';
import { BapsAvatarLabelGroup } from '../components/avatar-label-group/avatar-label-group.component';
import { BapsButton } from '../components/button/button.component';
import { BapsCard } from '../components/card/card.component';
import { BapsCardHeader } from '../components/card-header/card-header.component';
import { BapsCheckbox } from '../components/checkbox/checkbox.component';
import { BapsCheckboxCard } from '../components/checkbox-card/checkbox-card.component';
import { BapsCreditCard } from '../components/credit-card/credit-card.component';
import { BapsEditor } from '../components/editor/editor.component';
import { BapsFeaturedIcon } from '../components/featured-icon/featured-icon.component';
import { BapsFileUpload } from '../components/file-upload/file-upload.component';
import { BapsIcon } from '../components/icon/icon.component';
import { BapsIconField } from '../components/form-field/icon-field.component';
import { BapsInputIcon } from '../components/form-field/input-icon.component';
import { BapsInputText } from '../components/form-field/directives/input-text.directive';
import { BapsTextarea } from '../components/form-field/directives/textarea.directive';
import { BapsInternalNavbar } from '../components/internal-navbar/internal-navbar.component';
import { BapsNavbar } from '../components/navbar/navbar.component';
import { BapsPageHeader } from '../components/page-header/page-header.component';
import { BapsPassword } from '../components/password/password.component';
import { BapsProgressBar } from '../components/progress-bar/progress-bar.component';
import { BapsSectionHeader } from '../components/section-header/section-header.component';
import { BapsSegmented } from '../components/segmented/segmented.component';
import { BapsSelect } from '../components/select/select.component';
import { BapsSidebarCard } from '../components/sidebar-card/sidebar-card.component';
import { BapsTable } from '../components/table/table.component';
import { BapsTableCard } from '../components/table/table-card.component';
import { BapsTag } from '../components/tag/tag.component';
import { BapsToggleSwitch } from '../components/toggle-switch/toggle-switch.component';
import { BapsUtilityButton } from '../components/utility-button/utility-button.component';
import { NAV_ARG_TYPES, shell, shellProps, type AppPageNav } from './app-page-shell';
import { SETTINGS_DATA, SETTINGS_TEMPLATES } from './settings-page.snippets';

/**
 * Settings pages: Untitled UI "Settings pages 01/02" (21 pages) rebuilt from
 * kit parts. Every page shares a "Settings" page header with the section
 * switch (`baps-segmented variant="tabs"`, see the snippets file for why not
 * p-tabs), section headers with Cancel / Save, and label-left /
 * control-right form rows (`app-form-row`). The nav control switches the 01
 * frame (sidebar) and the 02 frame (header navigation).
 */
const meta: Meta = {
  title: 'Patterns/Settings pages',
  id: 'patterns-settings-pages',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        SharedModule,
        BapsAvatar,
        BapsAvatarLabelGroup,
        BapsButton,
        BapsCard,
        BapsCardHeader,
        BapsCheckbox,
        BapsCheckboxCard,
        BapsCreditCard,
        BapsEditor,
        BapsFeaturedIcon,
        BapsFileUpload,
        BapsIcon,
        BapsIconField,
        BapsInputIcon,
        BapsInputText,
        BapsTextarea,
        BapsInternalNavbar,
        BapsNavbar,
        BapsPageHeader,
        BapsPassword,
        BapsProgressBar,
        BapsSectionHeader,
        BapsSegmented,
        BapsSelect,
        BapsSidebarCard,
        BapsTable,
        BapsTableCard,
        BapsTag,
        BapsToggleSwitch,
        BapsUtilityButton,
      ],
    }),
  ],
};
export default meta;

type PageArgs = { nav: AppPageNav };
type PageStory = StoryObj<PageArgs>;

const page = (key: string, active = 'Settings'): PageStory => ({
  args: { nav: 'sidebar' },
  argTypes: NAV_ARG_TYPES,
  render: (args) => ({
    props: { ...shellProps(args.nav, active), ...SETTINGS_DATA[key] },
    template: shell(SETTINGS_TEMPLATES[key]),
  }),
});

/** Untitled Settings 01, 02 and 03 (my details): name, email, photo upload, role, country, timezone, bio editor with a character limit and a portfolio link. 02 and 03 differ in layout only; the card layout is ProfileCard. */
export const Profile: PageStory = page('Profile');

/** Untitled Settings 02 and 03, card layout: banner page header with an avatar, then the public profile in a card with a textarea bio and visibility toggles. */
export const ProfileCard: PageStory = page('ProfileCard');

/** Untitled Settings 04 (company profile), read as a mandir profile: public name, website, logo upload, brand colour swatches and an about text. */
export const CompanyProfile: PageStory = page('CompanyProfile');

/** Untitled Settings 05 (password): current, new and confirm with show/hide, strength meter on the new one and the rules as a hint. */
export const Password: PageStory = page('Password');

/** Untitled Settings 06 (appearance): brand colour, light / dark / system as radio cards, language and sidebar style. */
export const Appearance: PageStory = page('Appearance');

/** Untitled Settings 07, 08 and 10 (team): invite by email with a role per row and Add another, a team members table card and an admin users table card. */
export const Team: PageStory = page('Team');

/** Untitled Settings 09 (team members): a searchable directory of member cards. */
export const TeamMembers: PageStory = page('TeamMembers');

/** Untitled Settings 11, 12 and 15 (billing), read as seva plan and donations: plan radio cards, payment method radio cards and the receipt email. */
export const Billing: PageStory = page('Billing');

/** Untitled Settings 13, 14 and 16 (billing history): current plan card with progress, the card on file and a receipts table with status tags and downloads. */
export const BillingHistory: PageStory = page('BillingHistory');

/** Untitled Settings 17, 18 and 19 (notifications): push / email / SMS switches per topic, and an email digest checkbox group. */
export const Notifications: PageStory = page('Notifications');

/** Untitled Settings 20 and 21 (integrations): a grid of integration cards with a featured icon, an on/off switch named by the card title and a View integration link. */
export const Integrations: PageStory = page('Integrations');

/** The frame alone, for the "App frame" block on the docs page. A docs page that renders one story twice leaves the second copy without props, so the block gets its own story. */
export const AppFrame: PageStory = { ...page('Profile'), name: 'App frame' };
