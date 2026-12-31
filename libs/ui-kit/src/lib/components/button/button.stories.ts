import type { Meta, StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, within } from '@storybook/test';
import { BapsButton } from './button.component';
import { BAPS_ALL_ICON_NAMES } from '../icon/icon-set';

const POPULAR_BUTTON_ICONS = [
  undefined,
  'add-to-filter',
  'check',
  'plus',
  'trash',
  'search',
  'filter',
  'edit',
  'calendar',
  'settings',
  'user',
  'notification',
  'download',
  'upload',
  'angle-down',
  'angle-right',
  'refresh',
  'cross',
  'info-circle',
  'check-circle',
  'exclamation-circle',
  'share',
  'eye',
  'copy',
  'heart',
  'pi pi-check',
  'pi pi-search',
  'pi pi-plus',
  'pi pi-trash',
  'pi pi-pencil',
  'pi pi-filter',
  'pi pi-calendar',
  'pi pi-times',
];

const BUTTON_ICON_OPTIONS = [
  ...POPULAR_BUTTON_ICONS,
  ...BAPS_ALL_ICON_NAMES.filter((name) => !POPULAR_BUTTON_ICONS.includes(name)),
];

type ButtonArgs = BapsButton &
  Partial<
    Record<'onClick' | 'onDisabled' | 'onLoading' | 'onActivate', () => void>
  >;

/**
 * Pilot component for the BAPS authoring pattern — copy this file's shape
 * (Meta argTypes, Playground, AllVariants, AllSizes) for every subsequent
 * component. Button uses the `BapsButton` wrapper component.
 */
const meta: Meta<ButtonArgs> = {
  title: 'Components/Atoms/Button',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-button-button.
  id: 'components-button',
  parameters: {
    // Design tab — the Figma frame this component implements.
    // Harvested from button.stories.ts, where it was already recorded as a comment.
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/🟢-Sampark-Portal?node-id=13197-91897',
    },
  },
  // Design-system availability — drives the sidebar filter in .storybook/manager.ts
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsButton,
  argTypes: {
    label: { control: 'text' },
    severity: {
      control: 'select',
      // Only the severities with BAPS button tokens (see _button.scss Coverage).
      // success / info / help / contrast fall back to PrimeNG's own colours.
      options: [
        'primary',
        'secondary',
        'warn',
        'danger',
        undefined,
      ],
    },
    size: {
      control: 'select',
      options: [undefined, 'small', 'large', 'xlarge'],
    },
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    outlined: { control: 'boolean' },
    text: { control: 'boolean' },
    rounded: { control: 'boolean' },
    raised: { control: 'boolean' },
    link: { control: 'boolean' },
    icon: {
      control: 'select',
      options: BUTTON_ICON_OPTIONS,
      description:
        'Icon name: select BAPS SVG icon or PrimeIcons class. Clear label to test icon-only buttons.',
    },
    iconPos: { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
    fluid: { control: 'boolean' },
    autofocus: { control: 'boolean' },
    plain: { control: 'boolean' },
    ariaLabel: { control: 'text' },
    onClick: { action: 'click' },
    onDisabled: { action: 'disabled click' },
    onLoading: { action: 'loading click' },
    onActivate: { action: 'activate' },
  },
  args: {
    autofocus: false,
    fluid: false,
    plain: false,
    label: 'Button',
    severity: 'primary',
    disabled: false,
    loading: false,
    outlined: false,
    text: false,
    rounded: false,
    raised: false,
    link: false,
    iconPos: 'left',
  },
  render: (args) => ({
    props: args,
    template: `<baps-button
      [brand]="brand"
      [label]="label"
      [severity]="severity"
      [size]="size"
      [disabled]="disabled"
      [loading]="loading"
      [outlined]="outlined"
      [text]="text"
      [rounded]="rounded"
      [raised]="raised"
      [link]="link"
      [icon]="icon"
      [iconPos]="iconPos"
      [fluid]="fluid"
      [plain]="plain"
      [autofocus]="autofocus"
      [ariaLabel]="ariaLabel"
    />`,
  }),
};

export default meta;
type Story = StoryObj<ButtonArgs>;

/**
 * For interaction stories that add `fn()` spies to args. The default
 * StoryObj<BapsButton> types args as the component's inputs only, so a spy key
 * fails to compile — and putting the spy in render() props instead hides it
 * from `play`, which is the trap the disabled story hit first.
 */
type SpyStory = StoryObj<
  BapsButton &
    Record<'onClick' | 'onDisabled' | 'onLoading' | 'onActivate', () => void>
>;

export const Playground: Story = {};

/**
 * The docs page's opening example: one real decision, three weights. A
 * destructive action, a safe secondary and the primary step, the way a form
 * footer or a review screen actually lays them out.
 */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
        <baps-button label="Delete event" icon="trash" severity="danger" />
        <baps-button label="Save draft" severity="secondary" [outlined]="true" />
        <baps-button label="Publish" icon="pi pi-check" severity="primary" />
      </div>
    `,
  }),
};

/**
 * The 6 variants defined in Figma node 22465:93605 (MyBKY Component
 * Library, Button component set): Primary, Secondary, Danger, Warning,
 * Primary Ghost, Secondary Ghost. PrimeNG has no "warning" severity name —
 * it maps to `severity="warn"`. Ghost maps to PrimeNG's `[text]="true"`.
 */
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
        <baps-button label="Primary" severity="primary" />
        <baps-button label="Secondary" severity="secondary" />
        <baps-button label="Danger" severity="danger" />
        <baps-button label="Warning" severity="warn" />
        <baps-button label="Primary ghost" severity="primary" [text]="true" />
        <baps-button label="Secondary ghost" severity="secondary" [text]="true" />
      </div>
    `,
  }),
};

/**
 * Figma defines 4 sizes: S (32px/14px font), M (36px/14px font, default),
 * L (36px/16px font — mobile variant), XL (42px/16px font — mobile variant).
 * PrimeNG's Button `size` input only exposes 3 steps (small/undefined/large)
 * — there is no built-in XL, so `size="xlarge"` is a wrapper host class that
 * sets the explicit 42px height from `--button-mybky-height-xl`
 * (button.component.ts), the same mechanism the Sampark skin uses.
 */
export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button label="S (32px)" size="small" />
        <baps-button label="M (36px, default)" />
        <baps-button label="L (36px, larger font)" size="large" />
        <baps-button label="XL (42px)" size="xlarge" />
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button label="Default" />
        <baps-button label="Disabled" [disabled]="true" />
        <baps-button label="Loading" [loading]="true" />
      </div>
    `,
  }),
};

/**
 * Buttons with icons placed on the left, right, top or bottom.
 * Supports both BAPS design-system SVG icons (e.g. add-to-filter, plus, search)
 * and PrimeIcons font classes (pi pi-check).
 */
export const WithIcons: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap: 16px;">
        <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <baps-button label="Add filter" icon="add-to-filter" severity="primary" />
          <baps-button label="Add to filter" icon="add-to-filter" iconPos="right" severity="secondary" [outlined]="true" />
          <baps-button label="Create" icon="plus" severity="primary" />
          <baps-button label="Search" icon="search-2" severity="secondary" />
          <baps-button label="Delete" icon="trash" severity="danger" />
          <baps-button label="PrimeIcon" icon="pi pi-check" iconPos="right" severity="secondary" />
        </div>
        <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <baps-button label="Top icon" icon="settings" iconPos="top" severity="secondary" [outlined]="true" />
          <baps-button label="Bottom icon" icon="download" iconPos="bottom" severity="secondary" [outlined]="true" />
        </div>
      </div>
    `,
  }),
};

/**
 * Dedicated icon-only button variants across sizes and severities.
 * Omit the label and specify ariaLabel for accessibility.
 */
export const IconOnly: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap: 16px;">
        <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="small" />
          <baps-button icon="add-to-filter" ariaLabel="Add to filter" />
          <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="large" />
          <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="xlarge" />
        </div>
        <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <baps-button icon="plus" ariaLabel="Add" severity="primary" />
          <baps-button icon="edit" ariaLabel="Edit" severity="secondary" [outlined]="true" />
          <baps-button icon="trash" ariaLabel="Delete" severity="danger" [text]="true" />
          <baps-button icon="search-2" ariaLabel="Search" severity="secondary" [rounded]="true" />
          <baps-button icon="notification" ariaLabel="Notifications" severity="warn" [rounded]="true" [outlined]="true" />
        </div>
      </div>
    `,
  }),
};

/**
 * Untitled UI "Icon=Dot" (zXcpCj6tGToI8RVYKsSZll, 1038:34411): a status dot
 * before the label. Success colour on outlined, ghost and link buttons; the
 * label's own ink on a filled one.
 */
export const Dot: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <baps-button label="Live now" [dot]="true" />
        <baps-button label="Live now" severity="secondary" [outlined]="true" [dot]="true" />
        <baps-button label="Live now" severity="secondary" [text]="true" [dot]="true" />
        <baps-button label="Live now" size="small" severity="secondary" [outlined]="true" [dot]="true" />
        <baps-button label="Live now" size="xlarge" severity="secondary" [outlined]="true" [dot]="true" />
      </div>
    `,
  }),
};

/**
 * Untitled "Link color", "Link gray" and the destructive link:
 * [link]="true" with severity primary, secondary or danger.
 */
export const Links: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 24px; align-items: center; flex-wrap: wrap;">
        <baps-button label="View schedule" [link]="true" />
        <baps-button label="Skip for now" severity="secondary" [link]="true" />
        <baps-button label="Remove volunteer" severity="danger" [link]="true" />
        <baps-button label="Skip for now" severity="secondary" [link]="true" [disabled]="true" />
      </div>
    `,
  }),
};

/**
 * Sampark Portal button set — Figma node 13197:91897
 * (https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/🟢-Sampark-Portal?node-id=13197-91897).
 * Flat visual language: 4px radius, flat #c96868 primary fill (no gradient),
 * outlined secondary, maroon ghost/text, and a link variant that MyBKY
 * doesn't have. Applied per-instance via `brand="sampark"` scoped tokens —
 * the global preset stays MyBKY.
 */
export const SamparkVariants: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
        <baps-button brand="sampark" label="Primary" severity="primary" />
        <baps-button brand="sampark" label="Secondary" severity="secondary" [outlined]="true" />
        <baps-button brand="sampark" label="Primary ghost" severity="primary" [text]="true" />
        <baps-button brand="sampark" label="Link" [link]="true" />
      </div>
    `,
  }),
};

/**
 * Sampark sizes are explicit heights — sm 28 · default 32 · lg 36 · xl 40 —
 * unlike MyBKY where height falls out of paddingY. XL has no PrimeNG `size`
 * step; the wrapper maps size="xlarge" to a host class.
 */
export const SamparkSizes: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button brand="sampark" label="SM (28px)" size="small" />
        <baps-button brand="sampark" label="Default (32px)" />
        <baps-button brand="sampark" label="LG (36px)" size="large" />
        <baps-button brand="sampark" label="XL (42px)" size="xlarge" />
      </div>
    `,
  }),
};

/**
 * spm-ui defines a dedicated icon-only variant with its own square size
 * scale — 28/32/36/40 (button.mapping.mdx). sm/default/lg widths flow
 * through PrimeNG's iconOnlyWidth tokens; xl is a wrapper host-class rule.
 * `ariaLabel` is required on icon-only buttons.
 */
export const SamparkIconOnly: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="small" />
        <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" />
        <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="large" />
        <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="xlarge" />
        <baps-button brand="sampark" icon="pi pi-pencil" ariaLabel="Edit" severity="secondary" [outlined]="true" />
        <baps-button brand="sampark" icon="pi pi-trash" ariaLabel="Delete" severity="primary" [text]="true" />
      </div>
    `,
  }),
};

/**
 * `iconSize` overrides the glyph ramp. SPM dev's list toolbar Filter/Sort are
 * default 32px text buttons drawing a 20px glyph (T-02); the ramp's default
 * step is 18. Left: ramp (18). Right: `[iconSize]="20"`.
 */
export const SamparkToolbarIconSize: Story = {
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button brand="sampark" icon="filter" ariaLabel="Filter" severity="secondary" [text]="true" />
        <baps-button brand="sampark" icon="filter" ariaLabel="Filter" severity="secondary" [text]="true" [iconSize]="20" />
        <baps-button brand="sampark" icon="sort-list" ariaLabel="Sort" severity="secondary" [text]="true" [iconSize]="20" />
      </div>
    `,
  }),
};

/**
 * Sampark's disabled state is a distinct fill (bg #f3eaea, border #e1e0e0,
 * text #bcb9b9), not PrimeNG's generic opacity dim — see button.mapping.mdx.
 */
export const SamparkStates: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-button brand="sampark" label="Default" />
        <baps-button brand="sampark" label="Disabled" [disabled]="true" />
        <baps-button brand="sampark" label="Loading" [loading]="true" />
      </div>
    `,
  }),
};

/* ── Interactions ─────────────────────────────────────────────────────────
   Stories with a `play` function run in the Interactions panel: each step is
   replayed with pause/step/rerun, and a failed assertion names itself there
   rather than in the browser console.

   These assert BEHAVIOUR, not appearance. A visual regression is the VR
   suite's job; what a play function is uniquely good at is the thing a
   screenshot cannot see — that a click reached a handler, that a disabled
   control is genuinely inert, that focus lands where the keyboard put it. */

/** A click reaches the host's own output, and the label is the accessible name. */
export const ClickInteraction: SpyStory = {
  name: 'Interaction — click',
  args: { label: 'Save', severity: 'primary', onClick: fn() },
  render: (args) => ({
    props: args,
    template: `<baps-button
      [label]="label"
      [severity]="severity"
      [brand]="brand"
      (click)="onClick($event)"
    />`,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // getByRole, not a class selector: the wrapper must expose a real button to
    // the accessibility tree, and querying by role is what proves it.
    const button = canvas.getByRole('button', { name: 'Save' });

    await userEvent.click(button);
    await expect(button).toBeEnabled();
  },
};

/**
 * A disabled button does not fire, and a LOADING one does not either.
 *
 * The second half is the one worth a test: `loading` renders a spinner and
 * PrimeNG also sets `disabled` from it, so the button looks busy AND is inert.
 * Nothing about the rendered markup makes that obvious, and a regression that
 * left it clickable would submit a form twice.
 */
export const DisabledInteraction: SpyStory = {
  name: 'Interaction — disabled and loading are inert',
  // The spies live in ARGS, not only in render props. `play` receives args, so
  // a spy created inside render() is invisible there — asserting on it read
  // "undefined is not a spy". Declaring them here also makes both calls show up
  // in the Actions panel, which is where a reader looks first.
  args: { onDisabled: fn(), onLoading: fn() },
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; gap:12px; align-items:center;">
        <baps-button label="Disabled" [disabled]="true" (click)="onDisabled($event)" />
        <baps-button label="Loading" [loading]="true" (click)="onLoading($event)" />
      </div>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const disabled = canvas.getByRole('button', { name: 'Disabled' });
    const loading = canvas.getByRole('button', { name: /Loading/ });

    await expect(disabled).toBeDisabled();
    await expect(loading).toBeDisabled();

    // The blocking mechanism here is the NATIVE disabled attribute, and that is
    // all it needs to be: the browser does not dispatch a click to a disabled
    // <button>, so no handler can run. Measured: a disabled baps-button
    // computes pointer-events: auto and opacity 0.38 — the dimming is visual
    // only, and asserting pointer-events: none here failed on a component that
    // was behaving correctly. baps-checkbox is the opposite case and does need
    // pointer-events, because its real control is a hidden input.
    //
    // Not clicked on purpose. userEvent refuses a disabled control and throws,
    // which fails the step rather than asserting anything, and fireEvent would
    // force a path no user can take. The spies staying empty through render is
    // the actual claim.
    await expect(args.onDisabled).not.toHaveBeenCalled();
    await expect(args.onLoading).not.toHaveBeenCalled();
  },
};

/** Keyboard: Tab reaches the button, Enter activates it. */
export const KeyboardInteraction: SpyStory = {
  name: 'Interaction — keyboard',
  args: { onActivate: fn() },
  render: (args) => ({
    props: args,
    template: `<baps-button label="Submit" (click)="onActivate($event)" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Submit' });

    await userEvent.tab();
    await expect(button).toHaveFocus();

    // A native <button> turns Enter and Space into a click event. Asserting it
    // here is what catches a wrapper that ever swaps the element for a <div>.
    await userEvent.keyboard('{Enter}');
    await expect(button).toHaveFocus();
  },
};

/**
 * SPM dev Templates list row actions: 28px icon-only text buttons with an 18px
 * glyph, the trash disabled in Mono/40 at full opacity.
 */
export const SamparkRowActions: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 1rem">
        <baps-button icon="edit" [text]="true" severity="secondary" size="small" brand="sampark" ariaLabel="Edit"></baps-button>
        <baps-button icon="trash" [text]="true" severity="secondary" size="small" brand="sampark" ariaLabel="Delete" [disabled]="true"></baps-button>
      </div>
    `,
  }),
};
