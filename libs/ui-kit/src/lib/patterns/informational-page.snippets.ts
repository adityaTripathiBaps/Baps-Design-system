/**
 * Informational page examples: data, Angular templates and React snippets.
 *
 * One source per page: the stories render INFORMATIONAL_TEMPLATES inside
 * `shell()` with INFORMATIONAL_DATA as props, and the Angular snippet is the
 * same template with the data as a component.ts comment. React snippets are
 * written by hand against the same data and type-checked as .tsx (see
 * "How these were checked" on the docs page).
 *
 * Untitled UI "Informational pages 01/02" (19 pages) map to the stories
 * below; the mapping is in each story's doc comment and on the docs page.
 */
import type { SnippetSet } from '../docs/snippet-setup';
import { dataComment } from './app-page-shell';

/* ── Shared data ─────────────────────────────────────────────────────── */

const at = (month: number, day: number, h = 0, m = 0) => new Date(2026, month, day, h, m);

/** JSON for a React constant, with Date values written back as `new Date(...)`. */
const src = (value: unknown): string =>
  JSON.stringify(value, function (this: Record<string, unknown>, key: string, v: unknown) {
    const raw = this[key];
    return raw instanceof Date ? `__DATE__${raw.getTime()}` : v;
  }).replace(/"__DATE__(\d+)"/g, (_, t: string) => {
    const d = new Date(Number(t));
    return `new Date(${d.getFullYear()}, ${d.getMonth()}, ${d.getDate()}, ${d.getHours()}, ${d.getMinutes()})`;
  });

const FUNDS = [
  { label: 'All funds', value: 'all' },
  { label: 'General', value: 'general' },
  { label: 'Mandir renovation', value: 'renovation' },
  { label: 'Diwali utsav', value: 'diwali' },
  { label: 'Food seva', value: 'food' },
];

const MANDIRS = [
  { label: 'All mandirs', value: 'all' },
  { label: 'Robbinsville', value: 'robbinsville' },
  { label: 'Toronto', value: 'toronto' },
  { label: 'Houston', value: 'houston' },
  { label: 'Chicago', value: 'chicago' },
];

const ROLES = [
  { label: 'All roles', value: 'all' },
  { label: 'Coordinator', value: 'coordinator' },
  { label: 'Volunteer', value: 'volunteer' },
  { label: 'Member', value: 'member' },
];

const MEMBER_DONATIONS = [
  { receipt: 'RC-20418', date: '18 Dec 2026', fund: 'Diwali utsav', amount: '₹ 11,000', status: 'Received', severity: 'success' },
  { receipt: 'RC-19862', date: '2 Nov 2026', fund: 'General', amount: '₹ 5,001', status: 'Received', severity: 'success' },
  { receipt: 'RC-19207', date: '14 Sep 2026', fund: 'Food seva', amount: '₹ 2,100', status: 'Refunded', severity: 'secondary' },
  { receipt: 'RC-18540', date: '6 Aug 2026', fund: 'Mandir renovation', amount: '₹ 51,000', status: 'Received', severity: 'success' },
];

const PROJECT_ACTIVITY = [
  { name: 'Hetal Shah', initials: 'HS', time: '2 hours ago', text: 'Completed', target: 'Order sweets for annakut' },
  { name: 'Kiran Desai', initials: 'KD', time: '5 hours ago', text: 'Added a file to', target: 'Annakut preparation', attachment: { name: 'Thal-layout.pdf', size: '1.2 MB' } },
  { name: 'Nilesh Patel', initials: 'NP', time: 'Yesterday', text: 'Commented on', target: 'Kitchen roster', comment: 'Morning shift needs four more volunteers from 6:00 AM.' },
  { name: 'Project desk', icon: 'calendar', time: '18 Dec 2026', text: 'Moved', target: 'Lighting setup', tags: [{ value: 'Rescheduled', severity: 'warn' }] },
];

const TEAM = ['NP', 'HS', 'KD', 'AM', 'RJ'];

const CAL_EVENTS = [
  { id: 'aarti', title: 'Mangla aarti', start: at(11, 6, 6, 30), end: at(11, 6, 7, 0) },
  { id: 'bal', title: 'Bal sabha', start: at(11, 6, 10, 0), end: at(11, 6, 11, 30), color: 'sage' },
  { id: 'yuva', title: 'Yuva sabha', start: at(11, 11, 18, 30), end: at(11, 11, 20, 0), color: 'indigo' },
  { id: 'mahila', title: 'Mahila sabha', start: at(11, 13, 16, 0), end: at(11, 13, 17, 30), color: 'clay' },
  { id: 'kitchen', title: 'Kitchen seva', start: at(11, 20, 9, 0), end: at(11, 20, 12, 0), color: 'slate' },
  { id: 'satsang', title: 'Satsang sabha', start: at(11, 20, 17, 0), end: at(11, 20, 19, 0) },
  { id: 'meeting', title: 'Volunteer meeting', start: at(11, 22, 19, 0), end: at(11, 22, 20, 0), color: 'slate' },
  { id: 'yuva2', title: 'Yuva sabha', start: at(11, 25, 18, 30), end: at(11, 25, 20, 0), color: 'indigo' },
  { id: 'shibir', title: 'Winter shibir', start: at(11, 28), end: at(11, 30), allDay: true, color: 'clay' },
];

const HETAL = { id: 'u-hetal', name: 'Hetal Shah', status: 'online' };
const NILESH = { id: 'u-nilesh', name: 'Nilesh Patel' };
const ARJUN = { id: 'u-arjun', name: 'Arjun Mehta', status: 'offline' };

/* ── Page data ───────────────────────────────────────────────────────── */

export const INFORMATIONAL_DATA: Record<string, Record<string, unknown>> = {
  Transactions: {
    funds: FUNDS,
    donations: [
      { receipt: 'RC-20431', donor: 'Hiren Patel', email: 'hiren@example.org', date: '22 Dec 2026', fund: 'Diwali utsav', amount: '₹ 11,000', status: 'Received', severity: 'success' },
      { receipt: 'RC-20430', donor: 'Anjali Shah', email: 'anjali@example.org', date: '22 Dec 2026', fund: 'Food seva', amount: '₹ 2,100', status: 'Received', severity: 'success' },
      { receipt: 'RC-20429', donor: 'Rakesh Desai', email: 'rakesh@example.org', date: '21 Dec 2026', fund: 'Mandir renovation', amount: '₹ 51,000', status: 'Pending', severity: 'warn' },
      { receipt: 'RC-20428', donor: 'Meera Joshi', email: 'meera@example.org', date: '21 Dec 2026', fund: 'General', amount: '₹ 5,001', status: 'Received', severity: 'success' },
      { receipt: 'RC-20427', donor: 'Kiran Mehta', email: 'kiran@example.org', date: '20 Dec 2026', fund: 'General', amount: '₹ 1,100', status: 'Failed', severity: 'danger' },
      { receipt: 'RC-20426', donor: 'Pooja Trivedi', email: 'pooja@example.org', date: '19 Dec 2026', fund: 'Diwali utsav', amount: '₹ 21,000', status: 'Refunded', severity: 'secondary' },
    ],
  },

  ProjectAssets: {
    uploads: [
      { name: 'Sabha-hall-floor-plan.pdf', size: 2411724, progress: 64, failed: false },
      { name: 'Shikhar-photos.zip', size: 18874368, progress: 100, failed: false },
      { name: 'Electrical-quote.xlsx', size: 524288, progress: 0, failed: true },
    ],
    files: [
      { name: 'Renovation-plan-v3.pdf', icon: 'document-file', type: 'PDF', size: '4.2 MB', by: 'Nilesh Patel', email: 'nilesh@example.org', date: '22 Dec 2026' },
      { name: 'Permit-approval.pdf', icon: 'file-check', type: 'PDF', size: '860 KB', by: 'Hetal Shah', email: 'hetal@example.org', date: '19 Dec 2026' },
      { name: 'Prayer-hall-render.png', icon: 'image', type: 'Image', size: '6.8 MB', by: 'Kiran Desai', email: 'kiran@example.org', date: '15 Dec 2026' },
      { name: 'Material-budget.xlsx', icon: 'file-text', type: 'Spreadsheet', size: '312 KB', by: 'Arjun Mehta', email: 'arjun@example.org', date: '10 Dec 2026' },
      { name: 'Site-survey-photos.zip', icon: 'zip-file', type: 'Archive', size: '48 MB', by: 'Nilesh Patel', email: 'nilesh@example.org', date: '2 Dec 2026' },
    ],
  },

  Orders: {
    statuses: ['All', 'Pending', 'Ready', 'Collected', 'Cancelled'],
    orders: [
      { id: '#BS-3021', customer: 'Hiren Patel', items: 'Vachanamrut, 2 mala', date: '22 Dec 2026', total: '₹ 1,450', status: 'Pending', severity: 'warn' },
      { id: '#BS-3020', customer: 'Anjali Shah', items: 'Swamini Vato', date: '22 Dec 2026', total: '₹ 380', status: 'Ready', severity: 'info' },
      { id: '#BS-3019', customer: 'Rakesh Desai', items: 'Kirtan CD set, 1 murti', date: '21 Dec 2026', total: '₹ 2,100', status: 'Collected', severity: 'success' },
      { id: '#BS-3018', customer: 'Meera Joshi', items: 'Bal prakash set', date: '21 Dec 2026', total: '₹ 640', status: 'Collected', severity: 'success' },
      { id: '#BS-3017', customer: 'Kiran Mehta', items: 'Calendar 2027, 3 cards', date: '20 Dec 2026', total: '₹ 290', status: 'Cancelled', severity: 'secondary' },
    ],
  },

  CustomerOverview: {
    details: [
      { label: 'Email', value: 'hetal@example.org' },
      { label: 'Phone', value: '+91 98250 41230' },
      { label: 'Mandir', value: 'Robbinsville' },
      { label: 'Sabha', value: 'Mahila sabha' },
      { label: 'Member since', value: '12 Mar 2018' },
    ],
    activity: [
      { name: 'Hetal Shah', initials: 'HS', time: '2 days ago', text: 'Signed up for', target: 'Diwali kitchen seva' },
      { name: 'Hetal Shah', initials: 'HS', time: '4 days ago', text: 'Donated to', target: 'Diwali utsav' },
      { name: 'Event desk', icon: 'calendar', time: '6 Dec 2026', text: 'Checked in at', target: 'Mahila sabha' },
    ],
    donations: MEMBER_DONATIONS,
  },

  Directory: {
    mandirs: MANDIRS,
    roles: ROLES,
    members: [
      { name: 'Nilesh Patel', email: 'nilesh@example.org', mandir: 'Robbinsville', role: 'Coordinator', severity: 'info', phone: '+1 609 555 0142' },
      { name: 'Hetal Shah', email: 'hetal@example.org', mandir: 'Robbinsville', role: 'Volunteer', severity: 'success', phone: '+1 609 555 0178' },
      { name: 'Kiran Desai', email: 'kiran@example.org', mandir: 'Houston', role: 'Volunteer', severity: 'success', phone: '+1 713 555 0119' },
      { name: 'Arjun Mehta', email: 'arjun@example.org', mandir: 'Toronto', role: 'Member', severity: 'secondary', phone: '+1 416 555 0164' },
      { name: 'Meera Joshi', email: 'meera@example.org', mandir: 'Chicago', role: 'Coordinator', severity: 'info', phone: '+1 312 555 0137' },
      { name: 'Ravi Trivedi', email: 'ravi@example.org', mandir: 'Houston', role: 'Member', severity: 'secondary', phone: '+1 713 555 0190' },
    ],
  },

  Calendar: {
    view: 'month',
    date: at(11, 1),
    today: at(11, 22),
    events: CAL_EVENTS,
    upcoming: [
      { title: 'Volunteer meeting', when: '22 Dec 2026, 7:00 PM', place: 'Committee room' },
      { title: 'Yuva sabha', when: '25 Dec 2026, 6:30 PM', place: 'Sabha hall' },
      { title: 'Winter shibir', when: '28 to 30 Dec 2026', place: 'Camp site, Pocono' },
    ],
  },

  Messages: {
    today: at(11, 22),
    conversations: [
      { name: 'Diwali kitchen seva', preview: 'Hetal: Only until 11:00 AM.', initials: 'DK', unread: 3, active: true },
      { name: 'Hetal Shah', preview: 'The prasad boxes are packed.', initials: 'HS', unread: 0, active: false },
      { name: 'Parking seva', preview: 'Arjun: Gate 2 opens at 5:30 PM.', initials: 'PS', unread: 1, active: false },
      { name: 'Yuva sabha team', preview: 'You: Slides are in the folder.', initials: 'YS', unread: 0, active: false },
    ],
    messages: [
      { id: 'm1', author: HETAL, sentAt: at(11, 22, 9, 0), text: 'Can someone cover kitchen seva this morning?' },
      { id: 'm2', author: HETAL, sentAt: at(11, 22, 9, 1), text: 'Only until 11:00 AM.' },
      { id: 'm3', author: NILESH, sentAt: at(11, 22, 9, 5), text: 'Yes, I will be there by 9:30.', status: 'read' },
      { id: 'm4', author: ARJUN, sentAt: at(11, 22, 9, 40), attachment: { kind: 'file', name: 'Kitchen-seva-roster.pdf', size: 1240000 } },
    ],
  },

  ProjectOverview: {
    tabs: ['Overview', 'Tasks', 'Files', 'Team'],
    team: TEAM,
    tasks: [
      { task: 'Book sound and lighting', owner: 'Kiran Desai', email: 'kiran@example.org', due: '24 Dec 2026', status: 'In progress', severity: 'info', progress: 60 },
      { task: 'Annakut thal layout', owner: 'Hetal Shah', email: 'hetal@example.org', due: '26 Dec 2026', status: 'In progress', severity: 'info', progress: 35 },
      { task: 'Parking volunteer roster', owner: 'Arjun Mehta', email: 'arjun@example.org', due: '27 Dec 2026', status: 'Not started', severity: 'secondary', progress: 0 },
      { task: 'Rangoli materials', owner: 'Meera Joshi', email: 'meera@example.org', due: '20 Dec 2026', status: 'Done', severity: 'success', progress: 100 },
      { task: 'Fireworks permit', owner: 'Nilesh Patel', email: 'nilesh@example.org', due: '18 Dec 2026', status: 'Overdue', severity: 'danger', progress: 80 },
    ],
  },

  ProjectDetails: {
    crumbs: [{ label: 'Projects', url: '#' }, { label: 'Diwali utsav 2026', url: '#' }, { label: 'Annakut preparation' }],
    activity: PROJECT_ACTIVITY,
    team: TEAM,
    files: [
      { name: 'Thal-layout.pdf', size: 1258291 },
      { name: 'Sweets-order.xlsx', size: 98304 },
    ],
  },

  DataSources: {
    sources: [
      { name: 'Member register', description: 'Members, families and sabha groups', icon: 'users-2', status: 'Connected', severity: 'success', records: '12,480', sync: '22 Dec 2026, 6:00 AM', action: 'Sync now' },
      { name: 'Donation ledger', description: 'Receipts and fund allocations', icon: 'wallet-money', status: 'Connected', severity: 'success', records: '48,213', sync: '22 Dec 2026, 5:30 AM', action: 'Sync now' },
      { name: 'Seva roster', description: 'Volunteer shifts and hours', icon: 'clipboard-list', status: 'Needs attention', severity: 'warn', records: '3,904', sync: '18 Dec 2026, 9:12 PM', action: 'Reconnect' },
      { name: 'Bookstall sales', description: 'Orders and stock', icon: 'shopping-cart', status: 'Not connected', severity: 'secondary', records: '0', sync: 'Never', action: 'Connect' },
    ],
    available: [
      { name: 'Sabha attendance', description: 'Check-ins from the sabha kiosk.', icon: 'calendar-mark' },
      { name: 'Shibir registrations', description: 'Camp forms and payments.', icon: 'checklist' },
      { name: 'Mailing list', description: 'Newsletter subscribers.', icon: 'icon-mail' },
    ],
  },

  VenueSearch: {
    capacities: [
      { label: 'Any capacity', value: 'any' },
      { label: 'Up to 100', value: '100' },
      { label: 'Up to 300', value: '300' },
      { label: '300 or more', value: '300+' },
    ],
    venues: [
      { name: 'Sabha hall', place: 'Robbinsville mandir', capacity: '600 seated', price: '₹ 25,000 a day', tag: 'Available', severity: 'success' },
      { name: 'Haveli courtyard', place: 'Robbinsville mandir', capacity: '250 standing', price: '₹ 12,000 a day', tag: 'Available', severity: 'success' },
      { name: 'Community centre', place: 'Edison', capacity: '180 seated', price: '₹ 9,500 a day', tag: '2 dates left', severity: 'warn' },
      { name: 'Youth activity room', place: 'Toronto mandir', capacity: '60 seated', price: '₹ 3,500 a day', tag: 'Available', severity: 'success' },
      { name: 'Assembly hall', place: 'Houston mandir', capacity: '450 seated', price: '₹ 18,000 a day', tag: 'Booked', severity: 'secondary' },
      { name: 'Garden pavilion', place: 'Chicago mandir', capacity: '120 standing', price: '₹ 7,000 a day', tag: 'Available', severity: 'success' },
    ],
  },

  UserProfile: {
    history: [
      { title: 'Yuva sabha coordinator', date: 'Jan 2024 to now' },
      { title: 'Diwali utsav kitchen lead', date: 'Nov 2023' },
      { title: 'Parking seva volunteer', date: 'Mar 2019 to Dec 2023' },
      { title: 'Joined as a volunteer', date: '14 Mar 2018' },
    ],
    badges: [
      { value: '1,000 seva hours', icon: 'medal-star' },
      { value: 'Shibir leader', icon: 'shield-star' },
      { value: 'Kitchen seva', icon: 'hand-heart' },
      { value: 'First aid trained', icon: 'shield-check' },
    ],
    contact: [
      { label: 'Email', value: 'nilesh@example.org' },
      { label: 'Phone', value: '+1 609 555 0142' },
      { label: 'Mandir', value: 'Robbinsville' },
    ],
  },

  ContentEditor: {
    title: 'Winter shibir registrations are open',
    body: '<p>Registrations for the winter shibir at the Pocono camp site are now open. The shibir runs from <strong>28 to 30 December 2026</strong>.</p><p>Bring warm clothes and your seva diary.</p>',
    statuses: [
      { label: 'Draft', value: 'draft' },
      { label: 'In review', value: 'review' },
      { label: 'Scheduled', value: 'scheduled' },
    ],
    audiences: [
      { label: 'All members', value: 'all' },
      { label: 'Yuva sabha', value: 'yuva' },
      { label: 'Volunteers', value: 'volunteers' },
    ],
    schedule: at(11, 24, 9, 0),
    tags: ['Shibir', 'Yuva', 'Registration'],
  },
};
INFORMATIONAL_DATA['CalendarWeek'] = { ...INFORMATIONAL_DATA['Calendar'], view: 'week', date: at(11, 20) };

/* ── Angular page bodies ─────────────────────────────────────────────── */

const CALENDAR_TEMPLATE = `
    <baps-page-header title="Sabha calendar" description="Sabhas, seva shifts and festivals at every centre.">
      <baps-button pageHeaderActions label="Subscribe" icon="link" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add event" icon="plus" />
    </baps-page-header>
    <div class="app-split">
      <baps-calendar [events]="events" [view]="view" [date]="date" [today]="today" />
      <baps-card>
        <baps-card-header title="Upcoming" description="Your next three events" [divider]="false" />
        <ul class="app-list">
          @for (e of upcoming; track e.title) {
            <li class="app-row">
              <baps-featured-icon icon="calendar" severity="primary" size="sm" />
              <div class="app-grow">
                <div class="app-label">{{ e.title }}</div>
                <div class="app-muted">{{ e.when }} · {{ e.place }}</div>
              </div>
            </li>
          }
        </ul>
      </baps-card>
    </div>`;

export const INFORMATIONAL_TEMPLATES: Record<string, string> = {
  Transactions: `
    <baps-page-header title="Donation history" description="Every gift received across funds, with its receipt.">
      <baps-button pageHeaderActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Record donation" icon="plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric label="Received this month" value="₹ 4,82,500" change="12%" trend="up" changeLabel="vs last month" />
      <baps-metric label="Donors" value="1,248" change="4%" trend="up" changeLabel="vs last month" />
      <baps-metric label="Average gift" value="₹ 3,866" change="2%" trend="down" changeLabel="vs last month" />
    </div>
    <baps-filter-bar ariaLabel="Filter donations">
      <baps-iconfield bapsFilterBarStart>
        <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
        <input bapsInputText type="search" placeholder="Search donor or receipt" aria-label="Search donor or receipt" />
      </baps-iconfield>
      <baps-select bapsFilterBarEnd [options]="funds" optionLabel="label" optionValue="value" placeholder="All funds" ariaLabel="Fund" />
    </baps-filter-bar>
    <baps-table-card title="Donations" description="Newest first. Amounts in rupees.">
      <baps-button bapsTableCardActions label="Download receipts" icon="download" severity="secondary" [outlined]="true" />
      <baps-table [value]="donations">
        <ng-template pTemplate="header">
          <tr><th>Receipt</th><th>Donor</th><th>Date</th><th>Fund</th><th class="baps-table-cell-num">Amount</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.receipt }}</td>
            <td><baps-avatar-label-group size="sm" [name]="row.donor" [supportingText]="row.email" /></td>
            <td>{{ row.date }}</td>
            <td>{{ row.fund }}</td>
            <td class="baps-table-cell-num">{{ row.amount }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
      <baps-pagination-bar bapsTableCardFooter type="card-minimal" [page]="1" [total]="12" ariaLabel="Donation pages" />
    </baps-table-card>`,

  ProjectAssets: `
    <baps-page-header title="Mandir renovation files" description="Drawings, permits and photos for the 2027 renovation.">
      <baps-button pageHeaderActions label="Share" icon="share" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="New folder" icon="folder-plus" />
    </baps-page-header>
    <div class="app-split">
      <baps-table-card title="All files" description="5 files, 60 MB used of 2 GB.">
        <baps-table [value]="files">
          <ng-template pTemplate="header">
            <tr><th>Name</th><th>Type</th><th>Size</th><th>Uploaded by</th><th>Date</th><th><span class="p-hidden-accessible">Actions</span></th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-row>
            <tr>
              <td><div class="app-row"><baps-featured-icon [icon]="row.icon" severity="grey" size="sm" />{{ row.name }}</div></td>
              <td>{{ row.type }}</td>
              <td>{{ row.size }}</td>
              <td><baps-avatar-label-group size="sm" [name]="row.by" [supportingText]="row.email" /></td>
              <td>{{ row.date }}</td>
              <td><baps-button icon="download" [text]="true" severity="secondary" [ariaLabel]="'Download ' + row.name" /></td>
            </tr>
          </ng-template>
        </baps-table>
      </baps-table-card>
      <baps-card>
        <baps-card-header title="Upload files" description="PDF, images or spreadsheets, up to 50 MB each." [divider]="false" />
        <div class="app-stack">
          <baps-file-upload [multiple]="true" description="PDF, PNG, JPG or XLSX, up to 50 MB" />
          <div role="list" class="baps-file-upload-list">
            @for (f of uploads; track f.name) {
              <baps-file-upload-item [name]="f.name" [size]="f.size" [progress]="f.progress" [failed]="f.failed" />
            }
          </div>
        </div>
      </baps-card>
    </div>`,

  Orders: `
    <baps-page-header title="Bookstall orders" description="Orders placed at the mandir bookstall and online.">
      <baps-button pageHeaderActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="New order" icon="plus" />
    </baps-page-header>
    <div class="app-row">
      <baps-segmented variant="tabs" ariaLabel="Order status" [options]="statuses" [allowEmpty]="false" [ngModel]="'All'" />
      <span class="app-grow"></span>
      <baps-iconfield>
        <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
        <input bapsInputText type="search" placeholder="Search orders" aria-label="Search orders" />
      </baps-iconfield>
      <baps-button label="Filters" icon="filters" severity="secondary" [outlined]="true" />
    </div>
    <baps-table-card title="Orders" description="Collect ready orders at the bookstall counter.">
      <baps-tag bapsTableCardBadge value="128 orders" severity="secondary" [rounded]="true" />
      <baps-table [value]="orders">
        <ng-template pTemplate="header">
          <tr><th>Order</th><th>Customer</th><th>Items</th><th>Date</th><th class="baps-table-cell-num">Total</th><th>Status</th><th><span class="p-hidden-accessible">Actions</span></th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.id }}</td>
            <td>{{ row.customer }}</td>
            <td>{{ row.items }}</td>
            <td>{{ row.date }}</td>
            <td class="baps-table-cell-num">{{ row.total }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            <td>
              <div class="app-row">
                <baps-button icon="edit" [text]="true" severity="secondary" [ariaLabel]="'Edit ' + row.id" />
                <baps-button icon="trash" [text]="true" severity="secondary" [ariaLabel]="'Cancel ' + row.id" />
              </div>
            </td>
          </tr>
        </ng-template>
      </baps-table>
      <baps-pagination-bar bapsTableCardFooter type="card-minimal" [page]="1" [total]="13" ariaLabel="Order pages" />
    </baps-table-card>`,

  CustomerOverview: `
    <baps-page-header title="Hetal Shah" description="Mahila sabha, Robbinsville mandir." avatarLabel="HS">
      <baps-button pageHeaderActions label="Message" icon="chat" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Edit member" icon="edit" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric layout="icon-01" icon="wallet-money" label="Total donations" value="₹ 1,24,000" change="18%" trend="up" changeLabel="vs last year" />
      <baps-metric layout="icon-01" icon="hand-heart" label="Seva hours" value="312" change="9%" trend="up" changeLabel="vs last year" />
      <baps-metric layout="icon-01" icon="calendar" label="Sabhas attended" value="46" change="0%" trend="neutral" changeLabel="vs last year" />
    </div>
    <div class="app-split">
      <baps-table-card title="Donations" description="Gifts from this member, newest first.">
        <baps-table [value]="donations">
          <ng-template pTemplate="header">
            <tr><th>Receipt</th><th>Date</th><th>Fund</th><th class="baps-table-cell-num">Amount</th><th>Status</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-row>
            <tr>
              <td>{{ row.receipt }}</td>
              <td>{{ row.date }}</td>
              <td>{{ row.fund }}</td>
              <td class="baps-table-cell-num">{{ row.amount }}</td>
              <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            </tr>
          </ng-template>
        </baps-table>
      </baps-table-card>
      <div class="app-stack">
        <baps-card>
          <baps-card-header title="Details" [divider]="false" />
          <ul class="app-list">
            @for (d of details; track d.label) {
              <li><div class="app-muted">{{ d.label }}</div><div class="app-label">{{ d.value }}</div></li>
            }
          </ul>
        </baps-card>
        <baps-card>
          <baps-card-header title="Recent activity" [divider]="false" />
          <baps-activity-feed ariaLabel="Recent activity" [items]="activity" />
        </baps-card>
      </div>
    </div>`,

  Directory: `
    <baps-page-header title="Member directory" description="Members and volunteers at every centre.">
      <baps-button pageHeaderActions label="Import" icon="upload" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add member" icon="user-plus" />
    </baps-page-header>
    <baps-filter-bar ariaLabel="Filter members">
      <baps-iconfield bapsFilterBarStart>
        <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
        <input bapsInputText type="search" placeholder="Search by name or email" aria-label="Search by name or email" />
      </baps-iconfield>
      <baps-select bapsFilterBarEnd [options]="mandirs" optionLabel="label" optionValue="value" placeholder="All mandirs" ariaLabel="Mandir" />
      <baps-select bapsFilterBarEnd [options]="roles" optionLabel="label" optionValue="value" placeholder="All roles" ariaLabel="Role" />
    </baps-filter-bar>
    <baps-table-card title="Members" description="Contact details are visible to coordinators only.">
      <baps-tag bapsTableCardBadge value="2,846" severity="secondary" [rounded]="true" />
      <baps-table [value]="members">
        <ng-template pTemplate="header">
          <tr><th>Name</th><th>Mandir</th><th>Role</th><th>Phone</th><th><span class="p-hidden-accessible">Actions</span></th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td><baps-avatar-label-group size="sm" [name]="row.name" [supportingText]="row.email" /></td>
            <td>{{ row.mandir }}</td>
            <td><baps-tag [value]="row.role" [severity]="row.severity" [rounded]="true" /></td>
            <td>{{ row.phone }}</td>
            <td>
              <div class="app-row">
                <baps-button icon="icon-mail" [text]="true" severity="secondary" [ariaLabel]="'Email ' + row.name" />
                <baps-button icon="edit" [text]="true" severity="secondary" [ariaLabel]="'Edit ' + row.name" />
              </div>
            </td>
          </tr>
        </ng-template>
      </baps-table>
      <baps-pagination-bar bapsTableCardFooter type="card-minimal" [page]="1" [total]="48" ariaLabel="Member pages" />
    </baps-table-card>`,

  Calendar: CALENDAR_TEMPLATE,
  CalendarWeek: CALENDAR_TEMPLATE,

  Messages: `
    <baps-page-header title="Messages" description="Seva team chats and direct messages.">
      <baps-button pageHeaderActions label="New message" icon="plus" />
    </baps-page-header>
    <div class="app-aside">
      <baps-card padding="compact">
        <ul class="app-list" aria-label="Conversations">
          @for (c of conversations; track c.name) {
            <li class="app-row" [attr.aria-current]="c.active ? 'true' : null">
              <baps-avatar-label-group class="app-grow" size="sm" [label]="c.initials" [name]="c.name" [supportingText]="c.preview" />
              @if (c.unread) {
                <baps-badge [value]="c.unread" />
              }
            </li>
          }
        </ul>
      </baps-card>
      <baps-card>
        <baps-card-header title="Diwali kitchen seva" description="8 members, 3 online" avatarLabel="DK" />
        <div class="app-stack">
          <baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today" ariaLabel="Diwali kitchen seva messages" />
          <baps-message-composer variant="toolbar" placeholder="Message the kitchen seva team" />
        </div>
      </baps-card>
    </div>`,

  ProjectOverview: `
    <baps-page-header title="Diwali utsav 2026" description="Annakut, lighting and parking for 4,000 visitors on 8 November." [divider]="true">
      <baps-button pageHeaderActions label="Share" icon="share" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add task" icon="plus" />
      <baps-segmented pageHeaderTabs variant="tabs" ariaLabel="Project sections" [options]="tabs" [allowEmpty]="false" [ngModel]="'Overview'" />
    </baps-page-header>
    <baps-card>
      <div class="app-row">
        <div class="app-grow">
          <baps-progressbar [value]="68" [showValue]="true" labelLayout="detailed" label="Overall progress" ariaLabel="Overall progress" />
        </div>
        <baps-avatargroup>
          @for (t of team; track t) {
            <baps-avatar [label]="t" size="s" shape="circle" />
          }
        </baps-avatargroup>
      </div>
    </baps-card>
    <div class="app-grid">
      <baps-metric label="Tasks done" value="42 of 62" change="8" trend="up" changeLabel="this week" />
      <baps-metric label="Volunteers" value="186" change="24" trend="up" changeLabel="this week" />
      <baps-metric label="Budget used" value="₹ 3,40,000" change="₹ 60,000 left" trend="neutral" />
    </div>
    <baps-table-card title="Tasks" description="Open and recently finished tasks.">
      <baps-button bapsTableCardActions label="View all" severity="secondary" [outlined]="true" />
      <baps-table [value]="tasks">
        <ng-template pTemplate="header">
          <tr><th>Task</th><th>Owner</th><th>Due</th><th>Status</th><th>Progress</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.task }}</td>
            <td><baps-avatar-label-group size="sm" [name]="row.owner" [supportingText]="row.email" /></td>
            <td>{{ row.due }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            <td><baps-progressbar [value]="row.progress" [showValue]="true" [ariaLabel]="row.task + ' progress'" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  ProjectDetails: `
    <baps-page-header title="Annakut preparation" description="Part of Diwali utsav 2026.">
      <baps-breadcrumb pageHeaderBreadcrumbs [model]="crumbs" />
      <baps-button pageHeaderActions label="Edit" icon="edit" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Mark complete" icon="check" />
    </baps-page-header>
    <div class="app-split">
      <div class="app-stack">
        <baps-card>
          <baps-card-header title="About" [divider]="false" />
          <p class="app-muted">Prepare and arrange more than 1,200 food offerings for annakut darshan. The kitchen team cooks over three days; the decoration team builds the thal steps the night before.</p>
        </baps-card>
        <baps-card>
          <baps-card-header title="Activity" [divider]="false" />
          <baps-activity-feed ariaLabel="Project activity" layout="connected" [items]="activity" />
        </baps-card>
        <baps-card>
          <baps-card-header title="Files" [divider]="false" />
          <div role="list" class="baps-file-upload-list">
            @for (f of files; track f.name) {
              <baps-file-upload-item [name]="f.name" [size]="f.size" [progress]="100" />
            }
          </div>
        </baps-card>
      </div>
      <baps-card>
        <baps-card-header title="Details" [divider]="false" />
        <ul class="app-list">
          <li><div class="app-muted">Status</div><baps-tag value="In progress" severity="info" [rounded]="true" /></li>
          <li><div class="app-muted">Start date</div><div class="app-label">1 Nov 2026</div></li>
          <li><div class="app-muted">Due date</div><div class="app-label">7 Nov 2026</div></li>
          <li><div class="app-muted">Owner</div><baps-avatar-label-group size="sm" name="Hetal Shah" supportingText="hetal@example.org" /></li>
          <li>
            <div class="app-muted">Team</div>
            <baps-avatargroup>
              @for (t of team; track t) {
                <baps-avatar [label]="t" size="s" shape="circle" />
              }
            </baps-avatargroup>
          </li>
        </ul>
      </baps-card>
    </div>`,

  DataSources: `
    <baps-page-header title="Connected registers" description="Registers that feed member, donation and seva records.">
      <baps-button pageHeaderActions label="Add source" icon="plus" />
    </baps-page-header>
    <baps-table-card title="Data sources" description="Synced every six hours.">
      <baps-table [value]="sources">
        <ng-template pTemplate="header">
          <tr><th>Source</th><th>Status</th><th class="baps-table-cell-num">Records</th><th>Last sync</th><th><span class="p-hidden-accessible">Actions</span></th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>
              <div class="app-row">
                <baps-featured-icon [icon]="row.icon" severity="primary" size="sm" />
                <div><div class="app-label">{{ row.name }}</div><div class="app-muted">{{ row.description }}</div></div>
              </div>
            </td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            <td class="baps-table-cell-num">{{ row.records }}</td>
            <td>{{ row.sync }}</td>
            <td><baps-button [label]="row.action" size="small" severity="secondary" [outlined]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>
    <div class="app-grid">
      @for (s of available; track s.name) {
        <baps-card>
          <div class="app-stack">
            <baps-featured-icon [icon]="s.icon" severity="grey" />
            <div><div class="app-label">{{ s.name }}</div><div class="app-muted">{{ s.description }}</div></div>
            <baps-button label="Connect" icon="link" severity="secondary" [outlined]="true" />
          </div>
        </baps-card>
      }
    </div>`,

  VenueSearch: `
    <baps-page-header title="Halls and venues" description="Book a hall for a sabha, shibir or family function.">
      <baps-button pageHeaderActions label="List a venue" icon="plus" severity="secondary" [outlined]="true" />
    </baps-page-header>
    <baps-filter-bar ariaLabel="Filter venues">
      <baps-iconfield bapsFilterBarStart>
        <baps-inputicon><baps-icon name="map-pin" [size]="16" /></baps-inputicon>
        <input bapsInputText type="search" placeholder="City or mandir" aria-label="City or mandir" />
      </baps-iconfield>
      <baps-select bapsFilterBarEnd [options]="capacities" optionLabel="label" optionValue="value" placeholder="Any capacity" ariaLabel="Capacity" />
      <baps-datepicker bapsFilterBarEnd [showIcon]="true" iconDisplay="input" placeholder="Date" ariaLabel="Date" />
    </baps-filter-bar>
    <div class="app-muted">6 venues near Robbinsville</div>
    <div class="app-grid">
      @for (v of venues; track v.name) {
        <baps-card>
          <div class="app-stack">
            <div style="display: grid; place-items: center; aspect-ratio: 16 / 9; border-radius: var(--p-content-border-radius); background: var(--p-content-hover-background);">
              <baps-featured-icon icon="buildings" severity="grey" size="lg" />
            </div>
            <div class="app-row">
              <span class="app-label app-grow">{{ v.name }}</span>
              <baps-tag [value]="v.tag" [severity]="v.severity" [rounded]="true" />
            </div>
            <div class="app-row app-muted"><baps-icon name="map-pin" [size]="16" />{{ v.place }}</div>
            <div class="app-row app-muted"><baps-icon name="users-2" [size]="16" />{{ v.capacity }}</div>
            <div class="app-row">
              <span class="app-label app-grow">{{ v.price }}</span>
              <baps-button label="View" severity="secondary" [outlined]="true" size="small" />
            </div>
          </div>
        </baps-card>
      }
    </div>`,

  UserProfile: `
    <baps-page-header title="Nilesh Patel" description="Yuva sabha coordinator, Robbinsville mandir." [banner]="true" avatarLabel="NP">
      <baps-button pageHeaderActions label="Message" icon="chat" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Assign seva" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric label="Seva hours" value="1,240" change="120" trend="up" changeLabel="this year" />
      <baps-metric label="Events served" value="86" change="14" trend="up" changeLabel="this year" />
      <baps-metric label="Years volunteering" value="8" />
    </div>
    <div class="app-split">
      <div class="app-stack">
        <baps-card>
          <baps-card-header title="About" [divider]="false" />
          <p class="app-muted">Leads the Saturday yuva sabha and the Diwali kitchen team. Happy to help new volunteers find a seva that suits them.</p>
        </baps-card>
        <baps-card>
          <baps-card-header title="Seva history" [divider]="false" />
          <baps-timeline [value]="history">
            <ng-template pTemplate="opposite" let-e><span class="app-muted">{{ e.date }}</span></ng-template>
            <ng-template pTemplate="content" let-e>{{ e.title }}</ng-template>
          </baps-timeline>
        </baps-card>
      </div>
      <div class="app-stack">
        <baps-card>
          <baps-card-header title="Badges" [divider]="false" />
          <div class="app-row">
            @for (b of badges; track b.value) {
              <baps-tag [value]="b.value" [icon]="b.icon" severity="info" [rounded]="true" />
            }
          </div>
        </baps-card>
        <baps-card>
          <baps-card-header title="Contact" [divider]="false" />
          <ul class="app-list">
            @for (c of contact; track c.label) {
              <li><div class="app-muted">{{ c.label }}</div><div class="app-label">{{ c.value }}</div></li>
            }
          </ul>
        </baps-card>
      </div>
    </div>`,

  ContentEditor: `
    <baps-page-header title="New newsletter" description="Write once, send to members by email and in the app.">
      <baps-button pageHeaderActions label="Preview" icon="eye" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Save draft" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Publish" icon="send" />
    </baps-page-header>
    <div class="app-split">
      <baps-card>
        <div class="app-stack">
          <div class="app-stack" style="gap: var(--space-2)">
            <label class="app-label" for="newsletter-title">Title</label>
            <input bapsInputText id="newsletter-title" [ngModel]="title" />
          </div>
          <div class="app-stack" style="gap: var(--space-2)">
            <label class="app-label" id="newsletter-body">Body</label>
            <baps-editor ariaLabelledBy="newsletter-body" toolbar="advanced" [ngModel]="body" />
          </div>
        </div>
      </baps-card>
      <baps-card>
        <baps-card-header title="Settings" [divider]="false" />
        <div class="app-stack">
          <div class="app-stack" style="gap: var(--space-2)">
            <span class="app-label" id="newsletter-status">Status</span>
            <baps-select [options]="statuses" optionLabel="label" optionValue="value" [ngModel]="'draft'" ariaLabelledBy="newsletter-status" />
          </div>
          <div class="app-stack" style="gap: var(--space-2)">
            <span class="app-label" id="newsletter-audience">Audience</span>
            <baps-select [options]="audiences" optionLabel="label" optionValue="value" [ngModel]="'yuva'" ariaLabelledBy="newsletter-audience" />
          </div>
          <div class="app-stack" style="gap: var(--space-2)">
            <span class="app-label" id="newsletter-schedule">Send on</span>
            <baps-datepicker [showIcon]="true" iconDisplay="input" [showTime]="true" [ngModel]="schedule" ariaLabelledBy="newsletter-schedule" />
          </div>
          <div class="app-stack" style="gap: var(--space-2)">
            <span class="app-label">Tags</span>
            <div class="app-row">
              @for (t of tags; track t) {
                <baps-tag [value]="t" severity="secondary" />
              }
            </div>
          </div>
        </div>
      </baps-card>
    </div>`,
};

/* ── React pages ─────────────────────────────────────────────────────── */

const D = INFORMATIONAL_DATA;

const SEARCH = (placeholder: string, icon = 'search-2') => `<BapsIconField>
            <BapsInputIcon><BapsIcon name="${icon}" size={16} /></BapsInputIcon>
            <BapsInputText type="search" placeholder="${placeholder}" aria-label="${placeholder}" />
          </BapsIconField>`;

const CALENDAR_REACT = (view: 'month' | 'week') => `import {
  BapsButton, BapsCalendar, BapsCard, BapsCardHeader, BapsFeaturedIcon, BapsPageHeader,
  type BapsCalendarEvent,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const EVENTS: BapsCalendarEvent[] = ${src(CAL_EVENTS)};
const UPCOMING = ${src(D['Calendar']['upcoming'])};

export function Example() {
  return (
    <AppShell active="Sabha">
      <BapsPageHeader
        title="Sabha calendar"
        description="Sabhas, seva shifts and festivals at every centre."
        actions={
          <>
            <BapsButton label="Subscribe" icon="link" severity="secondary" outlined />
            <BapsButton label="Add event" icon="plus" />
          </>
        }
      />
      <div className="app-split">
        <BapsCalendar events={EVENTS} view="${view}" date={${src(D[view === 'week' ? 'CalendarWeek' : 'Calendar']['date'])}} today={new Date(2026, 11, 22)} />
        <BapsCard>
          <BapsCardHeader title="Upcoming" description="Your next three events" divider={false} />
          <ul className="app-list">
            {UPCOMING.map((e) => (
              <li key={e.title} className="app-row">
                <BapsFeaturedIcon icon="calendar" severity="primary" size="sm" />
                <div className="app-grow">
                  <div className="app-label">{e.title}</div>
                  <div className="app-muted">{e.when} · {e.place}</div>
                </div>
              </li>
            ))}
          </ul>
        </BapsCard>
      </div>
    </AppShell>
  );
}`;

const REACT: Record<string, string> = {
  Transactions: `import {
  BapsAvatarLabelGroup, BapsButton, BapsFilterBar, BapsIcon, BapsIconField, BapsInputIcon, BapsInputText,
  BapsMetric, BapsPageHeader, BapsPaginationBar, BapsSelect, BapsTable, BapsTableCard, BapsTag,
  type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Donation = { receipt: string; donor: string; email: string; date: string; fund: string; amount: string; status: string; severity: BapsTagSeverity };

const FUNDS = ${src(FUNDS)};
const DONATIONS: Donation[] = ${src(D['Transactions']['donations'])};
const COLUMNS: BapsTableColumn<Donation>[] = [
  { field: 'receipt', header: 'Receipt' },
  { field: 'donor', header: 'Donor', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.donor} supportingText={row.email} /> },
  { field: 'date', header: 'Date' },
  { field: 'fund', header: 'Fund' },
  { field: 'amount', header: 'Amount', align: 'right' },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> },
];

export function Example() {
  return (
    <AppShell active="Donations">
      <BapsPageHeader
        title="Donation history"
        description="Every gift received across funds, with its receipt."
        actions={
          <>
            <BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />
            <BapsButton label="Record donation" icon="plus" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric label="Received this month" value="₹ 4,82,500" change="12%" trend="up" changeLabel="vs last month" />
        <BapsMetric label="Donors" value="1,248" change="4%" trend="up" changeLabel="vs last month" />
        <BapsMetric label="Average gift" value="₹ 3,866" change="2%" trend="down" changeLabel="vs last month" />
      </div>
      <BapsFilterBar
        ariaLabel="Filter donations"
        start={
          ${SEARCH('Search donor or receipt')}
        }
        end={<BapsSelect options={FUNDS} placeholder="All funds" ariaLabel="Fund" />}
      />
      <BapsTableCard
        title="Donations"
        description="Newest first. Amounts in rupees."
        actions={<BapsButton label="Download receipts" icon="download" severity="secondary" outlined />}
        footer={<BapsPaginationBar type="card-minimal" defaultPage={1} total={12} ariaLabel="Donation pages" />}
      >
        <BapsTable columns={COLUMNS} value={DONATIONS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  ProjectAssets: `import {
  BapsAvatarLabelGroup, BapsButton, BapsCard, BapsCardHeader, BapsFeaturedIcon, BapsFileUpload,
  BapsFileUploadItem, BapsPageHeader, BapsTable, BapsTableCard, type BapsIconName, type BapsTableColumn,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type FileRow = { name: string; icon: BapsIconName; type: string; size: string; by: string; email: string; date: string };

const UPLOADS = ${src(D['ProjectAssets']['uploads'])};
const FILES: FileRow[] = ${src(D['ProjectAssets']['files'])};
const COLUMNS: BapsTableColumn<FileRow>[] = [
  { field: 'name', header: 'Name', body: (row) => <div className="app-row"><BapsFeaturedIcon icon={row.icon} severity="grey" size="sm" />{row.name}</div> },
  { field: 'type', header: 'Type' },
  { field: 'size', header: 'Size' },
  { field: 'by', header: 'Uploaded by', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.by} supportingText={row.email} /> },
  { field: 'date', header: 'Date' },
  { field: 'actions', header: <span className="p-hidden-accessible">Actions</span>, body: (row) => <BapsButton icon="download" variant="ghost" severity="secondary" aria-label={'Download ' + row.name} /> },
];

export function Example() {
  return (
    <AppShell active="Seva">
      <BapsPageHeader
        title="Mandir renovation files"
        description="Drawings, permits and photos for the 2027 renovation."
        actions={
          <>
            <BapsButton label="Share" icon="share" severity="secondary" outlined />
            <BapsButton label="New folder" icon="folder-plus" />
          </>
        }
      />
      <div className="app-split">
        <BapsTableCard title="All files" description="5 files, 60 MB used of 2 GB.">
          <BapsTable columns={COLUMNS} value={FILES} />
        </BapsTableCard>
        <BapsCard>
          <BapsCardHeader title="Upload files" description="PDF, images or spreadsheets, up to 50 MB each." divider={false} />
          <div className="app-stack">
            <BapsFileUpload multiple ariaLabel="Upload files" description="PDF, PNG, JPG or XLSX, up to 50 MB" />
            <div role="list" className="baps-file-upload-list">
              {UPLOADS.map((f) => (
                <BapsFileUploadItem key={f.name} name={f.name} size={f.size} progress={f.progress} failed={f.failed} />
              ))}
            </div>
          </div>
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  Orders: `import {
  BapsButton, BapsIcon, BapsIconField, BapsInputIcon, BapsInputText, BapsPageHeader, BapsPaginationBar,
  BapsSegmented, BapsTable, BapsTableCard, BapsTag, type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Order = { id: string; customer: string; items: string; date: string; total: string; status: string; severity: BapsTagSeverity };

const STATUSES = ${src(D['Orders']['statuses'])};
const ORDERS: Order[] = ${src(D['Orders']['orders'])};
const COLUMNS: BapsTableColumn<Order>[] = [
  { field: 'id', header: 'Order' },
  { field: 'customer', header: 'Customer' },
  { field: 'items', header: 'Items' },
  { field: 'date', header: 'Date' },
  { field: 'total', header: 'Total', align: 'right' },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> },
  {
    field: 'actions',
    header: <span className="p-hidden-accessible">Actions</span>,
    body: (row) => (
      <div className="app-row">
        <BapsButton icon="edit" variant="ghost" severity="secondary" aria-label={'Edit ' + row.id} />
        <BapsButton icon="trash" variant="ghost" severity="secondary" aria-label={'Cancel ' + row.id} />
      </div>
    ),
  },
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader
        title="Bookstall orders"
        description="Orders placed at the mandir bookstall and online."
        actions={
          <>
            <BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />
            <BapsButton label="New order" icon="plus" />
          </>
        }
      />
      <div className="app-row">
        <BapsSegmented variant="tabs" ariaLabel="Order status" options={STATUSES} allowEmpty={false} defaultValue="All" />
        <span className="app-grow" />
        ${SEARCH('Search orders')}
        <BapsButton label="Filters" icon="filters" severity="secondary" outlined />
      </div>
      <BapsTableCard
        title="Orders"
        description="Collect ready orders at the bookstall counter."
        badge={<BapsTag value="128 orders" severity="secondary" rounded />}
        footer={<BapsPaginationBar type="card-minimal" defaultPage={1} total={13} ariaLabel="Order pages" />}
      >
        <BapsTable columns={COLUMNS} value={ORDERS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  CustomerOverview: `import {
  BapsActivityFeed, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsTable,
  BapsTableCard, BapsTag, type BapsActivityItem, type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Donation = { receipt: string; date: string; fund: string; amount: string; status: string; severity: BapsTagSeverity };

const DETAILS = ${src(D['CustomerOverview']['details'])};
const ACTIVITY: BapsActivityItem[] = ${src(D['CustomerOverview']['activity'])};
const DONATIONS: Donation[] = ${src(MEMBER_DONATIONS)};
const COLUMNS: BapsTableColumn<Donation>[] = [
  { field: 'receipt', header: 'Receipt' },
  { field: 'date', header: 'Date' },
  { field: 'fund', header: 'Fund' },
  { field: 'amount', header: 'Amount', align: 'right' },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> },
];

export function Example() {
  return (
    <AppShell active="Members">
      <BapsPageHeader
        title="Hetal Shah"
        description="Mahila sabha, Robbinsville mandir."
        avatarLabel="HS"
        actions={
          <>
            <BapsButton label="Message" icon="chat" severity="secondary" outlined />
            <BapsButton label="Edit member" icon="edit" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric layout="icon-01" icon="wallet-money" label="Total donations" value="₹ 1,24,000" change="18%" trend="up" changeLabel="vs last year" />
        <BapsMetric layout="icon-01" icon="hand-heart" label="Seva hours" value="312" change="9%" trend="up" changeLabel="vs last year" />
        <BapsMetric layout="icon-01" icon="calendar" label="Sabhas attended" value="46" change="0%" trend="neutral" changeLabel="vs last year" />
      </div>
      <div className="app-split">
        <BapsTableCard title="Donations" description="Gifts from this member, newest first.">
          <BapsTable columns={COLUMNS} value={DONATIONS} />
        </BapsTableCard>
        <div className="app-stack">
          <BapsCard>
            <BapsCardHeader title="Details" divider={false} />
            <ul className="app-list">
              {DETAILS.map((d) => (
                <li key={d.label}><div className="app-muted">{d.label}</div><div className="app-label">{d.value}</div></li>
              ))}
            </ul>
          </BapsCard>
          <BapsCard>
            <BapsCardHeader title="Recent activity" divider={false} />
            <BapsActivityFeed aria-label="Recent activity" items={ACTIVITY} />
          </BapsCard>
        </div>
      </div>
    </AppShell>
  );
}`,

  Directory: `import {
  BapsAvatarLabelGroup, BapsButton, BapsFilterBar, BapsIcon, BapsIconField, BapsInputIcon, BapsInputText,
  BapsPageHeader, BapsPaginationBar, BapsSelect, BapsTable, BapsTableCard, BapsTag,
  type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Member = { name: string; email: string; mandir: string; role: string; severity: BapsTagSeverity; phone: string };

const MANDIRS = ${src(MANDIRS)};
const ROLES = ${src(ROLES)};
const MEMBERS: Member[] = ${src(D['Directory']['members'])};
const COLUMNS: BapsTableColumn<Member>[] = [
  { field: 'name', header: 'Name', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.name} supportingText={row.email} /> },
  { field: 'mandir', header: 'Mandir' },
  { field: 'role', header: 'Role', body: (row) => <BapsTag value={row.role} severity={row.severity} rounded /> },
  { field: 'phone', header: 'Phone' },
  {
    field: 'actions',
    header: <span className="p-hidden-accessible">Actions</span>,
    body: (row) => (
      <div className="app-row">
        <BapsButton icon="icon-mail" variant="ghost" severity="secondary" aria-label={'Email ' + row.name} />
        <BapsButton icon="edit" variant="ghost" severity="secondary" aria-label={'Edit ' + row.name} />
      </div>
    ),
  },
];

export function Example() {
  return (
    <AppShell active="Members">
      <BapsPageHeader
        title="Member directory"
        description="Members and volunteers at every centre."
        actions={
          <>
            <BapsButton label="Import" icon="upload" severity="secondary" outlined />
            <BapsButton label="Add member" icon="user-plus" />
          </>
        }
      />
      <BapsFilterBar
        ariaLabel="Filter members"
        start={
          ${SEARCH('Search by name or email')}
        }
        end={
          <>
            <BapsSelect options={MANDIRS} placeholder="All mandirs" ariaLabel="Mandir" />
            <BapsSelect options={ROLES} placeholder="All roles" ariaLabel="Role" />
          </>
        }
      />
      <BapsTableCard
        title="Members"
        description="Contact details are visible to coordinators only."
        badge={<BapsTag value="2,846" severity="secondary" rounded />}
        footer={<BapsPaginationBar type="card-minimal" defaultPage={1} total={48} ariaLabel="Member pages" />}
      >
        <BapsTable columns={COLUMNS} value={MEMBERS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Calendar: CALENDAR_REACT('month'),
  CalendarWeek: CALENDAR_REACT('week'),

  Messages: `import {
  BapsAvatarLabelGroup, BapsBadge, BapsButton, BapsCard, BapsCardHeader, BapsMessageComposer,
  BapsMessageThread, BapsPageHeader, type BapsChatMessage,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const CONVERSATIONS = ${src(D['Messages']['conversations'])};
const MESSAGES: BapsChatMessage[] = ${src(D['Messages']['messages'])};

export function Example() {
  return (
    <AppShell active="Messages">
      <BapsPageHeader
        title="Messages"
        description="Seva team chats and direct messages."
        actions={<BapsButton label="New message" icon="plus" />}
      />
      <div className="app-aside">
        <BapsCard padding="compact">
          <ul className="app-list" aria-label="Conversations">
            {CONVERSATIONS.map((c) => (
              <li key={c.name} className="app-row" aria-current={c.active ? 'true' : undefined}>
                <BapsAvatarLabelGroup className="app-grow" size="sm" label={c.initials} name={c.name} supportingText={c.preview} />
                {c.unread > 0 && <BapsBadge value={c.unread} />}
              </li>
            ))}
          </ul>
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Diwali kitchen seva" description="8 members, 3 online" avatarLabel="DK" />
          <div className="app-stack">
            <BapsMessageThread messages={MESSAGES} currentUserId="u-nilesh" today={new Date(2026, 11, 22)} aria-label="Diwali kitchen seva messages" />
            <BapsMessageComposer variant="toolbar" placeholder="Message the kitchen seva team" />
          </div>
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  ProjectOverview: `import {
  BapsAvatar, BapsAvatarGroup, BapsAvatarLabelGroup, BapsButton, BapsCard, BapsMetric, BapsPageHeader,
  BapsProgressBar, BapsSegmented, BapsTable, BapsTableCard, BapsTag, type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Task = { task: string; owner: string; email: string; due: string; status: string; severity: BapsTagSeverity; progress: number };

const TABS = ${src(D['ProjectOverview']['tabs'])};
const TEAM = ${src(TEAM)};
const TASKS: Task[] = ${src(D['ProjectOverview']['tasks'])};
const COLUMNS: BapsTableColumn<Task>[] = [
  { field: 'task', header: 'Task' },
  { field: 'owner', header: 'Owner', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.owner} supportingText={row.email} /> },
  { field: 'due', header: 'Due' },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> },
  { field: 'progress', header: 'Progress', body: (row) => <BapsProgressBar value={row.progress} showValue aria-label={row.task + ' progress'} /> },
];

export function Example() {
  return (
    <AppShell active="Seva">
      <BapsPageHeader
        title="Diwali utsav 2026"
        description="Annakut, lighting and parking for 4,000 visitors on 8 November."
        divider
        actions={
          <>
            <BapsButton label="Share" icon="share" severity="secondary" outlined />
            <BapsButton label="Add task" icon="plus" />
          </>
        }
        tabs={<BapsSegmented variant="tabs" ariaLabel="Project sections" options={TABS} allowEmpty={false} defaultValue="Overview" />}
      />
      <BapsCard>
        <div className="app-row">
          <div className="app-grow">
            <BapsProgressBar value={68} showValue labelLayout="detailed" label="Overall progress" aria-label="Overall progress" />
          </div>
          <BapsAvatarGroup>
            {TEAM.map((t) => <BapsAvatar key={t} label={t} size="s" shape="circle" />)}
          </BapsAvatarGroup>
        </div>
      </BapsCard>
      <div className="app-grid">
        <BapsMetric label="Tasks done" value="42 of 62" change="8" trend="up" changeLabel="this week" />
        <BapsMetric label="Volunteers" value="186" change="24" trend="up" changeLabel="this week" />
        <BapsMetric label="Budget used" value="₹ 3,40,000" change="₹ 60,000 left" trend="neutral" />
      </div>
      <BapsTableCard
        title="Tasks"
        description="Open and recently finished tasks."
        actions={<BapsButton label="View all" severity="secondary" outlined />}
      >
        <BapsTable columns={COLUMNS} value={TASKS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  ProjectDetails: `import {
  BapsActivityFeed, BapsAvatar, BapsAvatarGroup, BapsAvatarLabelGroup, BapsBreadcrumb, BapsButton, BapsCard,
  BapsCardHeader, BapsFileUploadItem, BapsPageHeader, BapsTag, type BapsActivityItem,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const CRUMBS = ${src(D['ProjectDetails']['crumbs'])};
const ACTIVITY: BapsActivityItem[] = ${src(PROJECT_ACTIVITY)};
const TEAM = ${src(TEAM)};
const FILES = ${src(D['ProjectDetails']['files'])};

export function Example() {
  return (
    <AppShell active="Seva">
      <BapsPageHeader
        title="Annakut preparation"
        description="Part of Diwali utsav 2026."
        breadcrumbs={<BapsBreadcrumb model={CRUMBS} />}
        actions={
          <>
            <BapsButton label="Edit" icon="edit" severity="secondary" outlined />
            <BapsButton label="Mark complete" icon="check" />
          </>
        }
      />
      <div className="app-split">
        <div className="app-stack">
          <BapsCard>
            <BapsCardHeader title="About" divider={false} />
            <p className="app-muted">Prepare and arrange more than 1,200 food offerings for annakut darshan. The kitchen team cooks over three days; the decoration team builds the thal steps the night before.</p>
          </BapsCard>
          <BapsCard>
            <BapsCardHeader title="Activity" divider={false} />
            <BapsActivityFeed aria-label="Project activity" layout="connected" items={ACTIVITY} />
          </BapsCard>
          <BapsCard>
            <BapsCardHeader title="Files" divider={false} />
            <div role="list" className="baps-file-upload-list">
              {FILES.map((f) => <BapsFileUploadItem key={f.name} name={f.name} size={f.size} progress={100} />)}
            </div>
          </BapsCard>
        </div>
        <BapsCard>
          <BapsCardHeader title="Details" divider={false} />
          <ul className="app-list">
            <li><div className="app-muted">Status</div><BapsTag value="In progress" severity="info" rounded /></li>
            <li><div className="app-muted">Start date</div><div className="app-label">1 Nov 2026</div></li>
            <li><div className="app-muted">Due date</div><div className="app-label">7 Nov 2026</div></li>
            <li><div className="app-muted">Owner</div><BapsAvatarLabelGroup size="sm" name="Hetal Shah" supportingText="hetal@example.org" /></li>
            <li>
              <div className="app-muted">Team</div>
              <BapsAvatarGroup>
                {TEAM.map((t) => <BapsAvatar key={t} label={t} size="s" shape="circle" />)}
              </BapsAvatarGroup>
            </li>
          </ul>
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  DataSources: `import {
  BapsButton, BapsCard, BapsFeaturedIcon, BapsPageHeader, BapsTable, BapsTableCard, BapsTag,
  type BapsIconName, type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Source = { name: string; description: string; icon: BapsIconName; status: string; severity: BapsTagSeverity; records: string; sync: string; action: string };

const SOURCES: Source[] = ${src(D['DataSources']['sources'])};
const AVAILABLE: { name: string; description: string; icon: BapsIconName }[] = ${src(D['DataSources']['available'])};
const COLUMNS: BapsTableColumn<Source>[] = [
  {
    field: 'name',
    header: 'Source',
    body: (row) => (
      <div className="app-row">
        <BapsFeaturedIcon icon={row.icon} severity="primary" size="sm" />
        <div><div className="app-label">{row.name}</div><div className="app-muted">{row.description}</div></div>
      </div>
    ),
  },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> },
  { field: 'records', header: 'Records', align: 'right' },
  { field: 'sync', header: 'Last sync' },
  { field: 'action', header: <span className="p-hidden-accessible">Actions</span>, body: (row) => <BapsButton label={row.action} size="small" severity="secondary" outlined /> },
];

export function Example() {
  return (
    <AppShell active="Settings">
      <BapsPageHeader
        title="Connected registers"
        description="Registers that feed member, donation and seva records."
        actions={<BapsButton label="Add source" icon="plus" />}
      />
      <BapsTableCard title="Data sources" description="Synced every six hours.">
        <BapsTable columns={COLUMNS} value={SOURCES} />
      </BapsTableCard>
      <div className="app-grid">
        {AVAILABLE.map((s) => (
          <BapsCard key={s.name}>
            <div className="app-stack">
              <BapsFeaturedIcon icon={s.icon} severity="grey" />
              <div><div className="app-label">{s.name}</div><div className="app-muted">{s.description}</div></div>
              <BapsButton label="Connect" icon="link" severity="secondary" outlined />
            </div>
          </BapsCard>
        ))}
      </div>
    </AppShell>
  );
}`,

  VenueSearch: `import {
  BapsButton, BapsCard, BapsDatepicker, BapsFeaturedIcon, BapsFilterBar, BapsIcon, BapsIconField,
  BapsInputIcon, BapsInputText, BapsPageHeader, BapsSelect, BapsTag, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Venue = { name: string; place: string; capacity: string; price: string; tag: string; severity: BapsTagSeverity };

const CAPACITIES = ${src(D['VenueSearch']['capacities'])};
const VENUES: Venue[] = ${src(D['VenueSearch']['venues'])};

export function Example() {
  return (
    <AppShell active="Sabha">
      <BapsPageHeader
        title="Halls and venues"
        description="Book a hall for a sabha, shibir or family function."
        actions={<BapsButton label="List a venue" icon="plus" severity="secondary" outlined />}
      />
      <BapsFilterBar
        ariaLabel="Filter venues"
        start={
          ${SEARCH('City or mandir', 'map-pin')}
        }
        end={
          <>
            <BapsSelect options={CAPACITIES} placeholder="Any capacity" ariaLabel="Capacity" />
            <BapsDatepicker showIcon iconDisplay="input" placeholder="Date" ariaLabel="Date" />
          </>
        }
      />
      <div className="app-muted">6 venues near Robbinsville</div>
      <div className="app-grid">
        {VENUES.map((v) => (
          <BapsCard key={v.name}>
            <div className="app-stack">
              <div style={{ display: 'grid', placeItems: 'center', aspectRatio: '16 / 9', borderRadius: 'var(--p-content-border-radius)', background: 'var(--p-content-hover-background)' }}>
                <BapsFeaturedIcon icon="buildings" severity="grey" size="lg" />
              </div>
              <div className="app-row">
                <span className="app-label app-grow">{v.name}</span>
                <BapsTag value={v.tag} severity={v.severity} rounded />
              </div>
              <div className="app-row app-muted"><BapsIcon name="map-pin" size={16} />{v.place}</div>
              <div className="app-row app-muted"><BapsIcon name="users-2" size={16} />{v.capacity}</div>
              <div className="app-row">
                <span className="app-label app-grow">{v.price}</span>
                <BapsButton label="View" severity="secondary" outlined size="small" />
              </div>
            </div>
          </BapsCard>
        ))}
      </div>
    </AppShell>
  );
}`,

  UserProfile: `import {
  BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsTag, BapsTimeline, type BapsIconName,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const HISTORY = ${src(D['UserProfile']['history'])};
const BADGES: { value: string; icon: BapsIconName }[] = ${src(D['UserProfile']['badges'])};
const CONTACT = ${src(D['UserProfile']['contact'])};

export function Example() {
  return (
    <AppShell active="Members">
      <BapsPageHeader
        title="Nilesh Patel"
        description="Yuva sabha coordinator, Robbinsville mandir."
        banner
        avatarLabel="NP"
        actions={
          <>
            <BapsButton label="Message" icon="chat" severity="secondary" outlined />
            <BapsButton label="Assign seva" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric label="Seva hours" value="1,240" change="120" trend="up" changeLabel="this year" />
        <BapsMetric label="Events served" value="86" change="14" trend="up" changeLabel="this year" />
        <BapsMetric label="Years volunteering" value="8" />
      </div>
      <div className="app-split">
        <div className="app-stack">
          <BapsCard>
            <BapsCardHeader title="About" divider={false} />
            <p className="app-muted">Leads the Saturday yuva sabha and the Diwali kitchen team. Happy to help new volunteers find a seva that suits them.</p>
          </BapsCard>
          <BapsCard>
            <BapsCardHeader title="Seva history" divider={false} />
            <BapsTimeline value={HISTORY} opposite={(e) => <span className="app-muted">{e.date}</span>} content={(e) => e.title} />
          </BapsCard>
        </div>
        <div className="app-stack">
          <BapsCard>
            <BapsCardHeader title="Badges" divider={false} />
            <div className="app-row">
              {BADGES.map((b) => <BapsTag key={b.value} value={b.value} icon={b.icon} severity="info" rounded />)}
            </div>
          </BapsCard>
          <BapsCard>
            <BapsCardHeader title="Contact" divider={false} />
            <ul className="app-list">
              {CONTACT.map((c) => (
                <li key={c.label}><div className="app-muted">{c.label}</div><div className="app-label">{c.value}</div></li>
              ))}
            </ul>
          </BapsCard>
        </div>
      </div>
    </AppShell>
  );
}`,

  ContentEditor: `import {
  BapsButton, BapsCard, BapsCardHeader, BapsDatepicker, BapsEditor, BapsInputText, BapsPageHeader,
  BapsSelect, BapsTag,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const BODY = ${src(D['ContentEditor']['body'])};
const STATUSES = ${src(D['ContentEditor']['statuses'])};
const AUDIENCES = ${src(D['ContentEditor']['audiences'])};
const TAGS = ${src(D['ContentEditor']['tags'])};

export function Example() {
  return (
    <AppShell active="Home">
      <BapsPageHeader
        title="New newsletter"
        description="Write once, send to members by email and in the app."
        actions={
          <>
            <BapsButton label="Preview" icon="eye" severity="secondary" outlined />
            <BapsButton label="Save draft" severity="secondary" outlined />
            <BapsButton label="Publish" icon="send" />
          </>
        }
      />
      <div className="app-split">
        <BapsCard>
          <div className="app-stack">
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <label className="app-label" htmlFor="newsletter-title">Title</label>
              <BapsInputText id="newsletter-title" defaultValue=${src(D['ContentEditor']['title'])} />
            </div>
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <label className="app-label" id="newsletter-body">Body</label>
              <BapsEditor ariaLabelledBy="newsletter-body" toolbar="advanced" defaultValue={BODY} />
            </div>
          </div>
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Settings" divider={false} />
          <div className="app-stack">
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <span className="app-label" id="newsletter-status">Status</span>
              <BapsSelect options={STATUSES} defaultValue="draft" ariaLabelledBy="newsletter-status" />
            </div>
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <span className="app-label" id="newsletter-audience">Audience</span>
              <BapsSelect options={AUDIENCES} defaultValue="yuva" ariaLabelledBy="newsletter-audience" />
            </div>
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <span className="app-label" id="newsletter-schedule">Send on</span>
              <BapsDatepicker showIcon iconDisplay="input" defaultValue={${src(D['ContentEditor']['schedule'])}} ariaLabelledBy="newsletter-schedule" />
            </div>
            <div className="app-stack" style={{ gap: 'var(--space-2)' }}>
              <span className="app-label">Tags</span>
              <div className="app-row">
                {TAGS.map((t) => <BapsTag key={t} value={t} severity="secondary" />)}
              </div>
            </div>
          </div>
        </BapsCard>
      </div>
    </AppShell>
  );
}`,
};

/** Keys whose React page holds state, so the docs show the interactive note. */
const INTERACTIVE = new Set<string>([]);

const nextOf = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

export const informationalPageSnippets: Record<string, SnippetSet> = Object.fromEntries(
  Object.keys(INFORMATIONAL_TEMPLATES).map((key) => [
    key,
    {
      primeng: `${dataComment(INFORMATIONAL_DATA[key] ?? {})}\n${INFORMATIONAL_TEMPLATES[key].replace(/^\n/, '')}`,
      react: REACT[key],
      next: nextOf(REACT[key]),
      ...(INTERACTIVE.has(key) ? { interactive: true } : {}),
    },
  ]),
);
