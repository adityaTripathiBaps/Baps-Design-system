import type { Meta, StoryObj } from '@storybook/angular';
import { expect } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from '../button-group/button-group.component';
import { BapsDivider } from './divider.component';

const meta: Meta<BapsDivider> = {
  title: 'Components/Atoms/Divider',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-panel-divider.
  id: 'components-divider',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    layout: { control: 'inline-radio', options: [undefined, 'horizontal', 'vertical'] },
    type: { control: 'inline-radio', options: [undefined, 'solid', 'dashed', 'dotted'] },
    align: { control: 'select', options: [undefined, 'left', 'center', 'right', 'top', 'bottom'] },
    size: { control: 'inline-radio', options: [undefined, 'default', 'compact'] },
    variant: { control: 'inline-radio', options: [undefined, 'single-line', 'dual-line', 'background-fill'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    styleClass: { control: 'text' },
  },
  component: BapsDivider,
  decorators: [moduleMetadata({ imports: [BapsButton, BapsButtonGroup] })],
  render: (args) => ({
    props: args,
    template: `
      <div>
        <p>Section 1</p>
        <baps-divider [layout]="layout" [align]="align" [type]="type" [size]="size" [variant]="variant" [brand]="brand">
          <b>Divider text</b>
        </baps-divider>
        <p>Section 2</p>
      </div>
    `,
  }),
};

export default meta;

export const Default: StoryObj<BapsDivider> = {
  args: {
    layout: 'horizontal',
    align: 'center',
    // [size] and [type] are bound; undefined produced the literal class
    // p-divider-undefined and no rule at all.
    size: 'default',
    type: 'solid',
  },
};

/**
 * An event summary card: the divider splits the event's schedule from its
 * volunteer count, two blocks a reader scans separately.
 */
export const Example: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:0.25rem; width:20rem">
        <strong>Diwali Annakut</strong>
        <span>8 November 2026 · 5:30 PM</span>
        <baps-divider [brand]="brand" />
        <strong>Volunteers</strong>
        <span>36 confirmed, 4 pending</span>
      </div>
    `,
  }),
};

/**
 * `size="compact"` — the toolbar separator: a 1x16px rule with 8px either
 * side, between the clusters of a toolbar.
 *
 * PrimeNG's vertical divider is sized for separating BLOCKS: it takes its
 * height from the row and adds 1rem of block padding, so dropped between two
 * 32px buttons it draws a rule as tall as the toolbar. `compact` pins the
 * geometry the Sampark Portal frames inspect as `width: 1px; height: 16px`
 * with an 8px margin.
 */
export const ToolbarSeparator: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <!-- Plain elements on purpose: this story is about the divider geometry
           between siblings, and pulling baps-button in would need a
           moduleMetadata the rest of this file does not have. -->
      <div style="display:flex; align-items:center; padding:1.5rem; background:#fff; border:1px solid #e1e0e0">
        <span style="height:2rem; line-height:2rem; padding:0 .75rem; border:1px solid #e1e0e0; border-radius:4px; font-size:.875rem; color:var(--color-sampark-text-muted, #716e6e)">Search</span>
        <baps-divider layout="vertical" size="compact" [brand]="brand" />
        <span style="height:2rem; line-height:2rem; padding:0 .75rem; border-radius:4px; background:var(--color-sampark-primary-hover, #b44141); color:#fff; font-size:.875rem">+ Create Project</span>
        <baps-divider layout="vertical" size="compact" [brand]="brand" />
        <span style="width:2rem; height:2rem; display:inline-flex; align-items:center; justify-content:center">&#9776;</span>
        <baps-divider layout="vertical" size="compact" [brand]="brand" />
        <span style="width:2rem; height:2rem; display:inline-flex; align-items:center; justify-content:center">&#8645;</span>
      </div>
    `,
  }),
};

/**
 * Sampark default vertical divider in a header row (SPM Template header,
 * between Publish and close): no margin or padding, a 20px rule, spaced only by
 * the row's 8px gap.
 */
export const SamparkHeaderSeparator: StoryObj<BapsDivider> = {
  render: () => ({
    template: `
      <div class="baps-ds-sampark" style="display:flex; align-items:center; gap:8px; padding:1.5rem; background:#fff">
        <span style="height:2rem; line-height:2rem; padding:0 .75rem; border-radius:4px; background:var(--color-sampark-primary-hover, #b44141); color:#fff; font-size:.875rem">Publish</span>
        <baps-divider layout="vertical" brand="sampark" />
        <span style="width:2rem; height:2rem; display:inline-flex; align-items:center; justify-content:center">&#10005;</span>
      </div>
    `,
  }),
};

/**
 * Every type in both layouts, and the line is drawn on ONE side only.
 *
 * The rule is a `::before` with a width on one side. A bare `border-style`
 * styled all four, and the three without a width fell back to `medium`
 * (3px), so a dashed or dotted divider grew extra borders. jsdom has no
 * cascade, so this is asserted here, in a real browser.
 */
export const TypesAndLayoutsInteraction: StoryObj<BapsDivider> = {
  name: 'Interaction — one styled side per layout',
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:1rem">
        @for (type of ['solid', 'dashed', 'dotted']; track type) {
          <baps-divider layout="horizontal" [type]="type" [brand]="brand" />
        }
        <div style="display:flex; height:3rem">
          @for (type of ['solid', 'dashed', 'dotted']; track type) {
            <span>{{ type }}</span>
            <baps-divider layout="vertical" [type]="type" [brand]="brand" />
          }
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const roots = canvasElement.querySelectorAll<HTMLElement>('.p-divider');
    await expect(roots.length).toBe(6);
    for (const root of Array.from(roots)) {
      const css = getComputedStyle(root, '::before');
      const vertical = root.classList.contains('p-divider-vertical');
      const type = ['solid', 'dashed', 'dotted'].find((t) =>
        root.classList.contains(`p-divider-${t}`),
      );
      // Physical sides: block-start is top and inline-start is left in LTR.
      const lineSide = vertical ? 'Left' : 'Top';
      const sides = { Top: '', Right: '', Bottom: '', Left: '' };
      for (const side of Object.keys(sides) as Array<keyof typeof sides>) {
        sides[side] = css.getPropertyValue(
          `border-${side.toLowerCase()}-style`,
        );
      }
      await expect({ [lineSide]: sides[lineSide] }).toEqual({
        [lineSide]: type,
      });
      for (const side of Object.keys(sides) as Array<keyof typeof sides>) {
        if (side !== lineSide) await expect({ [side]: sides[side] }).toEqual({ [side]: 'none' });
      }
    }
  },
};

/**
 * Sampark horizontal divider inside a flex column (spm Default Project
 * Creation card, Reminder row): it spans the column. Only the vertical
 * header separator is centred and content-sized.
 */
export const SamparkHorizontalInColumn: StoryObj<BapsDivider> = {
  render: () => ({
    template: `
      <div class="baps-ds-sampark" style="display: flex; flex-direction: column; gap: 8px; width: 420px">
        <span>Default project creation</span>
        <baps-divider brand="sampark"></baps-divider>
        <span>Turn this on to auto-create the project.</span>
      </div>
    `,
  }),
};

/* ── Untitled "Content dividers" (variant) ─────────────────────────────── */

/** variant="single-line": a rule each side of a centred label. */
export const SingleLine: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; width:28rem">
        <span>Satsang sabha, Saturday 6:00 PM</span>
        <baps-divider variant="single-line" [brand]="brand">Today</baps-divider>
        <span>Bal sabha, Sunday 10:00 AM</span>
      </div>
    `,
  }),
};

/** variant="dual-line": the label sits between a top and a bottom rule. */
export const DualLine: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; width:28rem">
        <span>Satsang sabha, Saturday 6:00 PM</span>
        <baps-divider variant="dual-line" [brand]="brand">Today</baps-divider>
        <span>Bal sabha, Sunday 10:00 AM</span>
      </div>
    `,
  }),
};

/** variant="background-fill": the label sits on a filled, rounded bar. */
export const BackgroundFill: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; width:28rem">
        <span>Satsang sabha, Saturday 6:00 PM</span>
        <baps-divider variant="background-fill" [brand]="brand">Today</baps-divider>
        <span>Bal sabha, Sunday 10:00 AM</span>
      </div>
    `,
  }),
};

/** A button in the divider, in each variant: load the earlier sabhas. */
export const WithButton: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:1.5rem; width:28rem">
        <baps-divider variant="single-line" [brand]="brand">
          <baps-button label="Show earlier sabhas" icon="arrow-down" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
        </baps-divider>
        <baps-divider variant="dual-line" [brand]="brand">
          <baps-button label="Show earlier sabhas" icon="arrow-down" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
        </baps-divider>
        <baps-divider variant="background-fill" [brand]="brand">
          <baps-button label="Show earlier sabhas" icon="arrow-down" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
        </baps-divider>
      </div>
    `,
  }),
};

/** A button group in the divider, in each variant: change how the list below is shown. */
export const WithButtonGroup: StoryObj<BapsDivider> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; flex-direction:column; gap:1.5rem; width:28rem">
        <baps-divider variant="single-line" [brand]="brand">
          <baps-button-group ariaLabel="Sabha actions">
            <baps-button label="Add sabha" icon="plus" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Filter" icon="filter" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Calendar" icon="calendar" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
          </baps-button-group>
        </baps-divider>
        <baps-divider variant="dual-line" [brand]="brand">
          <baps-button-group ariaLabel="Sabha actions">
            <baps-button label="Add sabha" icon="plus" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Filter" icon="filter" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Calendar" icon="calendar" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
          </baps-button-group>
        </baps-divider>
        <baps-divider variant="background-fill" [brand]="brand">
          <baps-button-group ariaLabel="Sabha actions">
            <baps-button label="Add sabha" icon="plus" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Filter" icon="filter" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
            <baps-button label="Calendar" icon="calendar" severity="secondary" [outlined]="true" size="small" [brand]="brand" />
          </baps-button-group>
        </baps-divider>
      </div>
    `,
  }),
};
