/**
 * Settings page examples: data, Angular templates and React snippets.
 *
 * One source per page, as the dashboard examples: the stories render
 * SETTINGS_TEMPLATES inside `shell()` with SETTINGS_DATA as props, and the
 * Angular snippet is the same template with the data as a component.ts
 * comment. React snippets are written by hand against the same data and
 * type-checked as .tsx (see "How these were checked" on the docs page).
 *
 * Untitled UI "Settings pages 01/02" (21 pages) map to the stories below; the
 * mapping is in each story's doc comment and on the docs page.
 *
 * The settings tabs are `baps-segmented variant="tabs"`, not `p-tabs`: each
 * story shows one settings page, so there are no tab panels to point at, and
 * a tablist whose tabs control nothing is a false promise to a screen reader.
 * Segmented is a labelled group of pressed buttons, which is what this is. In
 * an app where each tab is a route, use links (a nav) instead.
 */
import type { SnippetSet } from '../docs/snippet-setup';
import { dataComment } from './app-page-shell';

const TABS = ['My details', 'Profile', 'Password', 'Team', 'Billing', 'Notifications', 'Integrations', 'Appearance'];
const COUNTRIES = ['India', 'United Kingdom', 'United States', 'Canada', 'Australia'];
const TIMEZONES = [
  'India Standard Time (UTC+05:30)',
  'Greenwich Mean Time (UTC+00:00)',
  'Eastern Time (UTC-05:00)',
  'Central Time (UTC-06:00)',
];
const SWATCHES = [
  { value: 'brand', label: 'Brand', color: 'var(--p-primary-500)' },
  { value: 'clay', label: 'Clay', color: 'var(--color-accent-clay-600)' },
  { value: 'indigo', label: 'Indigo', color: 'var(--color-accent-indigo-600)' },
  { value: 'sage', label: 'Sage', color: 'var(--color-accent-sage-600)' },
  { value: 'slate', label: 'Slate', color: 'var(--color-accent-slate-600)' },
];
const MEMBERS = [
  { name: 'Nilesh Patel', email: 'nilesh@example.org', initials: 'NP', role: 'Admin', added: '12 Jan 2026', active: '22 Dec 2026' },
  { name: 'Anjali Shah', email: 'anjali@example.org', initials: 'AS', role: 'Admin', added: '3 Feb 2026', active: '22 Dec 2026' },
  { name: 'Hiren Patel', email: 'hiren@example.org', initials: 'HP', role: 'Editor', added: '18 Mar 2026', active: '21 Dec 2026' },
  { name: 'Meera Joshi', email: 'meera@example.org', initials: 'MJ', role: 'Editor', added: '9 May 2026', active: '19 Dec 2026' },
  { name: 'Rakesh Desai', email: 'rakesh@example.org', initials: 'RD', role: 'Viewer', added: '27 Jul 2026', active: '14 Dec 2026' },
];

export const SETTINGS_DATA: Record<string, Record<string, unknown>> = {
  Profile: { tabs: TABS, countries: COUNTRIES, timezones: TIMEZONES },
  ProfileCard: { tabs: TABS },
  CompanyProfile: { tabs: TABS, swatches: SWATCHES },
  Password: { tabs: TABS },
  Appearance: {
    tabs: TABS,
    swatches: SWATCHES,
    themes: [
      { value: 'system', label: 'System preference', icon: 'monitor' },
      { value: 'light', label: 'Light mode', icon: 'sun' },
      { value: 'dark', label: 'Dark mode', icon: 'stars' },
    ],
    languages: ['English (UK)', 'English (US)', 'Gujarati', 'Hindi'],
  },
  Team: {
    tabs: TABS,
    roles: ['Admin', 'Editor', 'Viewer'],
    members: MEMBERS,
    admins: MEMBERS.filter((m) => m.role === 'Admin'),
  },
  TeamMembers: {
    tabs: TABS,
    members: [
      { name: 'Nilesh Patel', initials: 'NP', role: 'Yuva sabha coordinator', mandir: 'Robbinsville' },
      { name: 'Anjali Shah', initials: 'AS', role: 'Mahila sabha lead', mandir: 'Toronto' },
      { name: 'Hiren Patel', initials: 'HP', role: 'Kitchen seva', mandir: 'Robbinsville' },
      { name: 'Meera Joshi', initials: 'MJ', role: 'Welcome desk', mandir: 'Chicago' },
      { name: 'Rakesh Desai', initials: 'RD', role: 'Parking seva', mandir: 'Houston' },
      { name: 'Kiran Mehta', initials: 'KM', role: 'Bal sabha teacher', mandir: 'Atlanta' },
    ],
  },
  Billing: {
    tabs: TABS,
    plans: [
      { value: 'monthly', label: 'Monthly seva', price: '₹ 501 per month', hint: 'A regular gift towards mandir upkeep and sabha costs.' },
      { value: 'family', label: 'Family seva', price: '₹ 1,100 per month', hint: 'For a whole household. Includes festival mahaprasad passes.' },
      { value: 'patron', label: 'Patron', price: '₹ 2,100 per month', hint: 'Supports youth camps and the seva volunteer fund.' },
    ],
    cards: [
      { value: 'visa', label: 'Visa ending in 1234', hint: 'Expiry 06/2028' },
      { value: 'mastercard', label: 'Mastercard ending in 5678', hint: 'Expiry 11/2027' },
    ],
  },
  BillingHistory: {
    tabs: TABS,
    receipts: [
      { id: 'Receipt #0012', date: '22 Dec 2026', plan: 'Monthly seva', amount: '₹ 501', status: 'Paid' },
      { id: 'Receipt #0011', date: '22 Nov 2026', plan: 'Monthly seva', amount: '₹ 501', status: 'Paid' },
      { id: 'Receipt #0010', date: '8 Nov 2026', plan: 'Diwali donation', amount: '₹ 2,100', status: 'Paid' },
      { id: 'Receipt #0009', date: '22 Oct 2026', plan: 'Monthly seva', amount: '₹ 501', status: 'Refunded' },
      { id: 'Receipt #0008', date: '22 Sep 2026', plan: 'Monthly seva', amount: '₹ 501', status: 'Paid' },
    ],
  },
  Notifications: {
    tabs: TABS,
    topics: [
      { id: 'sabha', label: 'Sabha reminders', hint: 'The day before and an hour before each sabha you registered for.', push: true, email: true, sms: false },
      { id: 'rota', label: 'Seva rota changes', hint: 'When your shift moves or a coordinator assigns you new seva.', push: true, email: true, sms: true },
      { id: 'receipts', label: 'Donation receipts', hint: 'A receipt for every gift, for your tax records.', push: false, email: true, sms: false },
      { id: 'mentions', label: 'Mentions', hint: 'When someone mentions you in a seva group message.', push: true, email: false, sms: false },
    ],
    digests: [
      { id: 'weekly', label: 'Weekly summary', hint: 'Sabhas and seva for the coming week, every Saturday.', checked: true },
      { id: 'festivals', label: 'Festival news', hint: 'Dates and registration for upcoming festivals.', checked: true },
      { id: 'newsletter', label: 'Mandir newsletter', hint: 'News from your mandir, once a month.', checked: false },
    ],
  },
  Integrations: {
    tabs: TABS,
    integrations: [
      { id: 'calendar', name: 'Google Calendar', icon: 'calendar', description: 'Add the sabhas you register for to your calendar.', enabled: true },
      { id: 'whatsapp', name: 'WhatsApp', icon: 'chat', description: 'Seva rota reminders and group updates by message.', enabled: true },
      { id: 'mailchimp', name: 'Mailchimp', icon: 'icon-mail', description: 'Sync newsletter sign-ups with your mailing list.', enabled: false },
      { id: 'razorpay', name: 'Razorpay', icon: 'wallet-money', description: 'Take online donations and issue receipts.', enabled: true },
      { id: 'zoom', name: 'Zoom', icon: 'videocamera', description: 'Stream sabhas for members who cannot attend.', enabled: false },
      { id: 'slack', name: 'Slack', icon: 'hashtag-chat', description: 'Post new volunteer sign-ups to a coordinators channel.', enabled: false },
    ],
  },
};

/* ── Shared pieces ──────────────────────────────────────────────────────── */

const ngHeader = (active: string) => `
    <baps-page-header title="Settings">
      <baps-segmented pageHeaderTabs variant="tabs" ariaLabel="Settings sections" [options]="tabs" [allowEmpty]="false" [ngModel]="'${active}'" />
    </baps-page-header>`;

const ngSection = (title: string, description: string) => `
      <baps-section-header title="${title}" description="${description}" [divider]="true">
        <baps-button sectionHeaderActions label="Cancel" severity="secondary" [outlined]="true" />
        <baps-button sectionHeaderActions label="Save" />
      </baps-section-header>`;

const FULL = `[style]="{ width: '100%' }"`;

export const SETTINGS_TEMPLATES: Record<string, string> = {
  Profile: `${ngHeader('My details')}
    <section>${ngSection('Personal info', 'Update your photo and personal details here.')}
      <div class="app-form-row">
        <div><span class="app-label" id="name-label">Name</span></div>
        <div class="app-row" role="group" aria-labelledby="name-label">
          <input bapsInputText class="app-grow" aria-label="First name" value="Nilesh" autocomplete="given-name" />
          <input bapsInputText class="app-grow" aria-label="Last name" value="Patel" autocomplete="family-name" />
        </div>
      </div>
      <div class="app-form-row">
        <div><label for="profile-email">Email address</label></div>
        <baps-iconfield>
          <baps-inputicon><baps-icon name="icon-mail" [size]="16" /></baps-inputicon>
          <input bapsInputText id="profile-email" type="email" value="nilesh@example.org" autocomplete="email" [fluid]="true" />
        </baps-iconfield>
      </div>
      <div class="app-form-row">
        <div><span class="app-label">Your photo</span><span class="app-muted">Shown on your profile and next to your seva sign-ups.</span></div>
        <div class="app-row" style="align-items: flex-start">
          <baps-avatar size="xl" label="NP" />
          <baps-file-upload class="app-grow" accept="image/png, image/jpeg" buttonLabel="Upload photo" description="PNG or JPG, up to 2 MB." />
        </div>
      </div>
      <div class="app-form-row">
        <div><label for="profile-role">Role</label></div>
        <input bapsInputText id="profile-role" value="Yuva sabha coordinator" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label id="country-label" for="profile-country">Country</label></div>
        <baps-select inputId="profile-country" ariaLabelledBy="country-label" [options]="countries" [ngModel]="'India'" ${FULL} />
      </div>
      <div class="app-form-row">
        <div><label id="timezone-label" for="profile-timezone">Timezone</label></div>
        <baps-select inputId="profile-timezone" ariaLabelledBy="timezone-label" [options]="timezones" [ngModel]="timezones[0]" ${FULL} />
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="bio-label">Bio</span><span class="app-muted">Write a short introduction.</span></div>
        <baps-editor ariaLabelledBy="bio-label" toolbar="compact" [characterLimit]="275" [ngModel]="'I coordinate the Robbinsville yuva sabha and help plan seva for festivals.'" />
      </div>
      <div class="app-form-row">
        <div><label for="profile-website">Portfolio</label><span class="app-muted">A link to your work or a seva project.</span></div>
        <baps-iconfield>
          <baps-inputicon><baps-icon name="link" [size]="16" /></baps-inputicon>
          <input bapsInputText id="profile-website" type="url" value="https://example.org/nilesh" [fluid]="true" />
        </baps-iconfield>
      </div>
    </section>`,

  ProfileCard: `
    <baps-page-header title="Nilesh Patel" description="Yuva sabha coordinator, Robbinsville mandir." [banner]="true" avatarLabel="NP">
      <baps-button pageHeaderActions label="View profile" severity="secondary" [outlined]="true" />
      <baps-segmented pageHeaderTabs variant="tabs" ariaLabel="Settings sections" [options]="tabs" [allowEmpty]="false" [ngModel]="'Profile'" />
    </baps-page-header>
    <baps-card>
      <baps-card-header title="Public profile" description="What other members see when they open your profile." />
      <div class="app-form-row">
        <div><label for="card-username">Username</label></div>
        <input bapsInputText id="card-username" value="nilesh.patel" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label for="card-headline">Headline</label></div>
        <input bapsInputText id="card-headline" value="Yuva sabha coordinator" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label for="card-bio">Bio</label><span class="app-muted" id="card-bio-hint">275 characters at most.</span></div>
        <textarea bapsTextarea id="card-bio" rows="4" maxlength="275" aria-describedby="card-bio-hint">I coordinate the Robbinsville yuva sabha and help plan seva for festivals.</textarea>
      </div>
      <div class="app-form-row">
        <div><span class="app-label">Show on profile</span></div>
        <div class="app-stack" style="gap: var(--space-3)">
          <baps-toggleswitch label="Seva history" [ngModel]="true" />
          <baps-toggleswitch label="Mandir" [ngModel]="true" />
          <baps-toggleswitch label="Email address" [ngModel]="false" />
        </div>
      </div>
      <div class="app-row" style="justify-content: flex-end; padding-top: var(--space-5)">
        <baps-button label="Cancel" severity="secondary" [outlined]="true" />
        <baps-button label="Save" />
      </div>
    </baps-card>`,

  CompanyProfile: `${ngHeader('Profile')}
    <section>${ngSection('Mandir profile', 'How your mandir appears on event pages and donation receipts.')}
      <div class="app-form-row">
        <div><label for="mandir-name">Public name</label><span class="app-muted">Shown on receipts and the events page.</span></div>
        <input bapsInputText id="mandir-name" value="BAPS Shri Swaminarayan Mandir, Robbinsville" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label for="mandir-website">Website</label></div>
        <baps-iconfield>
          <baps-inputicon><baps-icon name="link" [size]="16" /></baps-inputicon>
          <input bapsInputText id="mandir-website" type="url" value="https://example.org/robbinsville" [fluid]="true" />
        </baps-iconfield>
      </div>
      <div class="app-form-row">
        <div><span class="app-label">Logo</span><span class="app-muted">Square, at least 400 by 400 pixels.</span></div>
        <div class="app-row" style="align-items: flex-start">
          <baps-avatar size="xl" shape="square" label="RM" />
          <baps-file-upload class="app-grow" accept="image/png, image/svg+xml" buttonLabel="Upload logo" description="SVG or PNG, up to 2 MB." />
        </div>
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="mandir-colour-label">Brand colour</span><span class="app-muted">Used for buttons and links on your event pages.</span></div>
        <div class="app-row" role="radiogroup" aria-labelledby="mandir-colour-label">
          @for (s of swatches; track s.value) {
            <baps-checkbox-card type="radio" name="mandir-colour" [value]="s.value" [label]="s.label" [checked]="s.value === 'brand'">
              <span bapsCardMedia aria-hidden="true" style="display: block; width: var(--space-6); height: var(--space-6); border-radius: var(--p-border-radius-md)" [style.background]="s.color"></span>
            </baps-checkbox-card>
          }
        </div>
      </div>
      <div class="app-form-row">
        <div><label for="mandir-about">About</label><span class="app-muted" id="mandir-about-hint">A sentence or two for the events page.</span></div>
        <textarea bapsTextarea id="mandir-about" rows="4" aria-describedby="mandir-about-hint">Weekly sabhas, festivals and seva for families across central New Jersey.</textarea>
      </div>
    </section>`,

  Password: `${ngHeader('Password')}
    <section>${ngSection('Password', 'Enter your current password to set a new one.')}
      <div class="app-form-row">
        <div><label for="password-current">Current password</label></div>
        <baps-password inputId="password-current" [feedback]="false" [toggleMask]="true" autocomplete="current-password" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label for="password-new">New password</label><span class="app-muted" id="password-rules">At least 8 characters, with one capital letter and one number.</span></div>
        <baps-password inputId="password-new" [toggleMask]="true" autocomplete="new-password" [fluid]="true" />
      </div>
      <div class="app-form-row">
        <div><label for="password-confirm">Confirm new password</label></div>
        <baps-password inputId="password-confirm" [feedback]="false" [toggleMask]="true" autocomplete="new-password" [fluid]="true" />
      </div>
    </section>`,

  Appearance: `${ngHeader('Appearance')}
    <section>${ngSection('Appearance', 'Change how the app looks and feels on this device.')}
      <div class="app-form-row">
        <div><span class="app-label" id="brand-colour-label">Brand colour</span><span class="app-muted">The accent for buttons, links and charts.</span></div>
        <div class="app-row" role="radiogroup" aria-labelledby="brand-colour-label">
          @for (s of swatches; track s.value) {
            <baps-checkbox-card type="radio" name="brand-colour" [value]="s.value" [label]="s.label" [checked]="s.value === 'brand'">
              <span bapsCardMedia aria-hidden="true" style="display: block; width: var(--space-6); height: var(--space-6); border-radius: var(--p-border-radius-md)" [style.background]="s.color"></span>
            </baps-checkbox-card>
          }
        </div>
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="theme-label">Interface theme</span><span class="app-muted">Pick a theme, or follow your device.</span></div>
        <div class="app-grid" role="radiogroup" aria-labelledby="theme-label">
          @for (t of themes; track t.value) {
            <baps-checkbox-card type="radio" size="md" indicator="trailing" name="theme" [value]="t.value" [label]="t.label" [icon]="t.icon" [checked]="t.value === 'system'" />
          }
        </div>
      </div>
      <div class="app-form-row">
        <div><label id="language-label" for="appearance-language">Language</label></div>
        <baps-select inputId="appearance-language" ariaLabelledBy="language-label" [options]="languages" [ngModel]="'English (UK)'" ${FULL} />
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="sidebar-label">Sidebar</span><span class="app-muted">How the main navigation sits on wide screens.</span></div>
        <div class="app-grid" role="radiogroup" aria-labelledby="sidebar-label">
          <baps-checkbox-card type="radio" size="md" indicator="trailing" name="sidebar" value="expanded" label="Expanded" hint="Icons and labels." icon="show-sidebar" [checked]="true" />
          <baps-checkbox-card type="radio" size="md" indicator="trailing" name="sidebar" value="collapsed" label="Collapsed" hint="Icons only, labels on hover." icon="hide-sidebar" />
        </div>
      </div>
    </section>`,

  Team: `${ngHeader('Team')}
    <section>${ngSection('Invite team members', 'Give volunteers access to manage sabhas and seva.')}
      <div class="app-form-row">
        <div><span class="app-label">Email addresses</span><span class="app-muted">Each person gets an invite to join.</span></div>
        <div class="app-stack" style="gap: var(--space-3)">
          <div class="app-row">
            <input bapsInputText class="app-grow" type="email" aria-label="Email address 1" placeholder="name@example.org" />
            <baps-select ariaLabel="Role for email address 1" [options]="roles" [ngModel]="'Editor'" />
          </div>
          <div class="app-row">
            <input bapsInputText class="app-grow" type="email" aria-label="Email address 2" placeholder="name@example.org" />
            <baps-select ariaLabel="Role for email address 2" [options]="roles" [ngModel]="'Viewer'" />
          </div>
          <div class="app-row">
            <baps-button label="Add another" icon="plus" [text]="true" />
            <span class="app-grow"></span>
            <baps-button label="Send invites" icon="icon-mail" />
          </div>
        </div>
      </div>
    </section>
    <baps-table-card title="Team members" description="Everyone who can manage this mandir's sabha and seva records.">
      <baps-tag bapsTableCardBadge value="5 members" severity="secondary" [rounded]="true" />
      <baps-button bapsTableCardActions label="Download CSV" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-table [value]="members">
        <ng-template pTemplate="header">
          <tr><th>Name</th><th>Role</th><th>Date added</th><th>Last active</th><th>Actions</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td><baps-avatar-label-group size="sm" [name]="row.name" [supportingText]="row.email" [label]="row.initials" /></td>
            <td><baps-tag [value]="row.role" [severity]="row.role === 'Admin' ? 'primary' : 'secondary'" [rounded]="true" /></td>
            <td>{{ row.added }}</td>
            <td>{{ row.active }}</td>
            <td>
              <div class="app-row">
                <baps-button icon="edit" severity="secondary" [text]="true" [ariaLabel]="'Edit ' + row.name" />
                <baps-button icon="trash" severity="secondary" [text]="true" [ariaLabel]="'Remove ' + row.name" />
              </div>
            </td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>
    <baps-table-card title="Admin users" description="Admins can change billing, invite members and remove them." size="sm">
      <baps-button bapsTableCardActions label="Add admin" icon="plus" />
      <baps-table [value]="admins">
        <ng-template pTemplate="header">
          <tr><th>Name</th><th>Date added</th><th>Last active</th><th>Actions</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td><baps-avatar-label-group size="sm" [name]="row.name" [supportingText]="row.email" [label]="row.initials" /></td>
            <td>{{ row.added }}</td>
            <td>{{ row.active }}</td>
            <td><baps-button label="Remove" severity="secondary" [text]="true" [ariaLabel]="'Remove ' + row.name + ' as admin'" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  TeamMembers: `${ngHeader('Team')}
    <baps-section-header title="Team members" description="Volunteers with access to this mandir." [divider]="true">
      <input sectionHeaderSearch bapsInputText type="search" placeholder="Search members" aria-label="Search members" />
      <baps-button sectionHeaderActions label="Invite" icon="user-plus" />
    </baps-section-header>
    <ul class="app-grid" style="list-style: none; margin: 0; padding: 0">
      @for (m of members; track m.name) {
        <li>
          <baps-card>
            <div class="app-stack" style="align-items: center; text-align: center; gap: var(--space-3)">
              <baps-avatar size="xl" [label]="m.initials" />
              <div>
                <div class="app-label">{{ m.name }}</div>
                <div class="app-muted">{{ m.role }}</div>
              </div>
              <baps-tag [value]="m.mandir" severity="secondary" [rounded]="true" />
              <div class="app-row">
                <baps-button label="Message" icon="chat" severity="secondary" [outlined]="true" [ariaLabel]="'Message ' + m.name" />
                <baps-button label="View profile" severity="secondary" [text]="true" [ariaLabel]="'View profile of ' + m.name" />
              </div>
            </div>
          </baps-card>
        </li>
      }
    </ul>`,

  Billing: `${ngHeader('Billing')}
    <section>${ngSection('Seva plan', 'Your regular gift. Change it or stop it at any time.')}
      <div class="app-form-row">
        <div><span class="app-label" id="plan-label">Current plan</span><span class="app-muted">Billed on the 22nd of each month.</span></div>
        <div class="app-stack" role="radiogroup" aria-labelledby="plan-label" style="gap: var(--space-3)">
          @for (p of plans; track p.value) {
            <baps-checkbox-card type="radio" size="md" indicator="trailing" name="plan" icon="hand-heart" [value]="p.value" [label]="p.label" [labelMeta]="p.price" [hint]="p.hint" [checked]="p.value === 'monthly'" />
          }
        </div>
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="card-label">Payment method</span><span class="app-muted">The card your seva plan is charged to.</span></div>
        <div class="app-stack" style="gap: var(--space-3)">
          <div class="app-stack" role="radiogroup" aria-labelledby="card-label" style="gap: var(--space-3)">
            @for (c of cards; track c.value) {
              <baps-checkbox-card type="radio" indicator="trailing" name="card" icon="card-send" [value]="c.value" [label]="c.label" [hint]="c.hint" [checked]="c.value === 'visa'" />
            }
          </div>
          <div><baps-button label="Add payment method" icon="plus" [text]="true" /></div>
        </div>
      </div>
      <div class="app-form-row">
        <div><span class="app-label" id="contact-label">Receipt email</span><span class="app-muted">Where we send donation receipts.</span></div>
        <div class="app-stack" role="radiogroup" aria-labelledby="contact-label" style="gap: var(--space-3)">
          <baps-checkbox-card type="radio" name="contact" value="account" label="Send to my account email" hint="nilesh@example.org" [checked]="true" />
          <baps-checkbox-card type="radio" name="contact" value="other" label="Send to another email" />
          <input bapsInputText type="email" aria-label="Another email for receipts" placeholder="accounts@example.org" [fluid]="true" />
        </div>
      </div>
    </section>`,

  BillingHistory: `${ngHeader('Billing')}
    <div class="app-grid">
      <baps-card>
        <baps-card-header title="Monthly seva" description="Your regular gift, renews 22 Jan 2027." [divider]="false">
          <baps-tag cardHeaderBadge value="Active" severity="success" [rounded]="true" />
        </baps-card-header>
        <div class="app-stack" style="gap: var(--space-4)">
          <div><span class="app-figure">₹ 501</span> <span class="app-muted">per month</span></div>
          <baps-progressbar [value]="92" label="11 of 12 months given this year" ariaLabel="Months given this year" />
          <div class="app-row"><span class="app-grow"></span><baps-button label="Change plan" icon="arrow-right-up" iconPos="right" severity="secondary" [outlined]="true" /></div>
        </div>
      </baps-card>
      <baps-card>
        <baps-card-header title="Payment method" description="Charged on the 22nd of each month." [divider]="false" />
        <div class="app-row" style="align-items: flex-end">
          <baps-credit-card company="Visa" cardNumber="•••• •••• •••• 1234" cardHolder="Nilesh Patel" cardExpiration="06/28" [width]="240" ariaLabel="Visa card ending in 1234, expires June 2028" />
          <span class="app-grow"></span>
          <baps-button label="Change" severity="secondary" [outlined]="true" />
        </div>
      </baps-card>
    </div>
    <baps-table-card title="Donation receipts" description="Download a receipt for your tax records.">
      <baps-button bapsTableCardActions label="Download all" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-table [value]="receipts">
        <ng-template pTemplate="header">
          <tr><th>Receipt</th><th>Date</th><th>Plan</th><th>Amount</th><th>Status</th><th>Download</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.id }}</td>
            <td>{{ row.date }}</td>
            <td>{{ row.plan }}</td>
            <td>{{ row.amount }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.status === 'Paid' ? 'success' : 'secondary'" [icon]="row.status === 'Paid' ? 'check' : 'undo'" [rounded]="true" /></td>
            <td><baps-button icon="download" severity="secondary" [text]="true" [ariaLabel]="'Download ' + row.id" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Notifications: `${ngHeader('Notifications')}
    <section>${ngSection('Notifications', 'Choose how we tell you about sabhas, seva and donations.')}
      @for (t of topics; track t.id) {
        <div class="app-form-row">
          <div><span class="app-label" [id]="t.id + '-label'">{{ t.label }}</span><span class="app-muted">{{ t.hint }}</span></div>
          <div class="app-stack" role="group" [attr.aria-labelledby]="t.id + '-label'" style="gap: var(--space-3)">
            <baps-toggleswitch label="Push" [inputId]="t.id + '-push'" [ngModel]="t.push" />
            <baps-toggleswitch label="Email" [inputId]="t.id + '-email'" [ngModel]="t.email" />
            <baps-toggleswitch label="SMS" [inputId]="t.id + '-sms'" [ngModel]="t.sms" />
          </div>
        </div>
      }
    </section>
    <section>
      <baps-section-header title="Email digest" description="Round-ups we send to nilesh@example.org." [divider]="true" />
      <div class="app-form-row">
        <div><span class="app-label" id="digest-label">Send me</span></div>
        <div class="app-stack" role="group" aria-labelledby="digest-label" style="gap: var(--space-4)">
          @for (d of digests; track d.id) {
            <baps-checkbox [label]="d.label" [hint]="d.hint" [inputId]="'digest-' + d.id" [ngModel]="d.checked" />
          }
        </div>
      </div>
    </section>`,

  Integrations: `${ngHeader('Integrations')}
    <baps-section-header title="Integrations" description="Connect the tools your mandir already uses." [divider]="true">
      <baps-button sectionHeaderActions label="Request an integration" severity="secondary" [outlined]="true" />
    </baps-section-header>
    <ul class="app-grid" style="list-style: none; margin: 0; padding: 0">
      @for (i of integrations; track i.id) {
        <li>
          <baps-card>
            <div class="app-stack" style="gap: var(--space-4)">
              <div class="app-row" style="align-items: flex-start">
                <baps-featured-icon [icon]="i.icon" theme="modern" />
                <div class="app-grow">
                  <label class="app-label" [for]="'int-' + i.id">{{ i.name }}</label>
                  <div class="app-muted">{{ i.description }}</div>
                </div>
                <baps-toggleswitch [inputId]="'int-' + i.id" [ngModel]="i.enabled" />
              </div>
              <div class="app-row"><span class="app-grow"></span><baps-button label="View integration" icon="arrow-right-up" iconPos="right" [link]="true" [ariaLabel]="'View ' + i.name + ' integration'" /></div>
            </div>
          </baps-card>
        </li>
      }
    </ul>`,
};

/* ── React ──────────────────────────────────────────────────────────────── */

const rTabs = `const SETTINGS_TABS = ${JSON.stringify(TABS)};`;

const rHeader = (active: string) => `<BapsPageHeader
        title="Settings"
        tabs={<BapsSegmented variant="tabs" ariaLabel="Settings sections" options={SETTINGS_TABS} defaultValue="${active}" allowEmpty={false} />}
      />`;

const rSection = (title: string, description: string) => `<BapsSectionHeader
          title="${title}"
          description="${description}"
          divider
          actions={
            <>
              <BapsButton label="Cancel" severity="secondary" outlined />
              <BapsButton label="Save" />
            </>
          }
        />`;

const options = (name: string, values: unknown) =>
  `const ${name} = ${JSON.stringify(values)}.map((v) => ({ label: v, value: v }));`;

const SWATCH_JSX = `<span aria-hidden="true" style={{ display: 'block', width: 'var(--space-6)', height: 'var(--space-6)', borderRadius: 'var(--p-border-radius-md)', background: s.color }} />`;

const d = (key: string, field: string) => JSON.stringify(SETTINGS_DATA[key][field]);

const REACT: Record<string, string> = {
  Profile: `import {
  BapsAvatar, BapsButton, BapsEditor, BapsFileUpload, BapsIcon, BapsIconField, BapsInputIcon,
  BapsInputText, BapsPageHeader, BapsSectionHeader, BapsSegmented, BapsSelect,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
${options('COUNTRIES', COUNTRIES)}
${options('TIMEZONES', TIMEZONES)}

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('My details')}
      <section>
        ${rSection('Personal info', 'Update your photo and personal details here.')}
        <div className="app-form-row">
          <div><span className="app-label" id="name-label">Name</span></div>
          <div className="app-row" role="group" aria-labelledby="name-label">
            <BapsInputText className="app-grow" aria-label="First name" defaultValue="Nilesh" autoComplete="given-name" />
            <BapsInputText className="app-grow" aria-label="Last name" defaultValue="Patel" autoComplete="family-name" />
          </div>
        </div>
        <div className="app-form-row">
          <div><label htmlFor="profile-email">Email address</label></div>
          <BapsIconField>
            <BapsInputIcon><BapsIcon name="icon-mail" size={16} /></BapsInputIcon>
            <BapsInputText id="profile-email" type="email" defaultValue="nilesh@example.org" autoComplete="email" fluid />
          </BapsIconField>
        </div>
        <div className="app-form-row">
          <div><span className="app-label">Your photo</span><span className="app-muted">Shown on your profile and next to your seva sign-ups.</span></div>
          <div className="app-row" style={{ alignItems: 'flex-start' }}>
            <BapsAvatar size="xl" label="NP" />
            <BapsFileUpload className="app-grow" accept="image/png, image/jpeg" buttonLabel="Upload photo" description="PNG or JPG, up to 2 MB." ariaLabel="Upload photo" />
          </div>
        </div>
        <div className="app-form-row">
          <div><label htmlFor="profile-role">Role</label></div>
          <BapsInputText id="profile-role" defaultValue="Yuva sabha coordinator" fluid />
        </div>
        <div className="app-form-row">
          <div><label id="country-label" htmlFor="profile-country">Country</label></div>
          <BapsSelect inputId="profile-country" ariaLabelledBy="country-label" options={COUNTRIES} defaultValue="India" style={{ width: '100%' }} />
        </div>
        <div className="app-form-row">
          <div><label id="timezone-label" htmlFor="profile-timezone">Timezone</label></div>
          <BapsSelect inputId="profile-timezone" ariaLabelledBy="timezone-label" options={TIMEZONES} defaultValue={TIMEZONES[0].value} style={{ width: '100%' }} />
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="bio-label">Bio</span><span className="app-muted">Write a short introduction.</span></div>
          <BapsEditor ariaLabelledBy="bio-label" toolbar="compact" characterLimit={275} defaultValue="I coordinate the Robbinsville yuva sabha and help plan seva for festivals." />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="profile-website">Portfolio</label><span className="app-muted">A link to your work or a seva project.</span></div>
          <BapsIconField>
            <BapsInputIcon><BapsIcon name="link" size={16} /></BapsInputIcon>
            <BapsInputText id="profile-website" type="url" defaultValue="https://example.org/nilesh" fluid />
          </BapsIconField>
        </div>
      </section>
    </AppShell>
  );
}`,

  ProfileCard: `import {
  BapsButton, BapsCard, BapsCardHeader, BapsInputText, BapsPageHeader, BapsSegmented,
  BapsTextarea, BapsToggleSwitch,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}

export function Example() {
  return (
    <AppShell active="Settings">
      <BapsPageHeader
        title="Nilesh Patel"
        description="Yuva sabha coordinator, Robbinsville mandir."
        banner
        avatarLabel="NP"
        actions={<BapsButton label="View profile" severity="secondary" outlined />}
        tabs={<BapsSegmented variant="tabs" ariaLabel="Settings sections" options={SETTINGS_TABS} defaultValue="Profile" allowEmpty={false} />}
      />
      <BapsCard>
        <BapsCardHeader title="Public profile" description="What other members see when they open your profile." />
        <div className="app-form-row">
          <div><label htmlFor="card-username">Username</label></div>
          <BapsInputText id="card-username" defaultValue="nilesh.patel" fluid />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="card-headline">Headline</label></div>
          <BapsInputText id="card-headline" defaultValue="Yuva sabha coordinator" fluid />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="card-bio">Bio</label><span className="app-muted" id="card-bio-hint">275 characters at most.</span></div>
          <BapsTextarea id="card-bio" rows={4} maxLength={275} aria-describedby="card-bio-hint" defaultValue="I coordinate the Robbinsville yuva sabha and help plan seva for festivals." />
        </div>
        <div className="app-form-row">
          <div><span className="app-label">Show on profile</span></div>
          <div className="app-stack" style={{ gap: 'var(--space-3)' }}>
            <BapsToggleSwitch id="show-seva" label="Seva history" defaultChecked />
            <BapsToggleSwitch id="show-mandir" label="Mandir" defaultChecked />
            <BapsToggleSwitch id="show-email" label="Email address" />
          </div>
        </div>
        <div className="app-row" style={{ justifyContent: 'flex-end', paddingTop: 'var(--space-5)' }}>
          <BapsButton label="Cancel" severity="secondary" outlined />
          <BapsButton label="Save" />
        </div>
      </BapsCard>
    </AppShell>
  );
}`,

  CompanyProfile: `import {
  BapsAvatar, BapsButton, BapsCheckboxCard, BapsFileUpload, BapsIcon, BapsIconField, BapsInputIcon,
  BapsInputText, BapsPageHeader, BapsSectionHeader, BapsSegmented, BapsTextarea,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
const SWATCHES = ${JSON.stringify(SWATCHES)};

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Profile')}
      <section>
        ${rSection('Mandir profile', 'How your mandir appears on event pages and donation receipts.')}
        <div className="app-form-row">
          <div><label htmlFor="mandir-name">Public name</label><span className="app-muted">Shown on receipts and the events page.</span></div>
          <BapsInputText id="mandir-name" defaultValue="BAPS Shri Swaminarayan Mandir, Robbinsville" fluid />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="mandir-website">Website</label></div>
          <BapsIconField>
            <BapsInputIcon><BapsIcon name="link" size={16} /></BapsInputIcon>
            <BapsInputText id="mandir-website" type="url" defaultValue="https://example.org/robbinsville" fluid />
          </BapsIconField>
        </div>
        <div className="app-form-row">
          <div><span className="app-label">Logo</span><span className="app-muted">Square, at least 400 by 400 pixels.</span></div>
          <div className="app-row" style={{ alignItems: 'flex-start' }}>
            <BapsAvatar size="xl" shape="square" label="RM" />
            <BapsFileUpload className="app-grow" accept="image/png, image/svg+xml" buttonLabel="Upload logo" description="SVG or PNG, up to 2 MB." ariaLabel="Upload logo" />
          </div>
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="mandir-colour-label">Brand colour</span><span className="app-muted">Used for buttons and links on your event pages.</span></div>
          <div className="app-row" role="radiogroup" aria-labelledby="mandir-colour-label">
            {SWATCHES.map((s) => (
              <BapsCheckboxCard key={s.value} id={'mandir-colour-' + s.value} type="radio" name="mandir-colour" value={s.value} label={s.label} defaultChecked={s.value === 'brand'}
                media={${SWATCH_JSX}} />
            ))}
          </div>
        </div>
        <div className="app-form-row">
          <div><label htmlFor="mandir-about">About</label><span className="app-muted" id="mandir-about-hint">A sentence or two for the events page.</span></div>
          <BapsTextarea id="mandir-about" rows={4} aria-describedby="mandir-about-hint" defaultValue="Weekly sabhas, festivals and seva for families across central New Jersey." />
        </div>
      </section>
    </AppShell>
  );
}`,

  Password: `import { BapsButton, BapsPageHeader, BapsPassword, BapsSectionHeader, BapsSegmented } from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Password')}
      <section>
        ${rSection('Password', 'Enter your current password to set a new one.')}
        <div className="app-form-row">
          <div><label htmlFor="password-current">Current password</label></div>
          <BapsPassword inputId="password-current" feedback={false} toggleMask autoComplete="current-password" fluid />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="password-new">New password</label><span className="app-muted" id="password-rules">At least 8 characters, with one capital letter and one number.</span></div>
          <BapsPassword inputId="password-new" toggleMask autoComplete="new-password" fluid />
        </div>
        <div className="app-form-row">
          <div><label htmlFor="password-confirm">Confirm new password</label></div>
          <BapsPassword inputId="password-confirm" feedback={false} toggleMask autoComplete="new-password" fluid />
        </div>
      </section>
    </AppShell>
  );
}`,

  Appearance: `import {
  BapsButton, BapsCheckboxCard, BapsPageHeader, BapsSectionHeader, BapsSegmented, BapsSelect,
  type BapsIconName,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
const SWATCHES = ${JSON.stringify(SWATCHES)};
const THEMES: { value: string; label: string; icon: BapsIconName }[] = ${d('Appearance', 'themes')};
${options('LANGUAGES', SETTINGS_DATA['Appearance']['languages'])}

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Appearance')}
      <section>
        ${rSection('Appearance', 'Change how the app looks and feels on this device.')}
        <div className="app-form-row">
          <div><span className="app-label" id="brand-colour-label">Brand colour</span><span className="app-muted">The accent for buttons, links and charts.</span></div>
          <div className="app-row" role="radiogroup" aria-labelledby="brand-colour-label">
            {SWATCHES.map((s) => (
              <BapsCheckboxCard key={s.value} id={'brand-colour-' + s.value} type="radio" name="brand-colour" value={s.value} label={s.label} defaultChecked={s.value === 'brand'}
                media={${SWATCH_JSX}} />
            ))}
          </div>
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="theme-label">Interface theme</span><span className="app-muted">Pick a theme, or follow your device.</span></div>
          <div className="app-grid" role="radiogroup" aria-labelledby="theme-label">
            {THEMES.map((t) => (
              <BapsCheckboxCard key={t.value} id={'theme-' + t.value} type="radio" size="md" indicator="trailing" name="theme" value={t.value} label={t.label} icon={t.icon} defaultChecked={t.value === 'system'} />
            ))}
          </div>
        </div>
        <div className="app-form-row">
          <div><label id="language-label" htmlFor="appearance-language">Language</label></div>
          <BapsSelect inputId="appearance-language" ariaLabelledBy="language-label" options={LANGUAGES} defaultValue="English (UK)" style={{ width: '100%' }} />
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="sidebar-label">Sidebar</span><span className="app-muted">How the main navigation sits on wide screens.</span></div>
          <div className="app-grid" role="radiogroup" aria-labelledby="sidebar-label">
            <BapsCheckboxCard id="sidebar-expanded" type="radio" size="md" indicator="trailing" name="sidebar" value="expanded" label="Expanded" hint="Icons and labels." icon="show-sidebar" defaultChecked />
            <BapsCheckboxCard id="sidebar-collapsed" type="radio" size="md" indicator="trailing" name="sidebar" value="collapsed" label="Collapsed" hint="Icons only, labels on hover." icon="hide-sidebar" />
          </div>
        </div>
      </section>
    </AppShell>
  );
}`,

  Team: `import {
  BapsAvatarLabelGroup, BapsButton, BapsInputText, BapsPageHeader, BapsSectionHeader, BapsSegmented,
  BapsSelect, BapsTable, BapsTableCard, BapsTag, type BapsTableColumn,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Member = { name: string; email: string; initials: string; role: string; added: string; active: string };

${rTabs}
${options('ROLES', SETTINGS_DATA['Team']['roles'])}
const MEMBERS: Member[] = ${d('Team', 'members')};
const ADMINS = MEMBERS.filter((m) => m.role === 'Admin');

const person = (row: Member) => <BapsAvatarLabelGroup size="sm" name={row.name} supportingText={row.email} label={row.initials} />;

const MEMBER_COLUMNS: BapsTableColumn<Member>[] = [
  { field: 'name', header: 'Name', body: person },
  { field: 'role', header: 'Role', body: (row) => <BapsTag value={row.role} severity={row.role === 'Admin' ? 'contrast' : 'secondary'} rounded /> },
  { field: 'added', header: 'Date added' },
  { field: 'active', header: 'Last active' },
  {
    field: 'actions',
    header: 'Actions',
    body: (row) => (
      <div className="app-row">
        <BapsButton icon="edit" severity="secondary" variant="ghost" aria-label={'Edit ' + row.name} />
        <BapsButton icon="trash" severity="secondary" variant="ghost" aria-label={'Remove ' + row.name} />
      </div>
    ),
  },
];

const ADMIN_COLUMNS: BapsTableColumn<Member>[] = [
  { field: 'name', header: 'Name', body: person },
  { field: 'added', header: 'Date added' },
  { field: 'active', header: 'Last active' },
  { field: 'actions', header: 'Actions', body: (row) => <BapsButton label="Remove" severity="secondary" variant="ghost" aria-label={'Remove ' + row.name + ' as admin'} /> },
];

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Team')}
      <section>
        ${rSection('Invite team members', 'Give volunteers access to manage sabhas and seva.')}
        <div className="app-form-row">
          <div><span className="app-label">Email addresses</span><span className="app-muted">Each person gets an invite to join.</span></div>
          <div className="app-stack" style={{ gap: 'var(--space-3)' }}>
            {['Editor', 'Viewer'].map((role, i) => (
              <div className="app-row" key={i}>
                <BapsInputText className="app-grow" type="email" aria-label={'Email address ' + (i + 1)} placeholder="name@example.org" />
                <BapsSelect ariaLabel={'Role for email address ' + (i + 1)} options={ROLES} defaultValue={role} />
              </div>
            ))}
            <div className="app-row">
              <BapsButton label="Add another" icon="plus" variant="ghost" />
              <span className="app-grow" />
              <BapsButton label="Send invites" icon="icon-mail" />
            </div>
          </div>
        </div>
      </section>
      <BapsTableCard
        title="Team members"
        description="Everyone who can manage this mandir's sabha and seva records."
        badge={<BapsTag value="5 members" severity="secondary" rounded />}
        actions={<BapsButton label="Download CSV" icon="cloud-download" severity="secondary" outlined />}
      >
        <BapsTable columns={MEMBER_COLUMNS} value={MEMBERS} />
      </BapsTableCard>
      <BapsTableCard
        title="Admin users"
        description="Admins can change billing, invite members and remove them."
        size="sm"
        actions={<BapsButton label="Add admin" icon="plus" />}
      >
        <BapsTable columns={ADMIN_COLUMNS} value={ADMINS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  TeamMembers: `import {
  BapsAvatar, BapsButton, BapsCard, BapsInputText, BapsPageHeader, BapsSectionHeader, BapsSegmented, BapsTag,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
const MEMBERS = ${d('TeamMembers', 'members')};

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Team')}
      <BapsSectionHeader
        title="Team members"
        description="Volunteers with access to this mandir."
        divider
        search={<BapsInputText type="search" placeholder="Search members" aria-label="Search members" />}
        actions={<BapsButton label="Invite" icon="user-plus" />}
      />
      <ul className="app-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {MEMBERS.map((m) => (
          <li key={m.name}>
            <BapsCard>
              <div className="app-stack" style={{ alignItems: 'center', textAlign: 'center', gap: 'var(--space-3)' }}>
                <BapsAvatar size="xl" label={m.initials} />
                <div>
                  <div className="app-label">{m.name}</div>
                  <div className="app-muted">{m.role}</div>
                </div>
                <BapsTag value={m.mandir} severity="secondary" rounded />
                <div className="app-row">
                  <BapsButton label="Message" icon="chat" severity="secondary" outlined aria-label={'Message ' + m.name} />
                  <BapsButton label="View profile" severity="secondary" variant="ghost" aria-label={'View profile of ' + m.name} />
                </div>
              </div>
            </BapsCard>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}`,

  Billing: `import {
  BapsButton, BapsCheckboxCard, BapsInputText, BapsPageHeader, BapsSectionHeader, BapsSegmented,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
const PLANS = ${d('Billing', 'plans')};
const CARDS = ${d('Billing', 'cards')};

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Billing')}
      <section>
        ${rSection('Seva plan', 'Your regular gift. Change it or stop it at any time.')}
        <div className="app-form-row">
          <div><span className="app-label" id="plan-label">Current plan</span><span className="app-muted">Billed on the 22nd of each month.</span></div>
          <div className="app-stack" role="radiogroup" aria-labelledby="plan-label" style={{ gap: 'var(--space-3)' }}>
            {PLANS.map((p) => (
              <BapsCheckboxCard key={p.value} id={'plan-' + p.value} type="radio" size="md" indicator="trailing" name="plan" icon="hand-heart" value={p.value} label={p.label} labelMeta={p.price} hint={p.hint} defaultChecked={p.value === 'monthly'} />
            ))}
          </div>
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="card-label">Payment method</span><span className="app-muted">The card your seva plan is charged to.</span></div>
          <div className="app-stack" style={{ gap: 'var(--space-3)' }}>
            <div className="app-stack" role="radiogroup" aria-labelledby="card-label" style={{ gap: 'var(--space-3)' }}>
              {CARDS.map((c) => (
                <BapsCheckboxCard key={c.value} id={'card-' + c.value} type="radio" indicator="trailing" name="card" icon="card-send" value={c.value} label={c.label} hint={c.hint} defaultChecked={c.value === 'visa'} />
              ))}
            </div>
            <div><BapsButton label="Add payment method" icon="plus" variant="ghost" /></div>
          </div>
        </div>
        <div className="app-form-row">
          <div><span className="app-label" id="contact-label">Receipt email</span><span className="app-muted">Where we send donation receipts.</span></div>
          <div className="app-stack" role="radiogroup" aria-labelledby="contact-label" style={{ gap: 'var(--space-3)' }}>
            <BapsCheckboxCard id="contact-account" type="radio" name="contact" value="account" label="Send to my account email" hint="nilesh@example.org" defaultChecked />
            <BapsCheckboxCard id="contact-other" type="radio" name="contact" value="other" label="Send to another email" />
            <BapsInputText type="email" aria-label="Another email for receipts" placeholder="accounts@example.org" fluid />
          </div>
        </div>
      </section>
    </AppShell>
  );
}`,

  BillingHistory: `import {
  BapsButton, BapsCard, BapsCardHeader, BapsCreditCard, BapsPageHeader, BapsProgressBar, BapsSegmented,
  BapsTable, BapsTableCard, BapsTag, type BapsTableColumn,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Receipt = { id: string; date: string; plan: string; amount: string; status: string };

${rTabs}
const RECEIPTS: Receipt[] = ${d('BillingHistory', 'receipts')};
const COLUMNS: BapsTableColumn<Receipt>[] = [
  { field: 'id', header: 'Receipt' },
  { field: 'date', header: 'Date' },
  { field: 'plan', header: 'Plan' },
  { field: 'amount', header: 'Amount' },
  {
    field: 'status',
    header: 'Status',
    body: (row) => <BapsTag value={row.status} severity={row.status === 'Paid' ? 'success' : 'secondary'} icon={row.status === 'Paid' ? 'check' : 'undo'} rounded />,
  },
  { field: 'download', header: 'Download', body: (row) => <BapsButton icon="download" severity="secondary" variant="ghost" aria-label={'Download ' + row.id} /> },
];

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Billing')}
      <div className="app-grid">
        <BapsCard>
          <BapsCardHeader
            title="Monthly seva"
            description="Your regular gift, renews 22 Jan 2027."
            divider={false}
            badge={<BapsTag value="Active" severity="success" rounded />}
          />
          <div className="app-stack" style={{ gap: 'var(--space-4)' }}>
            <div><span className="app-figure">₹ 501</span> <span className="app-muted">per month</span></div>
            <BapsProgressBar value={92} label="11 of 12 months given this year" aria-label="Months given this year" />
            <div className="app-row"><span className="app-grow" /><BapsButton label="Change plan" icon="arrow-right-up" iconPosition="right" severity="secondary" outlined /></div>
          </div>
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Payment method" description="Charged on the 22nd of each month." divider={false} />
          <div className="app-row" style={{ alignItems: 'flex-end' }}>
            <BapsCreditCard company="Visa" cardNumber="•••• •••• •••• 1234" cardHolder="Nilesh Patel" cardExpiration="06/28" width={240} aria-label="Visa card ending in 1234, expires June 2028" />
            <span className="app-grow" />
            <BapsButton label="Change" severity="secondary" outlined />
          </div>
        </BapsCard>
      </div>
      <BapsTableCard
        title="Donation receipts"
        description="Download a receipt for your tax records."
        actions={<BapsButton label="Download all" icon="cloud-download" severity="secondary" outlined />}
      >
        <BapsTable columns={COLUMNS} value={RECEIPTS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Notifications: `import {
  BapsButton, BapsCheckbox, BapsPageHeader, BapsSectionHeader, BapsSegmented, BapsToggleSwitch,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

${rTabs}
const TOPICS = ${d('Notifications', 'topics')};
const DIGESTS = ${d('Notifications', 'digests')};

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Notifications')}
      <section>
        ${rSection('Notifications', 'Choose how we tell you about sabhas, seva and donations.')}
        {TOPICS.map((t) => (
          <div className="app-form-row" key={t.id}>
            <div><span className="app-label" id={t.id + '-label'}>{t.label}</span><span className="app-muted">{t.hint}</span></div>
            <div className="app-stack" role="group" aria-labelledby={t.id + '-label'} style={{ gap: 'var(--space-3)' }}>
              <BapsToggleSwitch id={t.id + '-push'} label="Push" defaultChecked={t.push} />
              <BapsToggleSwitch id={t.id + '-email'} label="Email" defaultChecked={t.email} />
              <BapsToggleSwitch id={t.id + '-sms'} label="SMS" defaultChecked={t.sms} />
            </div>
          </div>
        ))}
      </section>
      <section>
        <BapsSectionHeader title="Email digest" description="Round-ups we send to nilesh@example.org." divider />
        <div className="app-form-row">
          <div><span className="app-label" id="digest-label">Send me</span></div>
          <div className="app-stack" role="group" aria-labelledby="digest-label" style={{ gap: 'var(--space-4)' }}>
            {DIGESTS.map((g) => (
              <BapsCheckbox key={g.id} id={'digest-' + g.id} label={g.label} hint={g.hint} defaultChecked={g.checked} />
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}`,

  Integrations: `import {
  BapsButton, BapsCard, BapsFeaturedIcon, BapsPageHeader, BapsSectionHeader, BapsSegmented,
  BapsToggleSwitch, type BapsIconName,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Integration = { id: string; name: string; icon: BapsIconName; description: string; enabled: boolean };

${rTabs}
const INTEGRATIONS: Integration[] = ${d('Integrations', 'integrations')};

export function Example() {
  return (
    <AppShell active="Settings">
      ${rHeader('Integrations')}
      <BapsSectionHeader
        title="Integrations"
        description="Connect the tools your mandir already uses."
        divider
        actions={<BapsButton label="Request an integration" severity="secondary" outlined />}
      />
      <ul className="app-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {INTEGRATIONS.map((i) => (
          <li key={i.id}>
            <BapsCard>
              <div className="app-stack" style={{ gap: 'var(--space-4)' }}>
                <div className="app-row" style={{ alignItems: 'flex-start' }}>
                  <BapsFeaturedIcon icon={i.icon} theme="modern" />
                  <div className="app-grow">
                    <label className="app-label" htmlFor={'int-' + i.id}>{i.name}</label>
                    <div className="app-muted">{i.description}</div>
                  </div>
                  <BapsToggleSwitch id={'int-' + i.id} defaultChecked={i.enabled} />
                </div>
                <div className="app-row">
                  <span className="app-grow" />
                  <BapsButton label="View integration" icon="arrow-right-up" iconPosition="right" variant="link" aria-label={'View ' + i.name + ' integration'} />
                </div>
              </div>
            </BapsCard>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}`,
};

/** Keys whose React page holds state, so the docs show the interactive note. */
const INTERACTIVE = new Set<string>([]);

const nextOf = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

export const settingsPageSnippets: Record<string, SnippetSet> = Object.fromEntries(
  Object.keys(SETTINGS_TEMPLATES).map((key) => [
    key,
    {
      primeng: `${dataComment(SETTINGS_DATA[key] ?? {})}\n${SETTINGS_TEMPLATES[key].replace(/^\n/, '')}`,
      react: REACT[key],
      next: nextOf(REACT[key]),
      ...(INTERACTIVE.has(key) ? { interactive: true } : {}),
    },
  ]),
);
