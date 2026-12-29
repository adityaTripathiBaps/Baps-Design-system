import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { BapsCard } from '../components/card/card.component';
import { BapsSegmented } from '../components/segmented/segmented.component';
import { BapsButton } from '../components/button/button.component';
import { BapsDatepicker } from '../components/datepicker/datepicker.component';
import { BapsInputText } from '../components/form-field/directives/input-text.directive';
import { BapsTag } from '../components/tag/tag.component';
import { BapsAvatar } from '../components/avatar/avatar.component';
import { BapsTable } from '../components/table/table.component';
import { BapsProgressBar } from '../components/progress-bar/progress-bar.component';
import { BapsAvatarLabelGroup } from '../components/avatar-label-group/avatar-label-group.component';
import { BapsActivityGauge } from '../components/activity-gauge/activity-gauge.component';
import { BapsBarChart } from '../components/bar-chart/bar-chart.component';
import { BapsCreditCard } from '../components/credit-card/credit-card.component';
import { BapsPieChart } from '../components/pie-chart/pie-chart.component';
import { BapsRadarChart } from '../components/radar-chart/radar-chart.component';
import { BapsCardHeader } from '../components/card-header/card-header.component';
import { BapsIcon } from '../components/icon/icon.component';
import { BapsIconField } from '../components/form-field/icon-field.component';
import { BapsInputIcon } from '../components/form-field/input-icon.component';
import { BapsInternalNavbar } from '../components/internal-navbar/internal-navbar.component';
import { BapsLineChart } from '../components/line-chart/line-chart.component';
import { BapsMetric } from '../components/metric/metric.component';
import { BapsNavbar } from '../components/navbar/navbar.component';
import { BapsPageHeader } from '../components/page-header/page-header.component';
import { BapsSidebarCard } from '../components/sidebar-card/sidebar-card.component';
import { BapsTableCard } from '../components/table/table-card.component';
import { BapsUtilityButton } from '../components/utility-button/utility-button.component';
import { NAV_ARG_TYPES, shell, shellProps, type AppPageNav } from './app-page-shell';
import { DASHBOARD_DATA, DASHBOARD_TEMPLATES } from './dashboard.snippets';

/**
 * Dashboard — a whole overview screen from kit parts: stat cards, a period
 * switch, a chart panel, a recent-activity table and a breakdown card. It is
 * the landing page's hero preview, so it has to read as a real app screen.
 *
 * There is no chart component in the kit; the bars are plain CSS on the
 * primary ramp. Swap in a chart library in a real app.
 */
const meta: Meta = {
  title: 'Patterns/Dashboard',
  id: 'patterns-dashboard',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        SharedModule,
        BapsCard,
        BapsSegmented,
        BapsButton,
        BapsDatepicker,
        BapsInputText,
        BapsTag,
        BapsAvatar,
        BapsTable,
        BapsProgressBar,
        BapsAvatarLabelGroup,
        BapsActivityGauge,
        BapsBarChart,
        BapsCreditCard,
        BapsPieChart,
        BapsRadarChart,
        BapsCardHeader,
        BapsIcon,
        BapsIconField,
        BapsInputIcon,
        BapsInternalNavbar,
        BapsLineChart,
        BapsMetric,
        BapsNavbar,
        BapsPageHeader,
        BapsSidebarCard,
        BapsTableCard,
        BapsUtilityButton,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MAX = 30; // chart ceiling, in thousands
const SERIES_COLORS = ['var(--p-primary-600)', 'var(--p-primary-400)', 'var(--p-primary-200)'];
const SERIES_NAMES = ['Mandir', 'Online', 'Events'];

type Row = { id: string; name: string; initials: string; type: string; date: string; status: string; severity: string; amount: string };
const PEOPLE = ['Amit Patel', 'Nisha Shah', 'Ravi Desai', 'Meera Joshi', 'Kiran Mehta', 'Pooja Trivedi', 'Harsh Vyas', 'Anjali Rao'];
const KINDS: Array<Pick<Row, 'type' | 'status' | 'severity'>> = [
  { type: 'Donation', status: 'Received', severity: 'success' },
  { type: 'Registration', status: 'Pending', severity: 'warn' },
  { type: 'Event', status: 'Booked', severity: 'info' },
  { type: 'Event', status: 'Cancelled', severity: 'danger' },
];

// Seeded, not Math.random: every render starts from the same screen, so the
// visual baseline (visual/stories.spec.ts picks this story up from
// index.json) is stable. Only the ticks after it differ.
let seed = 1;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (min: number, max: number) => Math.round(min + random() * (max - min));
const pick = <T,>(a: readonly T[]) => a[Math.floor(random() * a.length)];
const inr = (n: number) => `₹ ${n.toLocaleString('en-IN')}`;
const lakh = (n: number) => `₹ ${(n / 1e5).toFixed(1)}L`;

// A fixed "today", one day earlier per older row: a real clock would change
// the baseline every day.
const TODAY = new Date(2026, 5, 22);
let seq = 1254;
const newRow = (): Row => {
  const name = pick(PEOPLE);
  const kind = pick(KINDS);
  const d = new Date(TODAY);
  d.setDate(d.getDate() - Math.max(0, 1260 - seq));
  return {
    id: `#${seq++}`,
    name,
    initials: name.split(' ').map((w) => w[0]).join(''),
    ...kind,
    date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
    amount: kind.type === 'Registration' ? '—' : inr(pick([501, 1100, 2100, 5001, 11000])),
  };
};
const newSeries = () => MONTHS.map(() => [rnd(4, 16), rnd(2, 9), rnd(2, 8)]);

// One timer for the story, whichever render owns it: a re-render (args,
// globals, HMR) replaces it instead of stacking a second.
let timer: ReturnType<typeof setInterval> | undefined;

/**
 * The full overview screen. Brand and mode follow the toolbar.
 *
 * It plays by itself, like a live app: every 2.5s the counters move, a bar
 * regrows, a new row lands in Recent activity and the mix re-balances. The
 * period switch redraws the chart. Signals, because the kit runs zoneless and
 * a plain object mutated in a timer would never reach the view. Off under
 * prefers-reduced-motion, and under automation (navigator.webdriver), where a
 * screenshot must not catch the screen mid-tick.
 */
export const Default: Story = {
  render: () => {
    seed = 1;
    seq = 1254;
    const totals = signal({ donations: 1_420_000, members: 2846, events: 128, pending: 24 });
    const series = signal(newSeries());
    const activity = signal<Row[]>(Array.from({ length: 4 }, newRow).reverse());
    const stats = computed(() => {
      const t = totals();
      return [
        { label: 'Total donations', value: lakh(t.donations), delta: '+12.4%', severity: 'success', icon: 'pi pi-wallet' },
        { label: 'New members', value: t.members.toLocaleString('en-IN'), delta: '+8.2%', severity: 'success', icon: 'pi pi-users' },
        { label: 'Open events', value: String(t.events), delta: 'Live', severity: 'info', icon: 'pi pi-calendar' },
        { label: 'Pending approvals', value: String(t.pending), delta: t.pending > 30 ? 'High' : 'Low', severity: t.pending > 30 ? 'danger' : 'warn', icon: 'pi pi-check-square' },
      ];
    });
    const bars = computed(() => series().map((parts, i) => ({ m: MONTHS[i], parts: parts.map((v) => (v / MAX) * 100) })));
    const mix = computed(() => {
      const sums = [0, 1, 2].map((k) => series().reduce((a, p) => a + p[k], 0));
      const all = sums.reduce((a, b) => a + b, 0);
      const total = totals().donations;
      return SERIES_NAMES.map((label, k) => ({ label, pct: Math.round((sums[k] / all) * 100), value: lakh((total * sums[k]) / all) }));
    });

    const tick = () => {
      if (!document.querySelector('.dsh')) return clearInterval(timer);
      totals.update((t) => ({
        donations: t.donations + rnd(1_000, 15_000),
        members: t.members + rnd(0, 4),
        events: Math.max(100, t.events + rnd(-1, 2)),
        pending: Math.max(10, Math.min(40, t.pending + rnd(-2, 2))),
      }));
      const j = rnd(0, 11);
      series.update((s) => s.map((p, i) => (i === j ? [rnd(4, 16), rnd(2, 9), rnd(2, 8)] : p)));
      activity.update((a) => [newRow(), ...a].slice(0, 4));
    };
    clearInterval(timer);
    const still = navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) timer = setInterval(tick, 2500);

    return {
      props: {
        stats,
        bars,
        mix,
        activity,
        seriesColors: SERIES_COLORS,
        seriesNames: SERIES_NAMES,
        periods: ['Weekly', 'Monthly', 'Yearly'],
        ui: { period: 'Monthly', search: '', range: [new Date(2026, 5, 11), new Date(2026, 5, 22)] },
        redraw: () => series.set(newSeries()),
        pendingCount: computed(() => activity().filter((r) => r.status === 'Pending').length),
        trackId: (_: number, r: Row) => r.id,
      },
    template: `
      <style>
        .dsh { display: flex; flex-direction: column; gap: 16px; padding: 24px; color: var(--p-text-color); background: var(--p-content-background); min-height: 100vh; box-sizing: border-box; }
        .dsh-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .dsh-grow { flex: 1; min-width: 0; }
        .dsh-eyebrow { font-size: 14px; color: var(--p-text-muted-color); }
        .dsh h1 { margin: 4px 0; font-size: 24px; font-weight: 600; }
        .dsh-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .dsh-stat-value { font-size: 24px; font-weight: 600; margin-top: 4px; white-space: nowrap; }
        .dsh-icon { width: 32px; height: 32px; display: grid; place-items: center; border-radius: var(--p-content-border-radius); background: var(--p-primary-50); color: var(--p-primary-color); }
        .dsh-chart { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px; align-items: end; height: 200px; margin-top: 16px; border-bottom: 1px solid var(--p-content-border-color); }
        .dsh-bar { display: flex; flex-direction: column-reverse; height: 100%; justify-content: flex-start; }
        .dsh-bar i { display: block; transition: height 600ms ease; }
        .dsh-chart { transform-origin: bottom; animation: dsh-grow 900ms ease both; }
        .dsh tbody tr:first-child { animation: dsh-in 500ms ease both; }
        @keyframes dsh-grow { from { transform: scaleY(0); } }
        @keyframes dsh-in { from { opacity: 0; transform: translateY(-6px); } }
        @media (prefers-reduced-motion: reduce) { .dsh-bar i, .dsh-chart, .dsh tbody tr:first-child { animation: none; transition: none; } }
        .dsh-bar i:last-child { border-radius: 4px 4px 0 0; }
        .dsh-months { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px; text-align: center; font-size: 12px; color: var(--p-text-muted-color); margin-top: 8px; }
        .dsh-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }
        .dsh-bottom { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 16px; }
        .dsh-mix-row { display: flex; justify-content: space-between; font-size: 14px; margin-top: 12px; }
        @media (max-width: 900px) { .dsh-bottom { grid-template-columns: minmax(0, 1fr); } }
      </style>
      <div class="dsh">
        <div class="dsh-row">
          <div class="dsh-grow" style="flex-basis: 280px">
            <span class="dsh-eyebrow" style="margin-right: 8px">Overview</span><baps-tag value="Live" severity="success" size="xs" />
            <h1>Seva command centre</h1>
            <span class="dsh-eyebrow">Donations, registrations and events across every mandir.</span>
          </div>
          <div style="width: 240px"><input bapsInputText [(ngModel)]="ui.search" placeholder="Search members" aria-label="Search members" /></div>
          <baps-button icon="pi pi-bell" [text]="true" severity="secondary" ariaLabel="Notifications" />
        </div>

        <div class="dsh-row">
          <div style="width: 300px">
            <baps-segmented ariaLabel="Period" [options]="periods" [allowEmpty]="false" [(ngModel)]="ui.period" (ngModelChange)="redraw()" style="display: block" />
          </div>
          <span class="dsh-grow"></span>
          <!-- The picker sits left of Download, not at the row's end: its
               panel opens from the input's left edge and is wider than the
               input, so at the right edge it overflowed the page by a few px
               and drew a horizontal scrollbar. -->
          <baps-datepicker selectionMode="range" [readonlyInput]="true" [showIcon]="true" iconDisplay="input" [(ngModel)]="ui.range" ariaLabel="Date range" />
          <baps-button label="Download" icon="pi pi-download" iconPos="right" size="small" />
        </div>

        <div class="dsh-stats">
          @for (s of stats(); track s.label) {
            <baps-card padding="compact">
              <div class="dsh-row" style="align-items: flex-start">
                <div class="dsh-grow">
                  <span class="dsh-eyebrow">{{ s.label }}</span>
                  <div class="dsh-stat-value">{{ s.value }}</div>
                </div>
                <span class="dsh-icon"><i [class]="s.icon" aria-hidden="true"></i></span>
              </div>
              <div style="text-align: right; margin-top: 8px"><baps-tag [value]="s.delta" [severity]="$any(s.severity)" size="xs" /></div>
            </baps-card>
          }
        </div>

        <baps-card>
          <div class="dsh-row">
            <strong class="dsh-grow">Donation activity</strong>
            @for (n of seriesNames; track n; let i = $index) {
              <span style="font-size: 13px"><span class="dsh-dot" [style.background]="seriesColors[i]"></span>{{ n }}</span>
            }
          </div>
          <div class="dsh-chart" role="img" aria-label="Monthly donations by channel">
            @for (b of bars(); track b.m) {
              <div class="dsh-bar">
                @for (p of b.parts; track $index) {
                  <i [style.height.%]="p" [style.background]="seriesColors[$index]"></i>
                }
              </div>
            }
          </div>
          <div class="dsh-months">
            @for (b of bars(); track b.m) { <span>{{ b.m }}</span> }
          </div>
        </baps-card>

        <div class="dsh-bottom">
          <baps-card>
            <div class="dsh-row" style="margin-bottom: 12px">
              <strong class="dsh-grow">Recent activity</strong>
              <baps-tag [value]="pendingCount() + ' pending'" severity="secondary" size="xs" />
            </div>
            <baps-table [value]="activity()" [rowTrackBy]="trackId">
              <ng-template pTemplate="header">
                <tr><th>Id</th><th>Name</th><th>Type</th><th>Date</th><th>Status</th><th style="text-align: right">Amount</th></tr>
              </ng-template>
              <ng-template pTemplate="body" let-row>
                <tr>
                  <td>{{ row.id }}</td>
                  <td><div class="dsh-row" style="gap: 8px"><baps-avatar [label]="row.initials" size="s" variant="secondary" />{{ row.name }}</div></td>
                  <td>{{ row.type }}</td>
                  <td>{{ row.date }}</td>
                  <td><baps-tag [value]="row.status" [severity]="row.severity" size="xs" /></td>
                  <td style="text-align: right">{{ row.amount }}</td>
                </tr>
              </ng-template>
            </baps-table>
          </baps-card>

          <baps-card>
            <strong>Donation mix</strong>
            <div class="dsh-row" style="margin-top: 12px">
              <span class="dsh-stat-value dsh-grow">{{ stats()[0].value }}</span>
              <baps-tag value="+12.4%" severity="success" size="xs" />
            </div>
            @for (m of mix(); track m.label; let i = $index) {
              <div class="dsh-mix-row"><span><span class="dsh-dot" [style.background]="seriesColors[i]"></span>{{ m.label }} ({{ m.pct }}%)</span><span>{{ m.value }}</span></div>
              <baps-progressbar [value]="m.pct" [ariaLabel]="m.label + ' share'" style="display: block; margin-top: 6px" />
            }
          </baps-card>
        </div>
      </div>
    `,
    };
  },
};

/* ══════════════════════════════════════════════════════════════════════
   Untitled UI application page examples, Dashboards 01 and 02. Each story
   is one page; the nav control switches the 01 frame (sidebar) and the 02
   frame (header navigation). Templates and data live in
   dashboard.snippets.ts so the Show code tabs are the same markup.
   ══════════════════════════════════════════════════════════════════════ */

type PageArgs = { nav: AppPageNav };
type PageStory = StoryObj<PageArgs>;

const page = (key: string, active = 'Dashboard'): PageStory => ({
  args: { nav: 'sidebar' },
  argTypes: NAV_ARG_TYPES,
  render: (args) => ({
    props: { ...shellProps(args.nav, active), ...DASHBOARD_DATA[key] },
    template: shell(DASHBOARD_TEMPLATES[key]),
  }),
});

/** Untitled Dashboard 01, 04 and 05 (analytics): greeting header, period switch, area chart, chart metrics and a table card. */
export const Analytics: PageStory = page('Analytics');

/** Untitled Dashboard 02 and 17 (site traffic, website analytics): simple metrics, a two-series line chart, a traffic-source donut and top pages. */
export const SiteTraffic: PageStory = page('SiteTraffic');

/** Untitled Dashboard 03 (ecommerce), as the mandir bookstall: icon metrics, stacked sales bars, recent orders and a category donut. */
export const Ecommerce: PageStory = page('Ecommerce');

/** Untitled Dashboard 06 and 07 (customer), as members: icon metrics, new members with avatar label groups, an engagement activity gauge. */
export const Customers: PageStory = page('Customers', 'Members');

/** Untitled Dashboard 08 (organization overview), as the mandir network: metrics, members by region as horizontal bars, a featured sidebar card and centres. */
export const Organisation: PageStory = page('Organisation');

/** Untitled Dashboard 09 (vendor), as suppliers: icon metrics and a supplier table card with on-time progress bars. */
export const Vendors: PageStory = page('Vendors');

/** Untitled Dashboard 10 and 11 (sales overview, sales), as donation campaigns: period switch, sparkline metrics, stacked bars by channel and campaign goals. */
export const Sales: PageStory = page('Sales', 'Donations');

/** Untitled Dashboard 12, 13 and 16 (financial, banking, fintech), as mandir funds: balance with an area chart, a seva card and transactions. */
export const Finance: PageStory = page('Finance', 'Donations');

/** Untitled Dashboard 14 and 15 (cards), as seva team cards: three card faces, card transactions and spending by team. */
export const Cards: PageStory = page('Cards', 'Donations');

/** Untitled Dashboard 18 (analytics overview), as seva: line metrics, a radar of seva hours by area, and goals as an activity gauge. */
export const AnalyticsOverview: PageStory = page('AnalyticsOverview', 'Seva');

/** Untitled Dashboard 19 (user stats profile), as one volunteer: avatar page header, icon metrics, hours by month and yearly goals. */
export const UserStats: PageStory = page('UserStats', 'Members');

/** The frame alone, for the "App frame" block on the docs page. A docs page that renders one story twice leaves the second copy without props, so the block gets its own story. */
export const AppFrame: PageStory = { ...page('Analytics'), name: 'App frame' };
