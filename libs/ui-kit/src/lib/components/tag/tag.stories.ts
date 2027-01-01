import { signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { moduleMetadata } from '@storybook/angular';
import { BapsTag } from './tag.component';
import { BapsTagGroup } from './tag-group.component';

/**
 * Tag — a labelled status/category chip. Tag uses the `BapsTag` wrapper component.
 */
/** The component's inputs plus the output spies these stories bind. */
type Args = BapsTag & Record<'onActionClick', (event?: unknown) => void>;

const meta: Meta<Args> = {
  title: 'Components/Atoms/Tag',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-misc-tag.
  id: 'components-tag',
  parameters: {
    // Design tab — the Figma frame this component implements, node 22465:95582.
    // Harvested from tag.component.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-95582' },
  },
  // Design-system availability — drives the sidebar filter in .storybook/manager.ts.
  // Sampark renders spm-ui's "Badge" spec (_badge.scss) via _tag-sampark.scss:
  // 4px radius, 20/22/28px boxes, m = s (spm-ui md is the same 22px box).
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsTag,
  decorators: [moduleMetadata({ imports: [BapsTag, BapsTagGroup] })],
  argTypes: {
    actionClick: { control: false },
    value: { control: 'text' },
    severity: {
      control: 'select',
      options: [undefined, 'primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast'],
    },
    size: { control: 'select', options: ['xs', 's', 'm', 'l'] },
    icon: { control: 'text' },
    chevron: { control: 'boolean' },
    action: { control: 'boolean' },
    disabled: { control: 'boolean' },
    brand: { control: 'select', options: ['mybky', 'sampark'] },
  },
  args: {
    styleClass: '',
    style: {},
    rounded: false,
    value: 'Registered',
    severity: undefined,
    size: 's',
    icon: undefined,
    chevron: false,
    action: false,
    disabled: false,
  },
  render: (args) => ({
    props: { ...args, onActionClick: action('actionClick') },
    template: `<baps-tag
      [value]="value"
      [severity]="severity"
      [size]="size"
      [icon]="icon"
      [chevron]="chevron"
      [action]="action"
      [disabled]="disabled"
      [brand]="brand"
      (actionClick)="onActionClick($event)"
    />`,
  }),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

/** A volunteer's record at a glance: registration status, sabha group and seva assignment. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Registered" severity="success" />
        <baps-tag value="Yuva Sabha" severity="contrast" />
        <baps-tag value="Parking seva" severity="info" />
      </div>
    `,
  }),
};

/**
 * Variant mapping follows events-ui's _badge.scss: the unqualified tag is
 * Figma's GREY chip, and Figma's navy "Primary" chip maps to
 * `severity="contrast"` (PrimeNG's default severity slot is taken by grey).
 */
export const Severities: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Grey" />
        <baps-tag value="Primary" severity="contrast" />
        <baps-tag value="Secondary" severity="secondary" />
        <baps-tag value="Info" severity="info" />
        <baps-tag value="Warning" severity="warn" />
        <baps-tag value="Error" severity="danger" />
        <baps-tag value="Success" severity="success" />
        <baps-tag value="Disabled" [disabled]="true" />
      </div>
    `,
  }),
};

/**
 * Figma sizes: xs 18px / s 22px (default) / m 26px / l 32px. Only height,
 * padding and font size change — the pill radius and 1px border are constant.
 */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-tag value="Extra small" size="xs" />
        <baps-tag value="Small" />
        <baps-tag value="Medium" size="m" />
        <baps-tag value="Large" size="l" />
      </div>
    `,
  }),
};

/**
 * Sampark "Badge" (spm-ui _badge.scss): same variant crossover as MyBKY, at
 * Sampark hues — BG = variant/10-20, border = base @ 20%, hover border and
 * text = variant/80-100. Applied per-instance via `brand="sampark"` or
 * page-wide via the Design system toolbar.
 */
export const SamparkSeverities: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag brand="sampark" value="Grey" />
        <baps-tag brand="sampark" value="Primary" severity="contrast" />
        <baps-tag brand="sampark" value="Secondary" severity="secondary" />
        <baps-tag brand="sampark" value="Info" severity="info" />
        <baps-tag brand="sampark" value="Warning" severity="warn" />
        <baps-tag brand="sampark" value="Error" severity="danger" />
        <baps-tag brand="sampark" value="Success" severity="success" />
        <baps-tag brand="sampark" value="Disabled" [disabled]="true" />
      </div>
    `,
  }),
};

/**
 * Sampark boxes: xs 20px / s 22px / m = s (spm-ui md is the same box) /
 * l 28px with 6px radius and a 16px icon. 4px radius — never pill.
 */
export const SamparkSizes: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-tag brand="sampark" value="Extra small" size="xs" />
        <baps-tag brand="sampark" value="Small" />
        <baps-tag brand="sampark" value="Medium" size="m" />
        <baps-tag brand="sampark" value="Large" size="l" icon="pi pi-clock" />
      </div>
    `,
  }),
};

/**
 * Figma's `Chevron` axis — a decorative disclosure caret after the label
 * (8px at xs, 10px at s, 12px at l). Not interactive and not announced.
 */
export const Chevron: Story = {
  // Mixed brands in one row: most tags follow the toolbar, one or two are pinned
  // to Sampark as a sample — and on Chevron and TrailingAction that sample is
  // LABELLED "Sampark". Unpinning them would render a tag that says Sampark in
  // the MyBKY skin, so the pins stay and the story is declared a comparison
  // instead: hidden unless the Comparison toolbar toggle is on.
  tags: ['ds:comparison'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Extra small" size="xs" [chevron]="true" />
        <baps-tag value="Small" [chevron]="true" />
        <baps-tag value="Large" size="l" [chevron]="true" />
        <baps-tag value="With icon" severity="info" icon="pi pi-user" [chevron]="true" />
        <baps-tag value="Disabled" [chevron]="true" [disabled]="true" />
        <baps-tag brand="sampark" value="Sampark" severity="success" [chevron]="true" />
      </div>
    `,
  }),
};

/**
 * Figma's `Trailing Action` axis. A real `<button>` with its own hover plate
 * (Figma keeps the plate at `opacity: 0` until hover) and an `actionClick`
 * output — not a decorative glyph.
 *
 * Figma names this frame "Badge Hover Action" and draws a diagonal arrow, not
 * a cross, so the API is `action` rather than `removable` and the default
 * glyph is `pi-arrow-up-right`. Use it for whatever the chip actually does.
 *
 * `actionLabel` has no default on purpose: the button has no text, so without
 * one it is announced as nothing. Every example below sets it.
 */
export const TrailingAction: Story = {
  // Mixed brands in one row: most tags follow the toolbar, one or two are pinned
  // to Sampark as a sample — and on Chevron and TrailingAction that sample is
  // LABELLED "Sampark". Unpinning them would render a tag that says Sampark in
  // the MyBKY skin, so the pins stay and the story is declared a comparison
  // instead: hidden unless the Comparison toolbar toggle is on.
  tags: ['ds:comparison'],
  render: () => ({
    props: { onAction: (event: MouseEvent) => console.log('action', event) },
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Extra small" size="xs" [action]="true" actionLabel="Open Extra small" (actionClick)="onAction($event)" />
        <baps-tag value="Small" [action]="true" actionLabel="Open Small" (actionClick)="onAction($event)" />
        <baps-tag value="Large" size="l" [action]="true" actionLabel="Open Large" (actionClick)="onAction($event)" />
        <baps-tag value="Filter" severity="contrast" icon="pi pi-filter" [action]="true" actionIcon="pi pi-times" actionLabel="Remove filter" />
        <baps-tag value="Disabled" [action]="true" actionLabel="Open Disabled" [disabled]="true" />
        <baps-tag brand="sampark" value="Sampark" severity="danger" [action]="true" actionLabel="Open Sampark" />
      </div>
    `,
  }),
};

/**
 * Figma's `Text=False` column: a square icon box (20 / 22 / 28), not a chip
 * collapsed to its icon. Chevron-only and icon + chevron grow past the square.
 */
export const IconOnly: Story = {
  // Mixed brands in one row: most tags follow the toolbar, one or two are pinned
  // to Sampark as a sample — and on Chevron and TrailingAction that sample is
  // LABELLED "Sampark". Unpinning them would render a tag that says Sampark in
  // the MyBKY skin, so the pins stay and the story is declared a comparison
  // instead: hidden unless the Comparison toolbar toggle is on.
  tags: ['ds:comparison'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag icon="pi pi-user" size="xs" />
        <baps-tag icon="pi pi-user" />
        <baps-tag icon="pi pi-user" size="l" />
        <baps-tag icon="pi pi-user" [chevron]="true" />
        <baps-tag brand="sampark" icon="pi pi-user" />
        <baps-tag brand="sampark" icon="pi pi-user" size="l" />
      </div>
    `,
  }),
};

/**
 * Leading icon via PrimeNG's `icon` input — inherits the label's color and
 * font size at every step.
 */
export const WithIcon: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-tag value="Verified" severity="success" icon="pi pi-check" size="m" />
        <baps-tag value="Pending" severity="warn" icon="pi pi-clock" size="m" />
        <baps-tag value="Rejected" severity="danger" icon="pi pi-times" size="m" />
      </div>
    `,
  }),
};

/**
 * India's flag, for the CountryFlag story only. A national flag keeps its own
 * colours (saffron, white, India green, navy chakra); a real app passes its
 * own flag image URL.
 */
const FLAG_IN =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="8" fill="#FF9933"/><rect y="8" width="24" height="8" fill="#FFFFFF"/><rect y="16" width="24" height="8" fill="#138808"/><circle cx="12" cy="12" r="3" fill="none" stroke="#000080" stroke-width="0.8"/></svg>',
  );

/**
 * Untitled UI "X close" (zXcpCj6tGToI8RVYKsSZll, 1046:3970): an always-visible
 * remove button. It is the trailing action with a cross glyph and a label
 * that says what it removes.
 */
export const XClose: Story = {
  name: 'X close',
  render: () => ({
    props: { onActionClick: action('actionClick') },
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Ahmedabad" [action]="true" actionIcon="pi pi-times" actionLabel="Remove Ahmedabad" (actionClick)="onActionClick($event)" />
        <baps-tag value="Volunteers" severity="info" [action]="true" actionIcon="pi pi-times" actionLabel="Remove Volunteers" (actionClick)="onActionClick($event)" />
        <baps-tag value="Under 18" size="l" [action]="true" actionIcon="pi pi-times" actionLabel="Remove Under 18" (actionClick)="onActionClick($event)" />
      </div>
    `,
  }),
};

/** Untitled "Icon right" (1046:8445): a decorative icon after the label. */
export const IconRight: Story = {
  name: 'Icon right',
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Next step" iconRight="pi pi-arrow-right" />
        <baps-tag value="Trending" severity="success" iconRight="pi pi-arrow-up-right" size="m" />
        <baps-tag value="External" severity="info" iconRight="pi pi-external-link" size="l" />
      </div>
    `,
  }),
};

/** Untitled "Icon=Country" (1046:3889): a round flag before the label. */
export const CountryFlag: Story = {
  name: 'Country flag',
  render: () => ({
    props: { flagIn: FLAG_IN },
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="India" [flag]="flagIn" size="xs" />
        <baps-tag value="India" [flag]="flagIn" />
        <baps-tag value="India" [flag]="flagIn" size="m" />
        <baps-tag value="India" [flag]="flagIn" size="l" />
      </div>
    `,
  }),
};

/* ── Brand-following copies of the three Figma axes ────────────────────────
   Chevron, TrailingAction and IconOnly above each pin one tag to
   brand="sampark" as a sample, which is why all three are declared
   `ds:comparison` and hidden unless the Comparison toolbar toggle is on. That
   was a reasonable call for a story mixing two brands in one row, and a bad
   outcome for a reader: with the toggle off — which is every default session —
   a MyBKY or Sampark reader had no way to discover that Tag supports a
   chevron, a trailing action or an icon-only form at all. Three real variants,
   invisible behind a toggle nobody mentions.

   These are the same rows with the pinned tag dropped, so every tag follows
   the toolbar and they carry no `ds:comparison`. They are what the docs page
   shows by default; the pinned versions stay exactly as they are, ids and
   baselines untouched, and remain the both-brands view behind the toggle.

   Added rather than edited on purpose: unpinning the originals would have
   changed six existing baselines and lost the side-by-side comparison. New
   stories only write new ones. */

/** Figma's `Chevron` axis under the active brand — 8px at xs, 10px at s, 12px at l. */
export const ChevronAxis: Story = {
  name: 'Chevron (current brand)',
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Extra small" size="xs" [chevron]="true" />
        <baps-tag value="Small" [chevron]="true" />
        <baps-tag value="Large" size="l" [chevron]="true" />
        <baps-tag value="With icon" severity="info" icon="pi pi-user" [chevron]="true" />
        <baps-tag value="Disabled" [chevron]="true" [disabled]="true" />
      </div>
    `,
  }),
};

/** Figma's `Trailing Action` axis under the active brand — a real button, not a glyph. */
export const TrailingActionAxis: Story = {
  name: 'Trailing action (current brand)',
  render: () => ({
    props: { onAction: (event: MouseEvent) => console.log('action', event) },
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Extra small" size="xs" [action]="true" actionLabel="Open Extra small" (actionClick)="onAction($event)" />
        <baps-tag value="Small" [action]="true" actionLabel="Open Small" (actionClick)="onAction($event)" />
        <baps-tag value="Large" size="l" [action]="true" actionLabel="Open Large" (actionClick)="onAction($event)" />
        <baps-tag value="Filter" severity="contrast" icon="pi pi-filter" [action]="true" actionIcon="pi pi-times" actionLabel="Remove filter" />
        <baps-tag value="Disabled" [action]="true" actionLabel="Open Disabled" [disabled]="true" />
      </div>
    `,
  }),
};

/** Figma's `Text=False` column under the active brand — a square icon box, not a collapsed chip. */
export const IconOnlyAxis: Story = {
  name: 'Icon only (current brand)',
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag icon="pi pi-user" size="xs" />
        <baps-tag icon="pi pi-user" />
        <baps-tag icon="pi pi-user" size="l" />
        <baps-tag icon="pi pi-user" [chevron]="true" />
      </div>
    `,
  }),
};

const TAG_SEVERITIES = [undefined, 'contrast', 'secondary', 'info', 'warn', 'danger', 'success'] as const;
const TAG_SIZES = ['xs', 's', 'm', 'l'] as const;

/**
 * The full Figma frame: every severity down, every size across, each crossed
 * with four content shapes — label + chevron, label + action, icon + chevron,
 * icon only — plus a disabled row at the bottom.
 *
 * This story keeps its loops deliberately: 112+ tags written longhand would be
 * unreadable. Reach for the focused stories above when you want paste-ready markup.
 */
export const FullMatrix: Story = {
  name: 'Full matrix',
  render: () => ({
    props: { severities: TAG_SEVERITIES, sizes: TAG_SIZES },
    template: `
      <div style="display:flex; flex-direction:column; gap:1.25rem">
        @for (s of severities; track s) {
          <div>
            <div style="font:500 11px/1.3 var(--font-family-mono, monospace); letter-spacing:.06em;
                        text-transform:uppercase; color:#6f777d; margin-bottom:.5rem">{{ s ?? 'grey' }}</div>
            <div style="display:flex; flex-wrap:wrap; gap:.75rem; align-items:center">
              @for (z of sizes; track z) {
                <baps-tag [severity]="s" [size]="z" value="Badge text"></baps-tag>
                <baps-tag [severity]="s" [size]="z" value="Badge text" [chevron]="true"></baps-tag>
                <baps-tag [severity]="s" [size]="z" icon="pi pi-clock" [chevron]="true"></baps-tag>
                <baps-tag [severity]="s" [size]="z" icon="pi pi-clock"></baps-tag>
              }
            </div>
          </div>
        }
        <div>
          <div style="font:500 11px/1.3 var(--font-family-mono, monospace); letter-spacing:.06em;
                      text-transform:uppercase; color:#6f777d; margin-bottom:.5rem">disabled</div>
          <div style="display:flex; flex-wrap:wrap; gap:.75rem; align-items:center">
            @for (z of sizes; track z) {
              <baps-tag [size]="z" value="Badge text" [disabled]="true"></baps-tag>
              <baps-tag [size]="z" icon="pi pi-clock" [chevron]="true" [disabled]="true"></baps-tag>
              <baps-tag [size]="z" icon="pi pi-clock" [disabled]="true"></baps-tag>
            }
          </div>
        </div>
      </div>
    `,
  }),
};

/** Untitled "Count": a number after the label, such as how many people are in each seva. */
export const Count: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-tag value="Kitchen" [count]="12" />
        <baps-tag value="Parking" severity="info" [count]="8" />
        <baps-tag value="Security" size="l" [count]="4" />
      </div>
    `,
  }),
};

/**
 * Untitled selectable tags, single: each tag holds a real radio, so the row
 * is a radiogroup and only one tag stays chosen.
 */
export const SelectableSingle: Story = {
  name: 'Selectable, single',
  render: () => ({
    props: { frequency: ['weekly'] },
    template: `
      <baps-tag-group label="Sabha frequency" selectionMode="single" [(selectedKeys)]="frequency">
        <baps-tag tagKey="weekly" value="Weekly" />
        <baps-tag tagKey="fortnightly" value="Fortnightly" />
        <baps-tag tagKey="monthly" value="Monthly" />
      </baps-tag-group>
    `,
  }),
};

/** Untitled selectable tags, multiple: each tag holds a real checkbox. */
export const SelectableMultiple: Story = {
  name: 'Selectable, multiple',
  render: () => ({
    props: { areas: ['kitchen', 'parking'] },
    template: `
      <baps-tag-group label="Seva areas" selectionMode="multiple" [(selectedKeys)]="areas">
        <baps-tag tagKey="kitchen" value="Kitchen" />
        <baps-tag tagKey="parking" value="Parking" />
        <baps-tag tagKey="security" value="Security" />
        <baps-tag tagKey="decoration" value="Decoration" />
      </baps-tag-group>
    `,
  }),
};

/**
 * Untitled selectable tags with close and count: `removable` puts an X on
 * every tag and emits `tagRemove` with its key; the group removes nothing,
 * so the handler drops the tag from your own list.
 */
export const SelectableRemovable: Story = {
  name: 'Selectable, close and count',
  render: () => {
    const log = action('tagRemove');
    const areas = signal([
      { key: 'kitchen', label: 'Kitchen', count: 12 },
      { key: 'parking', label: 'Parking', count: 8 },
      { key: 'security', label: 'Security', count: 4 },
    ]);
    const picked = signal<string[]>(['kitchen']);
    const remove = (key: string): void => {
      areas.update((list) => list.filter((area) => area.key !== key));
      picked.update((keys) => keys.filter((k) => k !== key));
      log(key);
    };
    return {
      props: { areas, picked, remove },
      template: `
        <baps-tag-group
          label="Seva areas"
          selectionMode="multiple"
          [removable]="true"
          [selectedKeys]="picked()"
          (selectedKeysChange)="picked.set($event)"
          (tagRemove)="remove($event)"
        >
          @for (area of areas(); track area.key) {
            <baps-tag [tagKey]="area.key" [value]="area.label" [count]="area.count" />
          }
        </baps-tag-group>
      `,
    };
  },
};
