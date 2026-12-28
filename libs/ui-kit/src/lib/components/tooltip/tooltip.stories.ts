import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { BapsTooltip } from './tooltip.directive';
import { moduleMetadata } from '@storybook/angular';
import { BapsButton } from '../button/button.component';

/**
 * Tooltip — plain-text bubble (default) or, on Sampark, a rich card with
 * title + supporting text + "Learn more →" link (Figma node 13197:90046).
 *
 * Previous story used a bare `<button pButton>` without importing PrimeNG's
 * ButtonModule and without a `label`/content — it rendered as an empty,
 * near-invisible native button, so there was nothing to hover. It also never
 * actually connected `bapsTooltip`'s text to the underlying PrimeNG Tooltip
 * (see tooltip.directive.ts fix). Both are fixed here: a real `baps-button`
 * with visible text, and content wired through the injected Tooltip instance.
 */
type TooltipArgs = BapsTooltip & {
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  tooltipDisabled?: boolean;
  appendTo?: 'body' | 'self';
};

const meta: Meta<TooltipArgs> = {
  title: 'Components/Atoms/Tooltip',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-overlay-tooltip.
  id: 'components-tooltip',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    bapsTooltip: { control: 'text' },
    tooltipTitle: { control: 'text' },
    tooltipLinkLabel: { control: 'text' },
    tooltipPosition: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    tooltipStyleClass: { control: 'text' },
    tooltipDisabled: { control: 'boolean' },
    appendTo: { control: 'inline-radio', options: [undefined, 'body', 'self'] },
  },
  args: {
    bapsTooltip: 'This is a Sampark tooltip',
    tooltipPosition: 'top',
    tooltipDisabled: false,
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 13197:90046.
    // Harvested from tooltip.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90046' },
  },
  component: BapsTooltip,
  decorators: [
    moduleMetadata({
      imports: [BapsTooltip, BapsButton],
    }),
  ],
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 80px; display: flex; justify-content: center;">
        <baps-button
          label="Hover me"
          [brand]="brand"
          [bapsTooltip]="bapsTooltip"
          [tooltipPosition]="tooltipPosition"
          [tooltipTitle]="tooltipTitle"
          [tooltipLinkLabel]="tooltipLinkLabel"
          [tooltipStyleClass]="tooltipStyleClass"
          [tooltipDisabled]="tooltipDisabled"
          [appendTo]="appendTo"
        ></baps-button>
      </div>
    `,
  }),
};

export default meta;

export const Default: StoryObj<TooltipArgs> = {};

/** Icon-only actions on an event row. The tooltip names each icon for sighted users; ariaLabel does it for screen readers. */
export const Example: StoryObj<TooltipArgs> = {
  render: () => ({
    template: `
      <div style="padding: 48px; display: flex; gap: 8px; justify-content: center;">
        <baps-button icon="edit" ariaLabel="Edit event" [text]="true" severity="secondary" bapsTooltip="Edit event"></baps-button>
        <baps-button icon="copy" ariaLabel="Duplicate event" [text]="true" severity="secondary" bapsTooltip="Duplicate event"></baps-button>
        <baps-button icon="trash" ariaLabel="Delete event" [text]="true" severity="secondary" bapsTooltip="Delete event"></baps-button>
      </div>
    `,
  }),
};

/**
 * Sampark Portal rich tooltip card — title, supporting text and a "Learn
 * more →" link on a white card with a soft shadow. Set `tooltipTitle` (and
 * optionally `tooltipLinkLabel`) alongside `bapsTooltip` to switch a
 * `brand="sampark"` tooltip into this layout.
 */
export const SamparkRichCard: StoryObj = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  name: 'Sampark rich card',
  render: () => ({
    template: `
      <div style="padding: 80px; display: flex; gap: 24px; justify-content: center;">
        <baps-button
          label="Top"
          severity="secondary"
          bapsTooltip="I'm Supporting Text"
          tooltipTitle="I'm Tooltip Title"
          tooltipLinkLabel="Learn more"
          tooltipPosition="top"
          brand="sampark"
        ></baps-button>
        <baps-button
          label="Right"
          severity="secondary"
          bapsTooltip="I'm Supporting Text"
          tooltipTitle="I'm Tooltip Title"
          tooltipLinkLabel="Learn more"
          tooltipPosition="right"
          brand="sampark"
        ></baps-button>
        <baps-button
          label="Bottom"
          severity="secondary"
          bapsTooltip="I'm Supporting Text"
          tooltipTitle="I'm Tooltip Title"
          tooltipLinkLabel="Learn more"
          tooltipPosition="bottom"
          brand="sampark"
        ></baps-button>
        <baps-button
          label="Left"
          severity="secondary"
          bapsTooltip="I'm Supporting Text"
          tooltipTitle="I'm Tooltip Title"
          tooltipLinkLabel="Learn more"
          tooltipPosition="left"
          brand="sampark"
        ></baps-button>
      </div>
    `,
  }),
};

/* ── Interactions ──────────────────────────────────────────────────────── */

/**
 * Hover shows it, unhover hides it again.
 *
 * The unhover half is the one that regresses: a tooltip that appears is
 * obvious in review, a tooltip that never leaves is only obvious in use.
 * Portaled to `<body>`, so queried on the document rather than the canvas.
 */
export const HoverInteraction: StoryObj<BapsTooltip & { tooltipText: string; tooltipPosition: string }> = {
  name: 'Interaction — hover',
  args: { tooltipText: 'This is a Sampark tooltip', tooltipPosition: 'top' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Hover me' });

    await userEvent.hover(trigger);
    await waitFor(() => expect(page.getByText('This is a Sampark tooltip')).toBeVisible());

    await userEvent.unhover(trigger);
    await waitFor(() =>
      expect(page.queryByText('This is a Sampark tooltip')).not.toBeInTheDocument(),
    );
  },
};

/**
 * Focus shows it too — but ONLY with `tooltipEvent="both"`.
 *
 * Measured: with the default event the tooltip appears on hover and NOT on
 * focus, so a keyboard user never sees it. PrimeNG's default `tooltipEvent` is
 * `hover`, and this directive forwards the input, so the fix is per-instance
 * configuration rather than a component change — which is exactly what this
 * story documents. Reach for it on anything a keyboard user has to operate.
 */
export const FocusInteraction: StoryObj = {
  name: 'Interaction — focus (tooltipEvent="both")',
  render: () => ({
    template: `
      <div style="padding: 80px; display: flex; justify-content: center;">
        <baps-button
          label="Hover me"
          bapsTooltip="This is a Sampark tooltip"
          tooltipEvent="both"
          tooltipPosition="top"
        ></baps-button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    const trigger = canvas.getByRole('button', { name: 'Hover me' });
    trigger.focus();
    await expect(trigger).toHaveFocus();
    await waitFor(() => expect(page.getByText('This is a Sampark tooltip')).toBeVisible());
  },
};

/** A conditional tooltip must remain absent even when its trigger is hovered. */
export const DisabledInteraction: StoryObj<TooltipArgs> = {
  name: 'Interaction — disabled',
  args: {
    bapsTooltip: 'This tooltip is disabled',
    tooltipDisabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Hover me' });

    await userEvent.hover(trigger);
    await new Promise((resolve) => setTimeout(resolve, 250));
    await expect(page.queryByText('This tooltip is disabled')).not.toBeInTheDocument();
  },
};

/**
 * The twelve Figma beak types ("🟢 Component Library" Tooltips, 653:7324).
 * Figma names a type by where the BEAK sits on the card. "Bottom left" is a
 * beak on the card's bottom edge, toward the left, so the card is above the
 * host and extends to the right. In the kit that is `tooltipPosition="top"`
 * plus `tooltipAlign="start"`. Hover or focus a button to see its tooltip.
 */
export const ArrowAlignments: StoryObj<TooltipArgs> = {
  render: () => ({
    props: {
      types: [
        { name: 'Bottom left', position: 'top', align: 'start' },
        { name: 'Bottom center', position: 'top', align: 'center' },
        { name: 'Bottom right', position: 'top', align: 'end' },
        { name: 'Top left', position: 'bottom', align: 'start' },
        { name: 'Top center', position: 'bottom', align: 'center' },
        { name: 'Top right', position: 'bottom', align: 'end' },
        { name: 'Left top', position: 'right', align: 'start' },
        { name: 'Left center', position: 'right', align: 'center' },
        { name: 'Left bottom', position: 'right', align: 'end' },
        { name: 'Right top', position: 'left', align: 'start' },
        { name: 'Right center', position: 'left', align: 'center' },
        { name: 'Right bottom', position: 'left', align: 'end' },
      ],
    },
    template: `
      <!-- Fixed-width cells that wrap, each button centred in its cell: a left
           or right bubble then lands in the empty half of its own cell and the
           next cell's, never on a neighbouring button. The old fixed grid
           (3 x 10rem + 9rem gaps + 12rem padding) was wider than the docs
           preview, so the third column was clipped and bubbles covered it. -->
      <div style="display:flex; flex-wrap:wrap; justify-content:center; row-gap:4.5rem; padding:4rem 0">
        @for (t of types; track t.name) {
          <div style="width:15rem; display:flex; justify-content:center">
            <baps-button
              severity="secondary"
              [outlined]="true"
              [label]="t.name"
              [bapsTooltip]="t.name"
              [tooltipPosition]="t.position"
              [tooltipAlign]="t.align"
            />
          </div>
        }
      </div>
    `,
  }),
};

/**
 * Untitled UI tooltip variants (zXcpCj6tGToI8RVYKsSZll 1052:489):
 * `tooltipArrow=false` is "Arrow=None", `tooltipTheme="light"` is the white
 * tooltip for short text, and a tooltip with a title and supporting text
 * widens to 320px. Hover or focus a button to see its tooltip.
 */
export const UntitledVariants: StoryObj<TooltipArgs> = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:2rem; padding:4rem 0">
        <baps-button severity="secondary" [outlined]="true" label="No arrow"
          bapsTooltip="Opens the seva roster" [tooltipArrow]="false" />
        <baps-button severity="secondary" [outlined]="true" label="Light"
          bapsTooltip="Opens the seva roster" tooltipTheme="light" />
        <baps-button severity="secondary" [outlined]="true" label="Title and text"
          tooltipTitle="Parking seva"
          bapsTooltip="Volunteers meet at the north gate at 4:00 PM. Bring your seva badge and a torch."
          tooltipPosition="bottom" />
      </div>
    `,
  }),
};
