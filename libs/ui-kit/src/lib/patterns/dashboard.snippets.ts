/**
 * Dashboard page examples: data, Angular templates and React snippets.
 *
 * One source per page: the stories render DASHBOARD_TEMPLATES inside
 * `shell()` with DASHBOARD_DATA as props, and the Angular snippet is the same
 * template with the data as a component.ts comment. React snippets are
 * written by hand against the same data and type-checked as .tsx (see
 * "How these were checked" on the docs page).
 *
 * Untitled UI "Dashboards 01/02" (19 pages) map to the stories below; the
 * mapping is in each story's doc comment and on the docs page.
 */
import type { SnippetSet } from '../docs/snippet-setup';
import { dataComment } from './app-page-shell';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const DASHBOARD_DATA: Record<string, Record<string, unknown>> = {
  Analytics: {
    periods: ['12 months', '30 days', '7 days'],
    months: MONTHS,
    attendance: [
      { name: 'This year', data: [1120, 1180, 1240, 1210, 1290, 1350, 1320, 1410, 1460, 1520, 1610, 1680] },
      { name: 'Last year', data: [980, 1010, 1060, 1090, 1100, 1150, 1170, 1190, 1230, 1260, 1300, 1340] },
    ],
    registrations: [
      { name: 'Hiren Patel', mandir: 'Robbinsville', sabha: 'Yuva sabha', date: '22 Dec 2026', status: 'Confirmed' },
      { name: 'Anjali Shah', mandir: 'Toronto', sabha: 'Mahila sabha', date: '21 Dec 2026', status: 'Confirmed' },
      { name: 'Rakesh Desai', mandir: 'Houston', sabha: 'Bal sabha', date: '21 Dec 2026', status: 'Waitlist' },
      { name: 'Meera Joshi', mandir: 'Chicago', sabha: 'Yuva sabha', date: '20 Dec 2026', status: 'Confirmed' },
      { name: 'Kiran Mehta', mandir: 'Atlanta', sabha: 'Satsang sabha', date: '19 Dec 2026', status: 'Cancelled' },
    ],
  },
  SiteTraffic: {
    months: MONTHS,
    visits: [
      { name: 'Website', data: [3100, 3240, 3380, 3300, 3520, 3610, 3700, 3820, 3950, 4120, 4300, 4480] },
      { name: 'App', data: [1200, 1310, 1420, 1500, 1640, 1720, 1810, 1930, 2050, 2190, 2320, 2460] },
    ],
    sources: [
      { label: 'Search', value: 18420 },
      { label: 'Direct', value: 12960 },
      { label: 'WhatsApp shares', value: 9830 },
      { label: 'Email', value: 4210 },
      { label: 'Other', value: 2790 },
    ],
    pages: [
      { page: '/sabha-timings', visitors: '9,840', time: '2m 40s', change: '+14%', severity: 'success' },
      { page: '/events/diwali-2026', visitors: '7,215', time: '3m 05s', change: '+32%', severity: 'success' },
      { page: '/donate', visitors: '4,980', time: '1m 52s', change: '+6%', severity: 'success' },
      { page: '/volunteer', visitors: '3,410', time: '2m 18s', change: '-4%', severity: 'danger' },
      { page: '/bal-sabha', visitors: '2,760', time: '1m 47s', change: '0%', severity: 'secondary' },
    ],
  },
  Ecommerce: {
    months: MONTHS,
    sales: [
      { name: 'Books', data: [42, 38, 45, 51, 48, 55, 60, 58, 66, 72, 94, 88] },
      { name: 'Murtis', data: [18, 16, 20, 22, 19, 24, 26, 25, 28, 31, 46, 40] },
      { name: 'Prasad', data: [12, 11, 13, 14, 14, 16, 17, 16, 18, 20, 34, 29] },
    ],
    categories: [
      { label: 'Books', value: 717 },
      { label: 'Murtis', value: 315 },
      { label: 'Prasad', value: 214 },
      { label: 'Calendars', value: 96 },
    ],
    orders: [
      { id: '#3102', customer: 'Nisha Shah', items: 'Vachanamrut, 2 diyas', total: '₹ 1,240', status: 'Paid', severity: 'success' },
      { id: '#3101', customer: 'Ravi Desai', items: 'Murti, silver', total: '₹ 5,100', status: 'Packing', severity: 'info' },
      { id: '#3100', customer: 'Pooja Trivedi', items: 'Calendar 2027', total: '₹ 150', status: 'Paid', severity: 'success' },
      { id: '#3099', customer: 'Harsh Vyas', items: 'Prasad box', total: '₹ 501', status: 'Refunded', severity: 'secondary' },
    ],
  },
  Customers: {
    engagement: [
      { label: 'Sabha attendance', value: 82 },
      { label: 'Seva participation', value: 64 },
      { label: 'Regular donors', value: 41 },
    ],
    members: [
      { name: 'Hiren Patel', email: 'hiren@example.org', mandir: 'Robbinsville', joined: '18 Dec 2026', status: 'Active', severity: 'success' },
      { name: 'Anjali Shah', email: 'anjali@example.org', mandir: 'Toronto', joined: '16 Dec 2026', status: 'Active', severity: 'success' },
      { name: 'Rakesh Desai', email: 'rakesh@example.org', mandir: 'Houston', joined: '14 Dec 2026', status: 'Invited', severity: 'warn' },
      { name: 'Meera Joshi', email: 'meera@example.org', mandir: 'Chicago', joined: '11 Dec 2026', status: 'Active', severity: 'success' },
    ],
  },
  Organisation: {
    regions: ['Gujarat', 'North America', 'United Kingdom', 'East Africa', 'Australia'],
    regionMembers: [{ name: 'Members', data: [41200, 22800, 14300, 9600, 4100] }],
    centres: [
      { centre: 'Robbinsville', region: 'North America', volunteers: '1,240', sabhas: 18, status: 'Open', severity: 'success' },
      { centre: 'Neasden', region: 'United Kingdom', volunteers: '980', sabhas: 15, status: 'Open', severity: 'success' },
      { centre: 'Nairobi', region: 'East Africa', volunteers: '410', sabhas: 9, status: 'Renovation', severity: 'warn' },
      { centre: 'Sydney', region: 'Australia', volunteers: '320', sabhas: 7, status: 'Open', severity: 'success' },
    ],
  },
  Vendors: {
    suppliers: [
      { name: 'Shree Flowers', category: 'Flowers and garlands', onTime: 96, due: '₹ 18,400', status: 'Active', severity: 'success' },
      { name: 'Annapurna Foods', category: 'Prasad ingredients', onTime: 88, due: '₹ 42,750', status: 'Active', severity: 'success' },
      { name: 'Om Sound and Light', category: 'Event equipment', onTime: 71, due: '₹ 9,000', status: 'Review', severity: 'warn' },
      { name: 'Sanskar Printers', category: 'Books and calendars', onTime: 93, due: '₹ 0', status: 'Paused', severity: 'secondary' },
    ],
  },
  Sales: {
    periods: ['12 months', '30 days', '7 days'],
    months: MONTHS,
    channels: [
      { name: 'Online', data: [4.2, 4.6, 5.1, 4.9, 5.4, 5.8, 6.1, 6.4, 6.9, 7.6, 11.2, 9.4] },
      { name: 'Mandir', data: [6.8, 6.5, 7.0, 7.2, 7.1, 7.6, 7.9, 8.0, 8.4, 8.9, 12.6, 10.8] },
      { name: 'Events', data: [1.1, 0.9, 1.6, 1.2, 1.4, 2.1, 1.8, 1.7, 2.4, 3.2, 6.9, 4.1] },
    ],
    campaigns: [
      { name: 'Annakut 2026', fund: 'Utsav fund', raised: '₹ 8,40,000', goal: 84, status: 'Live', severity: 'success' },
      { name: 'Mandir renovation', fund: 'Building fund', raised: '₹ 21,60,000', goal: 54, status: 'Live', severity: 'success' },
      { name: 'Bal sabha books', fund: 'Education fund', raised: '₹ 1,20,000', goal: 100, status: 'Closed', severity: 'secondary' },
      { name: 'Flood relief', fund: 'Relief fund', raised: '₹ 3,75,000', goal: 37, status: 'Live', severity: 'success' },
    ],
  },
  Finance: {
    months: MONTHS,
    balance: [{ name: 'Balance', data: [31.2, 32.8, 33.1, 34.6, 35.2, 36.9, 37.4, 38.1, 39.6, 40.2, 44.8, 46.3] }],
    transactions: [
      { name: 'Annakut donations', fund: 'Utsav fund', date: '22 Dec 2026', amount: '+ ₹ 1,24,000', status: 'Received', severity: 'success' },
      { name: 'Shree Flowers', fund: 'Utsav fund', date: '21 Dec 2026', amount: '- ₹ 18,400', status: 'Paid', severity: 'secondary' },
      { name: 'Monthly pledges', fund: 'General fund', date: '20 Dec 2026', amount: '+ ₹ 3,86,500', status: 'Received', severity: 'success' },
      { name: 'Electricity', fund: 'Building fund', date: '18 Dec 2026', amount: '- ₹ 42,300', status: 'Pending', severity: 'warn' },
    ],
  },
  Cards: {
    spending: [
      { label: 'Utsav', value: 184000 },
      { label: 'Kitchen', value: 96000 },
      { label: 'Maintenance', value: 71000 },
      { label: 'Travel', value: 23000 },
    ],
    transactions: [
      { name: 'Annapurna Foods', card: 'Kitchen seva', date: '22 Dec 2026', amount: '₹ 42,750', status: 'Settled', severity: 'success' },
      { name: 'Om Sound and Light', card: 'Utsav', date: '20 Dec 2026', amount: '₹ 9,000', status: 'Pending', severity: 'warn' },
      { name: 'City Hardware', card: 'Maintenance', date: '19 Dec 2026', amount: '₹ 6,480', status: 'Settled', severity: 'success' },
      { name: 'Rail tickets', card: 'Utsav', date: '17 Dec 2026', amount: '₹ 12,600', status: 'Declined', severity: 'danger' },
    ],
  },
  AnalyticsOverview: {
    areas: ['Kitchen', 'Parking', 'Sabha setup', 'Bal sabha', 'Cleaning', 'Welcome desk'],
    sevaHours: [
      { name: 'This year', data: [920, 610, 780, 540, 690, 430] },
      { name: 'Last year', data: [810, 640, 650, 470, 600, 390] },
    ],
    goals: [
      { label: 'Volunteer target', value: 88 },
      { label: 'Training done', value: 71 },
      { label: 'Rota filled', value: 94 },
    ],
  },
  UserStats: {
    months: MONTHS,
    hours: [{ name: 'Seva hours', data: [18, 22, 16, 24, 28, 20, 26, 30, 22, 34, 46, 38] }],
    goals: [
      { label: 'Seva hours', value: 76 },
      { label: 'Sabhas attended', value: 92 },
    ],
  },
};

export const DASHBOARD_TEMPLATES: Record<string, string> = {
  Analytics: `
    <baps-page-header title="Welcome back, Nilesh" description="Sabha attendance and registrations across your centres.">
      <baps-button pageHeaderActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="New sabha" icon="plus" />
    </baps-page-header>
    <div class="app-row">
      <baps-segmented ariaLabel="Period" [options]="periods" [allowEmpty]="false" [ngModel]="'12 months'" />
      <span class="app-grow"></span>
      <baps-button label="Filters" icon="filters" severity="secondary" [outlined]="true" />
    </div>
    <baps-card>
      <baps-card-header title="Sabha attendance" description="Average weekly attendance, all centres" [divider]="false" />
      <baps-line-chart type="area" [labels]="months" [series]="attendance" ariaLabel="Sabha attendance by month, this year and last year" />
    </baps-card>
    <div class="app-grid">
      <baps-metric layout="chart-02" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" [chartData]="[2010, 2080, 2150, 2210, 2330, 2420]" />
      <baps-metric layout="chart-02" label="New members" value="316" change="8%" trend="up" changeLabel="vs last month" [chartData]="[240, 252, 266, 281, 290, 316]" />
      <baps-metric layout="chart-02" label="Seva hours" value="6,430" change="2%" trend="down" changeLabel="vs last month" [chartData]="[6700, 6620, 6580, 6510, 6470, 6430]" />
    </div>
    <baps-table-card title="Recent registrations" description="Members who registered for a sabha this week.">
      <baps-tag bapsTableCardBadge value="5 new" severity="primary" [rounded]="true" />
      <baps-button bapsTableCardActions label="View all" severity="secondary" [outlined]="true" />
      <baps-table [value]="registrations">
        <ng-template pTemplate="header">
          <tr><th>Name</th><th>Mandir</th><th>Sabha</th><th>Date</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.name }}</td>
            <td>{{ row.mandir }}</td>
            <td>{{ row.sabha }}</td>
            <td>{{ row.date }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.status === 'Confirmed' ? 'success' : row.status === 'Waitlist' ? 'warn' : 'secondary'" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  SiteTraffic: `
    <baps-page-header title="Website visits" description="Visits to the mandir website and app over the last 12 months.">
      <baps-button pageHeaderActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric label="Visitors" value="48,210" change="9%" trend="up" changeLabel="vs last month" />
      <baps-metric label="Page views" value="1,62,400" change="6%" trend="up" changeLabel="vs last month" />
      <baps-metric label="Average visit" value="3m 12s" change="2%" trend="up" changeLabel="vs last month" />
      <baps-metric label="Bounce rate" value="38%" change="3%" trend="down" changeLabel="vs last month" />
    </div>
    <div class="app-split">
      <baps-card>
        <baps-card-header title="Visitors" description="Website and app, by month" [divider]="false" />
        <baps-line-chart [labels]="months" [series]="visits" ariaLabel="Visitors by month, website and app" />
      </baps-card>
      <baps-card>
        <baps-card-header title="Traffic sources" description="Where this month's visitors came from" [divider]="false" />
        <baps-pie-chart [data]="sources" legend="bottom" centerLabel="Visitors" centerValue="48,210" ariaLabel="Visitors by traffic source" />
      </baps-card>
    </div>
    <baps-table-card title="Top pages" description="The most visited pages this month.">
      <baps-table [value]="pages">
        <ng-template pTemplate="header">
          <tr><th>Page</th><th>Visitors</th><th>Average time</th><th>Change</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.page }}</td>
            <td>{{ row.visitors }}</td>
            <td>{{ row.time }}</td>
            <td><baps-tag [value]="row.change" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Ecommerce: `
    <baps-page-header title="Bookstall sales" description="Books, murtis and prasad sold at the mandir and online.">
      <baps-button pageHeaderActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add product" icon="plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric layout="icon-02" icon="wallet-money" label="Revenue" value="₹ 12,46,000" change="18%" trend="up" changeLabel="vs last month" />
      <baps-metric layout="icon-02" icon="shopping-cart" label="Orders" value="1,342" change="11%" trend="up" changeLabel="vs last month" />
      <baps-metric layout="icon-02" icon="box" label="Items in stock" value="4,870" change="5%" trend="down" changeLabel="vs last month" />
    </div>
    <baps-card>
      <baps-card-header title="Sales by month" description="In thousands of rupees" [divider]="false" />
      <baps-bar-chart [labels]="months" [series]="sales" [stacked]="true" ariaLabel="Bookstall sales by month and category, in thousands of rupees" />
    </baps-card>
    <div class="app-split">
      <baps-table-card title="Recent orders" description="Orders placed in the last 24 hours.">
        <baps-button bapsTableCardActions label="View all" severity="secondary" [outlined]="true" />
        <baps-table [value]="orders">
          <ng-template pTemplate="header">
            <tr><th>Order</th><th>Customer</th><th>Items</th><th style="text-align: right">Total</th><th>Status</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-row>
            <tr>
              <td>{{ row.id }}</td>
              <td>{{ row.customer }}</td>
              <td>{{ row.items }}</td>
              <td style="text-align: right">{{ row.total }}</td>
              <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            </tr>
          </ng-template>
        </baps-table>
      </baps-table-card>
      <baps-card>
        <baps-card-header title="Top categories" [divider]="false" />
        <baps-pie-chart [data]="categories" legend="bottom" ariaLabel="Units sold by category this year" />
      </baps-card>
    </div>`,

  Customers: `
    <baps-page-header title="Members" description="Who is joining, and how members take part.">
      <baps-button pageHeaderActions label="Import" icon="upload" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add member" icon="user-plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric layout="icon-01" icon="users-2" label="Total members" value="96,500" change="4%" trend="up" changeLabel="vs last month" />
      <baps-metric layout="icon-01" icon="user-plus" label="New this month" value="316" change="8%" trend="up" changeLabel="vs last month" />
      <baps-metric layout="icon-01" icon="user-cross" label="Lapsed" value="42" change="12%" trend="down" changeLabel="vs last month" />
    </div>
    <div class="app-split">
      <baps-table-card title="New members" description="Joined in the last two weeks.">
        <baps-button bapsTableCardActions icon="more" severity="secondary" [text]="true" ariaLabel="More actions" />
        <baps-table [value]="members">
          <ng-template pTemplate="header">
            <tr><th>Name</th><th>Mandir</th><th>Joined</th><th>Status</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-row>
            <tr>
              <td><baps-avatar-label-group size="sm" [name]="row.name" [supportingText]="row.email" /></td>
              <td>{{ row.mandir }}</td>
              <td>{{ row.joined }}</td>
              <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            </tr>
          </ng-template>
        </baps-table>
      </baps-table-card>
      <baps-card>
        <baps-card-header title="Engagement" description="Share of active members, this quarter" [divider]="false" />
        <baps-activity-gauge [data]="engagement" label="Members" value="96,500" ariaLabel="Member engagement, percent of active members" />
      </baps-card>
    </div>`,

  Organisation: `
    <baps-page-header title="Mandir network" description="Centres, volunteers and members in every region.">
      <baps-button pageHeaderActions label="Share" icon="share" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Add centre" icon="plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric label="Centres" value="128" change="3%" trend="up" changeLabel="vs last year" />
      <baps-metric label="Mandirs" value="41" change="0%" trend="neutral" changeLabel="vs last year" />
      <baps-metric label="Volunteers" value="18,240" change="7%" trend="up" changeLabel="vs last year" />
      <baps-metric label="Members" value="96,500" change="4%" trend="up" changeLabel="vs last year" />
    </div>
    <div class="app-split">
      <baps-card>
        <baps-card-header title="Members by region" [divider]="false" />
        <baps-bar-chart orientation="horizontal" [labels]="regions" [series]="regionMembers" ariaLabel="Members by region" />
      </baps-card>
      <baps-sidebar-card tone="brand" heading="Annual report ready" text="The 2026 network report is ready to review before it goes to the trustees.">
        <div bapsSidebarCardActions class="app-row">
          <baps-button [link]="true" severity="secondary" label="Later" />
          <baps-button [link]="true" label="Open report" />
        </div>
      </baps-sidebar-card>
    </div>
    <baps-table-card title="Centres" description="Largest centres by volunteers.">
      <baps-table [value]="centres">
        <ng-template pTemplate="header">
          <tr><th>Centre</th><th>Region</th><th>Volunteers</th><th>Weekly sabhas</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.centre }}</td>
            <td>{{ row.region }}</td>
            <td>{{ row.volunteers }}</td>
            <td>{{ row.sabhas }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Vendors: `
    <baps-page-header title="Suppliers" description="Who supplies the mandir, and how reliably.">
      <baps-button pageHeaderActions label="Add supplier" icon="plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric layout="icon-03" icon="delivery" label="Deliveries this month" value="214" change="6%" trend="up" />
      <baps-metric layout="icon-03" icon="clock" label="On time" value="91%" change="2%" trend="up" />
      <baps-metric layout="icon-03" icon="bill-list" label="Outstanding" value="₹ 70,150" change="9%" trend="down" />
    </div>
    <baps-table-card title="All suppliers" description="Sorted by amount due.">
      <baps-tag bapsTableCardBadge value="4 suppliers" severity="secondary" [rounded]="true" />
      <baps-button bapsTableCardActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
      <baps-table [value]="suppliers">
        <ng-template pTemplate="header">
          <tr><th>Supplier</th><th>On-time deliveries</th><th style="text-align: right">Due</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td><baps-avatar-label-group size="sm" [name]="row.name" [supportingText]="row.category" /></td>
            <td><baps-progressbar [value]="row.onTime" [showValue]="true" [ariaLabel]="row.name + ' on-time deliveries'" /></td>
            <td style="text-align: right">{{ row.due }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Sales: `
    <baps-page-header title="Donation campaigns" description="What each campaign has raised, and through which channel.">
      <baps-button pageHeaderActions label="New campaign" icon="plus" />
    </baps-page-header>
    <baps-segmented ariaLabel="Period" [options]="periods" [allowEmpty]="false" [ngModel]="'12 months'" />
    <div class="app-grid">
      <baps-metric layout="chart-01" label="Raised" value="₹ 1,24,60,000" change="14%" trend="up" [chartData]="[82, 88, 91, 96, 104, 112, 124]" />
      <baps-metric layout="chart-01" label="Donors" value="8,412" change="9%" trend="up" [chartData]="[6900, 7120, 7400, 7650, 7900, 8120, 8412]" />
      <baps-metric layout="chart-01" label="Average gift" value="₹ 1,481" change="3%" trend="down" [chartData]="[1560, 1540, 1530, 1510, 1500, 1490, 1481]" />
    </div>
    <baps-card>
      <baps-card-header title="Raised by channel" description="In lakh rupees" [divider]="false" />
      <baps-bar-chart [labels]="months" [series]="channels" [stacked]="true" ariaLabel="Donations by month and channel, in lakh rupees" />
    </baps-card>
    <baps-table-card title="Campaigns" description="Progress towards each goal.">
      <baps-table [value]="campaigns">
        <ng-template pTemplate="header">
          <tr><th>Campaign</th><th>Fund</th><th style="text-align: right">Raised</th><th>Goal</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.name }}</td>
            <td>{{ row.fund }}</td>
            <td style="text-align: right">{{ row.raised }}</td>
            <td><baps-progressbar [value]="row.goal" [showValue]="true" [ariaLabel]="row.name + ' goal reached'" /></td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Finance: `
    <baps-page-header title="Funds" description="Balances and movements across the mandir's funds.">
      <baps-button pageHeaderActions label="Transfer" icon="transfer-horizontal" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Record payment" icon="plus" />
    </baps-page-header>
    <div class="app-split">
      <baps-card>
        <baps-card-header title="Total balance" description="All funds, in lakh rupees" [divider]="false" />
        <div class="app-row">
          <span class="app-figure">₹ 46,30,000</span>
          <baps-tag value="+3.4%" severity="success" [rounded]="true" />
        </div>
        <baps-line-chart type="area" [labels]="months" [series]="balance" [height]="200" ariaLabel="Total balance by month, in lakh rupees" />
      </baps-card>
      <baps-card>
        <baps-card-header title="Seva card" description="Kitchen seva purchases" [divider]="false" />
        <baps-credit-card company="Kitchen seva" cardNumber="1234 1234 1234 1234" cardHolder="Annapurna kitchen" cardExpiration="06/28" ariaLabel="Kitchen seva card ending 1234" />
        <div class="app-row" style="margin-top: var(--space-4)">
          <baps-button label="Freeze card" severity="secondary" [outlined]="true" />
          <baps-button label="Statements" severity="secondary" [text]="true" />
        </div>
      </baps-card>
    </div>
    <baps-table-card title="Recent transactions" description="Money in and out this week.">
      <baps-button bapsTableCardActions label="View all" severity="secondary" [outlined]="true" />
      <baps-table [value]="transactions">
        <ng-template pTemplate="header">
          <tr><th>Transaction</th><th>Fund</th><th>Date</th><th style="text-align: right">Amount</th><th>Status</th></tr>
        </ng-template>
        <ng-template pTemplate="body" let-row>
          <tr>
            <td>{{ row.name }}</td>
            <td>{{ row.fund }}</td>
            <td>{{ row.date }}</td>
            <td style="text-align: right">{{ row.amount }}</td>
            <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
          </tr>
        </ng-template>
      </baps-table>
    </baps-table-card>`,

  Cards: `
    <baps-page-header title="Seva cards" description="Spending cards issued to seva teams.">
      <baps-button pageHeaderActions label="Issue card" icon="plus" />
    </baps-page-header>
    <div class="app-row" style="gap: var(--space-6)">
      <baps-credit-card type="brand-dark" company="Utsav" cardNumber="1234 1234 1234 4821" cardHolder="Utsav team" cardExpiration="06/28" ariaLabel="Utsav card ending 4821" />
      <baps-credit-card type="gray-dark" company="Kitchen seva" cardNumber="1234 1234 1234 1234" cardHolder="Annapurna kitchen" cardExpiration="09/27" ariaLabel="Kitchen seva card ending 1234" />
      <baps-credit-card type="gradient-strip" company="Maintenance" cardNumber="1234 1234 1234 7730" cardHolder="Building team" cardExpiration="01/29" ariaLabel="Maintenance card ending 7730" />
    </div>
    <div class="app-split">
      <baps-table-card title="Card transactions" description="All cards, this month.">
        <baps-table [value]="transactions">
          <ng-template pTemplate="header">
            <tr><th>Merchant</th><th>Card</th><th>Date</th><th style="text-align: right">Amount</th><th>Status</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-row>
            <tr>
              <td>{{ row.name }}</td>
              <td>{{ row.card }}</td>
              <td>{{ row.date }}</td>
              <td style="text-align: right">{{ row.amount }}</td>
              <td><baps-tag [value]="row.status" [severity]="row.severity" [rounded]="true" /></td>
            </tr>
          </ng-template>
        </baps-table>
      </baps-table-card>
      <baps-card>
        <baps-card-header title="Spending by team" description="This month" [divider]="false" />
        <baps-pie-chart [data]="spending" legend="bottom" centerLabel="Spent" centerValue="₹ 3,74,000" ariaLabel="Card spending by team this month, in rupees" />
      </baps-card>
    </div>`,

  AnalyticsOverview: `
    <baps-page-header title="Seva overview" description="Seva hours by area, against last year and this year's goals." />
    <div class="app-grid">
      <baps-metric layout="chart-03" label="Seva hours" value="3,970" change="11%" trend="up" [chartData]="[3100, 3300, 3420, 3610, 3790, 3970]" />
      <baps-metric layout="chart-03" label="Volunteers" value="2,420" change="12%" trend="up" [chartData]="[2010, 2080, 2150, 2210, 2330, 2420]" />
      <baps-metric layout="chart-03" label="Shifts filled" value="94%" change="1%" trend="up" [chartData]="[89, 90, 92, 91, 93, 94]" />
      <baps-metric layout="chart-03" label="No-shows" value="38" change="6%" trend="down" [chartData]="[52, 49, 47, 44, 40, 38]" />
    </div>
    <div class="app-split">
      <baps-card>
        <baps-card-header title="Seva hours by area" [divider]="false" />
        <baps-radar-chart [labels]="areas" [series]="sevaHours" ariaLabel="Seva hours by area, this year and last year" />
      </baps-card>
      <baps-card>
        <baps-card-header title="Goals" description="Percent of this year's target" [divider]="false" />
        <baps-activity-gauge [data]="goals" label="On track" value="3 of 3" ariaLabel="Progress towards this year's seva goals, percent" />
      </baps-card>
    </div>`,

  UserStats: `
    <baps-page-header title="Meera Joshi" description="Volunteer since 2018, Chicago" avatarLabel="MJ">
      <baps-button pageHeaderActions label="Message" icon="chat" severity="secondary" [outlined]="true" />
      <baps-button pageHeaderActions label="Assign seva" icon="plus" />
    </baps-page-header>
    <div class="app-grid">
      <baps-metric layout="icon-04" icon="clock" label="Seva hours this year" value="324" change="18%" trend="up" />
      <baps-metric layout="icon-04" icon="calendar" label="Sabhas attended" value="46 of 50" change="4%" trend="up" />
      <baps-metric layout="icon-04" icon="hand-heart" label="Seva teams" value="3" change="0%" trend="neutral" />
    </div>
    <div class="app-split">
      <baps-card>
        <baps-card-header title="Seva hours by month" [divider]="false" />
        <baps-bar-chart [labels]="months" [series]="hours" ariaLabel="Meera Joshi's seva hours by month" />
      </baps-card>
      <baps-card>
        <baps-card-header title="Yearly goals" [divider]="false" />
        <baps-activity-gauge [data]="goals" label="Goals" value="2" size="sm" ariaLabel="Meera Joshi's progress towards yearly goals, percent" />
      </baps-card>
    </div>`,
};

const REACT: Record<string, string> = {
  Analytics: `import {
  BapsButton, BapsCard, BapsCardHeader, BapsLineChart, BapsMetric, BapsPageHeader,
  BapsSegmented, BapsTable, BapsTableCard, BapsTag, type BapsTableColumn,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';

type Registration = { name: string; mandir: string; sabha: string; date: string; status: string };

const MONTHS = ${JSON.stringify(MONTHS)};
const ATTENDANCE = ${JSON.stringify(DASHBOARD_DATA['Analytics']['attendance'])};
const REGISTRATIONS: Registration[] = ${JSON.stringify(DASHBOARD_DATA['Analytics']['registrations'])};
const SEVERITY = { Confirmed: 'success', Waitlist: 'warn', Cancelled: 'secondary' } as const;
const COLUMNS: BapsTableColumn<Registration>[] = [
  { field: 'name', header: 'Name' },
  { field: 'mandir', header: 'Mandir' },
  { field: 'sabha', header: 'Sabha' },
  { field: 'date', header: 'Date' },
  { field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={SEVERITY[row.status as keyof typeof SEVERITY]} rounded /> },
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader
        title="Welcome back, Nilesh"
        description="Sabha attendance and registrations across your centres."
        actions={
          <>
            <BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />
            <BapsButton label="New sabha" icon="plus" />
          </>
        }
      />
      <div className="app-row">
        <BapsSegmented ariaLabel="Period" options={['12 months', '30 days', '7 days']} allowEmpty={false} defaultValue="12 months" />
        <span className="app-grow" />
        <BapsButton label="Filters" icon="filters" severity="secondary" outlined />
      </div>
      <BapsCard>
        <BapsCardHeader title="Sabha attendance" description="Average weekly attendance, all centres" divider={false} />
        <BapsLineChart type="area" labels={MONTHS} series={ATTENDANCE} aria-label="Sabha attendance by month, this year and last year" />
      </BapsCard>
      <div className="app-grid">
        <BapsMetric layout="chart-02" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" chartData={[2010, 2080, 2150, 2210, 2330, 2420]} />
        <BapsMetric layout="chart-02" label="New members" value="316" change="8%" trend="up" changeLabel="vs last month" chartData={[240, 252, 266, 281, 290, 316]} />
        <BapsMetric layout="chart-02" label="Seva hours" value="6,430" change="2%" trend="down" changeLabel="vs last month" chartData={[6700, 6620, 6580, 6510, 6470, 6430]} />
      </div>
      <BapsTableCard
        title="Recent registrations"
        description="Members who registered for a sabha this week."
        badge={<BapsTag value="5 new" severity="contrast" rounded />}
        actions={<BapsButton label="View all" severity="secondary" outlined />}
      >
        <BapsTable columns={COLUMNS} value={REGISTRATIONS} />
      </BapsTableCard>
    </AppShell>
  );
}`,
};

/** The data of one page field as a TS literal, for the React snippets. */
const j = (key: string, field: string) => JSON.stringify(DASHBOARD_DATA[key][field]);
const TAG_COLUMN = `{ field: 'status', header: 'Status', body: (row) => <BapsTag value={row.status} severity={row.severity} rounded /> }`;
const HEAD = (names: string) => `import {
  ${names}, type BapsTableColumn, type BapsTagSeverity,
} from '@org/ui-kit-react';
import { AppShell } from './app-shell';`;

Object.assign(REACT, {
  SiteTraffic: `${HEAD('BapsButton, BapsCard, BapsCardHeader, BapsLineChart, BapsMetric, BapsPageHeader, BapsPieChart, BapsTable, BapsTableCard, BapsTag')}

type TopPage = { page: string; visitors: string; time: string; change: string; severity: BapsTagSeverity };

const MONTHS = ${JSON.stringify(MONTHS)};
const VISITS = ${j('SiteTraffic', 'visits')};
const SOURCES = ${j('SiteTraffic', 'sources')};
const PAGES: TopPage[] = ${j('SiteTraffic', 'pages')};
const COLUMNS: BapsTableColumn<TopPage>[] = [
  { field: 'page', header: 'Page' },
  { field: 'visitors', header: 'Visitors' },
  { field: 'time', header: 'Average time' },
  { field: 'change', header: 'Change', body: (row) => <BapsTag value={row.change} severity={row.severity} rounded /> },
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader
        title="Website visits"
        description="Visits to the mandir website and app over the last 12 months."
        actions={<BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />}
      />
      <div className="app-grid">
        <BapsMetric label="Visitors" value="48,210" change="9%" trend="up" changeLabel="vs last month" />
        <BapsMetric label="Page views" value="1,62,400" change="6%" trend="up" changeLabel="vs last month" />
        <BapsMetric label="Average visit" value="3m 12s" change="2%" trend="up" changeLabel="vs last month" />
        <BapsMetric label="Bounce rate" value="38%" change="3%" trend="down" changeLabel="vs last month" />
      </div>
      <div className="app-split">
        <BapsCard>
          <BapsCardHeader title="Visitors" description="Website and app, by month" divider={false} />
          <BapsLineChart labels={MONTHS} series={VISITS} aria-label="Visitors by month, website and app" />
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Traffic sources" description="Where this month's visitors came from" divider={false} />
          <BapsPieChart data={SOURCES} legend="bottom" centerLabel="Visitors" centerValue="48,210" aria-label="Visitors by traffic source" />
        </BapsCard>
      </div>
      <BapsTableCard title="Top pages" description="The most visited pages this month.">
        <BapsTable columns={COLUMNS} value={PAGES} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Ecommerce: `${HEAD('BapsBarChart, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsPieChart, BapsTable, BapsTableCard, BapsTag')}

type Order = { id: string; customer: string; items: string; total: string; status: string; severity: BapsTagSeverity };

const MONTHS = ${JSON.stringify(MONTHS)};
const SALES = ${j('Ecommerce', 'sales')};
const CATEGORIES = ${j('Ecommerce', 'categories')};
const ORDERS: Order[] = ${j('Ecommerce', 'orders')};
const COLUMNS: BapsTableColumn<Order>[] = [
  { field: 'id', header: 'Order' },
  { field: 'customer', header: 'Customer' },
  { field: 'items', header: 'Items' },
  { field: 'total', header: 'Total', align: 'right' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader
        title="Bookstall sales"
        description="Books, murtis and prasad sold at the mandir and online."
        actions={
          <>
            <BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />
            <BapsButton label="Add product" icon="plus" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric layout="icon-02" icon="wallet-money" label="Revenue" value="₹ 12,46,000" change="18%" trend="up" changeLabel="vs last month" />
        <BapsMetric layout="icon-02" icon="shopping-cart" label="Orders" value="1,342" change="11%" trend="up" changeLabel="vs last month" />
        <BapsMetric layout="icon-02" icon="box" label="Items in stock" value="4,870" change="5%" trend="down" changeLabel="vs last month" />
      </div>
      <BapsCard>
        <BapsCardHeader title="Sales by month" description="In thousands of rupees" divider={false} />
        <BapsBarChart labels={MONTHS} series={SALES} stacked aria-label="Bookstall sales by month and category, in thousands of rupees" />
      </BapsCard>
      <div className="app-split">
        <BapsTableCard
          title="Recent orders"
          description="Orders placed in the last 24 hours."
          actions={<BapsButton label="View all" severity="secondary" outlined />}
        >
          <BapsTable columns={COLUMNS} value={ORDERS} />
        </BapsTableCard>
        <BapsCard>
          <BapsCardHeader title="Top categories" divider={false} />
          <BapsPieChart data={CATEGORIES} legend="bottom" aria-label="Units sold by category this year" />
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  Customers: `${HEAD('BapsActivityGauge, BapsAvatarLabelGroup, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsTable, BapsTableCard, BapsTag')}

type Member = { name: string; email: string; mandir: string; joined: string; status: string; severity: BapsTagSeverity };

const ENGAGEMENT = ${j('Customers', 'engagement')};
const MEMBERS: Member[] = ${j('Customers', 'members')};
const COLUMNS: BapsTableColumn<Member>[] = [
  { field: 'name', header: 'Name', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.name} supportingText={row.email} /> },
  { field: 'mandir', header: 'Mandir' },
  { field: 'joined', header: 'Joined' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Members">
      <BapsPageHeader
        title="Members"
        description="Who is joining, and how members take part."
        actions={
          <>
            <BapsButton label="Import" icon="upload" severity="secondary" outlined />
            <BapsButton label="Add member" icon="user-plus" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric layout="icon-01" icon="users-2" label="Total members" value="96,500" change="4%" trend="up" changeLabel="vs last month" />
        <BapsMetric layout="icon-01" icon="user-plus" label="New this month" value="316" change="8%" trend="up" changeLabel="vs last month" />
        <BapsMetric layout="icon-01" icon="user-cross" label="Lapsed" value="42" change="12%" trend="down" changeLabel="vs last month" />
      </div>
      <div className="app-split">
        <BapsTableCard
          title="New members"
          description="Joined in the last two weeks."
          actions={<BapsButton icon="more" variant="ghost" severity="secondary" aria-label="More actions" />}
        >
          <BapsTable columns={COLUMNS} value={MEMBERS} />
        </BapsTableCard>
        <BapsCard>
          <BapsCardHeader title="Engagement" description="Share of active members, this quarter" divider={false} />
          <BapsActivityGauge data={ENGAGEMENT} label="Members" value="96,500" aria-label="Member engagement, percent of active members" />
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  Organisation: `${HEAD('BapsBarChart, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsSidebarCard, BapsTable, BapsTableCard, BapsTag')}

type Centre = { centre: string; region: string; volunteers: string; sabhas: number; status: string; severity: BapsTagSeverity };

const REGIONS = ${j('Organisation', 'regions')};
const REGION_MEMBERS = ${j('Organisation', 'regionMembers')};
const CENTRES: Centre[] = ${j('Organisation', 'centres')};
const COLUMNS: BapsTableColumn<Centre>[] = [
  { field: 'centre', header: 'Centre' },
  { field: 'region', header: 'Region' },
  { field: 'volunteers', header: 'Volunteers' },
  { field: 'sabhas', header: 'Weekly sabhas' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader
        title="Mandir network"
        description="Centres, volunteers and members in every region."
        actions={
          <>
            <BapsButton label="Share" icon="share" severity="secondary" outlined />
            <BapsButton label="Add centre" icon="plus" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric label="Centres" value="128" change="3%" trend="up" changeLabel="vs last year" />
        <BapsMetric label="Mandirs" value="41" change="0%" trend="neutral" changeLabel="vs last year" />
        <BapsMetric label="Volunteers" value="18,240" change="7%" trend="up" changeLabel="vs last year" />
        <BapsMetric label="Members" value="96,500" change="4%" trend="up" changeLabel="vs last year" />
      </div>
      <div className="app-split">
        <BapsCard>
          <BapsCardHeader title="Members by region" divider={false} />
          <BapsBarChart orientation="horizontal" labels={REGIONS} series={REGION_MEMBERS} aria-label="Members by region" />
        </BapsCard>
        <BapsSidebarCard
          tone="brand"
          heading="Annual report ready"
          text="The 2026 network report is ready to review before it goes to the trustees."
          actions={
            <div className="app-row">
              <BapsButton variant="link" severity="secondary" label="Later" />
              <BapsButton variant="link" label="Open report" />
            </div>
          }
        />
      </div>
      <BapsTableCard title="Centres" description="Largest centres by volunteers.">
        <BapsTable columns={COLUMNS} value={CENTRES} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Vendors: `${HEAD('BapsAvatarLabelGroup, BapsButton, BapsMetric, BapsPageHeader, BapsProgressBar, BapsTable, BapsTableCard, BapsTag')}

type Supplier = { name: string; category: string; onTime: number; due: string; status: string; severity: BapsTagSeverity };

const SUPPLIERS: Supplier[] = ${j('Vendors', 'suppliers')};
const COLUMNS: BapsTableColumn<Supplier>[] = [
  { field: 'name', header: 'Supplier', body: (row) => <BapsAvatarLabelGroup size="sm" name={row.name} supportingText={row.category} /> },
  { field: 'onTime', header: 'On-time deliveries', body: (row) => <BapsProgressBar value={row.onTime} showValue aria-label={row.name + ' on-time deliveries'} /> },
  { field: 'due', header: 'Due', align: 'right' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Dashboard">
      <BapsPageHeader title="Suppliers" description="Who supplies the mandir, and how reliably." actions={<BapsButton label="Add supplier" icon="plus" />} />
      <div className="app-grid">
        <BapsMetric layout="icon-03" icon="delivery" label="Deliveries this month" value="214" change="6%" trend="up" />
        <BapsMetric layout="icon-03" icon="clock" label="On time" value="91%" change="2%" trend="up" />
        <BapsMetric layout="icon-03" icon="bill-list" label="Outstanding" value="₹ 70,150" change="9%" trend="down" />
      </div>
      <BapsTableCard
        title="All suppliers"
        description="Sorted by amount due."
        badge={<BapsTag value="4 suppliers" severity="secondary" rounded />}
        actions={<BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />}
      >
        <BapsTable columns={COLUMNS} value={SUPPLIERS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Sales: `${HEAD('BapsBarChart, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsProgressBar, BapsSegmented, BapsTable, BapsTableCard, BapsTag')}

type Campaign = { name: string; fund: string; raised: string; goal: number; status: string; severity: BapsTagSeverity };

const MONTHS = ${JSON.stringify(MONTHS)};
const CHANNELS = ${j('Sales', 'channels')};
const CAMPAIGNS: Campaign[] = ${j('Sales', 'campaigns')};
const COLUMNS: BapsTableColumn<Campaign>[] = [
  { field: 'name', header: 'Campaign' },
  { field: 'fund', header: 'Fund' },
  { field: 'raised', header: 'Raised', align: 'right' },
  { field: 'goal', header: 'Goal', body: (row) => <BapsProgressBar value={row.goal} showValue aria-label={row.name + ' goal reached'} /> },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Donations">
      <BapsPageHeader
        title="Donation campaigns"
        description="What each campaign has raised, and through which channel."
        actions={<BapsButton label="New campaign" icon="plus" />}
      />
      <BapsSegmented ariaLabel="Period" options={['12 months', '30 days', '7 days']} allowEmpty={false} defaultValue="12 months" />
      <div className="app-grid">
        <BapsMetric layout="chart-01" label="Raised" value="₹ 1,24,60,000" change="14%" trend="up" chartData={[82, 88, 91, 96, 104, 112, 124]} />
        <BapsMetric layout="chart-01" label="Donors" value="8,412" change="9%" trend="up" chartData={[6900, 7120, 7400, 7650, 7900, 8120, 8412]} />
        <BapsMetric layout="chart-01" label="Average gift" value="₹ 1,481" change="3%" trend="down" chartData={[1560, 1540, 1530, 1510, 1500, 1490, 1481]} />
      </div>
      <BapsCard>
        <BapsCardHeader title="Raised by channel" description="In lakh rupees" divider={false} />
        <BapsBarChart labels={MONTHS} series={CHANNELS} stacked aria-label="Donations by month and channel, in lakh rupees" />
      </BapsCard>
      <BapsTableCard title="Campaigns" description="Progress towards each goal.">
        <BapsTable columns={COLUMNS} value={CAMPAIGNS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Finance: `${HEAD('BapsButton, BapsCard, BapsCardHeader, BapsCreditCard, BapsLineChart, BapsPageHeader, BapsTable, BapsTableCard, BapsTag')}

type Transaction = { name: string; fund: string; date: string; amount: string; status: string; severity: BapsTagSeverity };

const MONTHS = ${JSON.stringify(MONTHS)};
const BALANCE = ${j('Finance', 'balance')};
const TRANSACTIONS: Transaction[] = ${j('Finance', 'transactions')};
const COLUMNS: BapsTableColumn<Transaction>[] = [
  { field: 'name', header: 'Transaction' },
  { field: 'fund', header: 'Fund' },
  { field: 'date', header: 'Date' },
  { field: 'amount', header: 'Amount', align: 'right' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Donations">
      <BapsPageHeader
        title="Funds"
        description="Balances and movements across the mandir's funds."
        actions={
          <>
            <BapsButton label="Transfer" icon="transfer-horizontal" severity="secondary" outlined />
            <BapsButton label="Record payment" icon="plus" />
          </>
        }
      />
      <div className="app-split">
        <BapsCard>
          <BapsCardHeader title="Total balance" description="All funds, in lakh rupees" divider={false} />
          <div className="app-row">
            <span className="app-figure">₹ 46,30,000</span>
            <BapsTag value="+3.4%" severity="success" rounded />
          </div>
          <BapsLineChart type="area" labels={MONTHS} series={BALANCE} height={200} aria-label="Total balance by month, in lakh rupees" />
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Seva card" description="Kitchen seva purchases" divider={false} />
          <BapsCreditCard company="Kitchen seva" cardNumber="1234 1234 1234 1234" cardHolder="Annapurna kitchen" cardExpiration="06/28" aria-label="Kitchen seva card ending 1234" />
          <div className="app-row" style={{ marginTop: 'var(--space-4)' }}>
            <BapsButton label="Freeze card" severity="secondary" outlined />
            <BapsButton label="Statements" severity="secondary" variant="ghost" />
          </div>
        </BapsCard>
      </div>
      <BapsTableCard
        title="Recent transactions"
        description="Money in and out this week."
        actions={<BapsButton label="View all" severity="secondary" outlined />}
      >
        <BapsTable columns={COLUMNS} value={TRANSACTIONS} />
      </BapsTableCard>
    </AppShell>
  );
}`,

  Cards: `${HEAD('BapsButton, BapsCard, BapsCardHeader, BapsCreditCard, BapsPageHeader, BapsPieChart, BapsTable, BapsTableCard, BapsTag')}

type CardTransaction = { name: string; card: string; date: string; amount: string; status: string; severity: BapsTagSeverity };

const SPENDING = ${j('Cards', 'spending')};
const TRANSACTIONS: CardTransaction[] = ${j('Cards', 'transactions')};
const COLUMNS: BapsTableColumn<CardTransaction>[] = [
  { field: 'name', header: 'Merchant' },
  { field: 'card', header: 'Card' },
  { field: 'date', header: 'Date' },
  { field: 'amount', header: 'Amount', align: 'right' },
  ${TAG_COLUMN},
];

export function Example() {
  return (
    <AppShell active="Donations">
      <BapsPageHeader title="Seva cards" description="Spending cards issued to seva teams." actions={<BapsButton label="Issue card" icon="plus" />} />
      <div className="app-row" style={{ gap: 'var(--space-6)' }}>
        <BapsCreditCard type="brand-dark" company="Utsav" cardNumber="1234 1234 1234 4821" cardHolder="Utsav team" cardExpiration="06/28" aria-label="Utsav card ending 4821" />
        <BapsCreditCard type="gray-dark" company="Kitchen seva" cardNumber="1234 1234 1234 1234" cardHolder="Annapurna kitchen" cardExpiration="09/27" aria-label="Kitchen seva card ending 1234" />
        <BapsCreditCard type="gradient-strip" company="Maintenance" cardNumber="1234 1234 1234 7730" cardHolder="Building team" cardExpiration="01/29" aria-label="Maintenance card ending 7730" />
      </div>
      <div className="app-split">
        <BapsTableCard title="Card transactions" description="All cards, this month.">
          <BapsTable columns={COLUMNS} value={TRANSACTIONS} />
        </BapsTableCard>
        <BapsCard>
          <BapsCardHeader title="Spending by team" description="This month" divider={false} />
          <BapsPieChart data={SPENDING} legend="bottom" centerLabel="Spent" centerValue="₹ 3,74,000" aria-label="Card spending by team this month, in rupees" />
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  AnalyticsOverview: `import { BapsActivityGauge, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader, BapsRadarChart } from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const AREAS = ${j('AnalyticsOverview', 'areas')};
const SEVA_HOURS = ${j('AnalyticsOverview', 'sevaHours')};
const GOALS = ${j('AnalyticsOverview', 'goals')};

export function Example() {
  return (
    <AppShell active="Seva">
      <BapsPageHeader title="Seva overview" description="Seva hours by area, against last year and this year's goals." />
      <div className="app-grid">
        <BapsMetric layout="chart-03" label="Seva hours" value="3,970" change="11%" trend="up" chartData={[3100, 3300, 3420, 3610, 3790, 3970]} />
        <BapsMetric layout="chart-03" label="Volunteers" value="2,420" change="12%" trend="up" chartData={[2010, 2080, 2150, 2210, 2330, 2420]} />
        <BapsMetric layout="chart-03" label="Shifts filled" value="94%" change="1%" trend="up" chartData={[89, 90, 92, 91, 93, 94]} />
        <BapsMetric layout="chart-03" label="No-shows" value="38" change="6%" trend="down" chartData={[52, 49, 47, 44, 40, 38]} />
      </div>
      <div className="app-split">
        <BapsCard>
          <BapsCardHeader title="Seva hours by area" divider={false} />
          <BapsRadarChart labels={AREAS} series={SEVA_HOURS} aria-label="Seva hours by area, this year and last year" />
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Goals" description="Percent of this year's target" divider={false} />
          <BapsActivityGauge data={GOALS} label="On track" value="3 of 3" aria-label="Progress towards this year's seva goals, percent" />
        </BapsCard>
      </div>
    </AppShell>
  );
}`,

  UserStats: `import { BapsActivityGauge, BapsBarChart, BapsButton, BapsCard, BapsCardHeader, BapsMetric, BapsPageHeader } from '@org/ui-kit-react';
import { AppShell } from './app-shell';

const MONTHS = ${JSON.stringify(MONTHS)};
const HOURS = ${j('UserStats', 'hours')};
const GOALS = ${j('UserStats', 'goals')};

export function Example() {
  return (
    <AppShell active="Members">
      <BapsPageHeader
        title="Meera Joshi"
        description="Volunteer since 2018, Chicago"
        avatarLabel="MJ"
        actions={
          <>
            <BapsButton label="Message" icon="chat" severity="secondary" outlined />
            <BapsButton label="Assign seva" icon="plus" />
          </>
        }
      />
      <div className="app-grid">
        <BapsMetric layout="icon-04" icon="clock" label="Seva hours this year" value="324" change="18%" trend="up" />
        <BapsMetric layout="icon-04" icon="calendar" label="Sabhas attended" value="46 of 50" change="4%" trend="up" />
        <BapsMetric layout="icon-04" icon="hand-heart" label="Seva teams" value="3" change="0%" trend="neutral" />
      </div>
      <div className="app-split">
        <BapsCard>
          <BapsCardHeader title="Seva hours by month" divider={false} />
          <BapsBarChart labels={MONTHS} series={HOURS} aria-label="Meera Joshi's seva hours by month" />
        </BapsCard>
        <BapsCard>
          <BapsCardHeader title="Yearly goals" divider={false} />
          <BapsActivityGauge data={GOALS} label="Goals" value="2" size="sm" aria-label="Meera Joshi's progress towards yearly goals, percent" />
        </BapsCard>
      </div>
    </AppShell>
  );
}`,
});

/** Keys whose React page holds state, so the docs show the interactive note. */
const INTERACTIVE = new Set<string>([]);

const nextOf = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

export const dashboardSnippets: Record<string, SnippetSet> = Object.fromEntries(
  Object.keys(DASHBOARD_TEMPLATES).map((key) => [
    key,
    {
      primeng: `${dataComment(DASHBOARD_DATA[key] ?? {})}\n${DASHBOARD_TEMPLATES[key].replace(/^\n/, '')}`,
      react: REACT[key],
      next: nextOf(REACT[key]),
      ...(INTERACTIVE.has(key) ? { interactive: true } : {}),
    },
  ]),
);
