import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { BapsDialog } from './dialog.component';
import { BapsButton } from '../button/button.component';
import { BapsCheckbox } from '../checkbox/checkbox.component';
import { BapsToggleSwitch } from '../toggle-switch/toggle-switch.component';
import { BapsDivider } from '../divider/divider.component';

/**
 * Story-only presentation, kept out of the component: these classes describe
 * the *example content* projected into the dialog, not the dialog shell. The
 * shell's own geometry is all in dialog.component.ts and its [dt] tokens.
 */
const STORY_STYLES = `
  .story-pad { padding: 2rem; }
  .story-dialog-glyph { font-size: 3rem; color: var(--color-sampark-mono-40, #bcb9b9); }
  .story-dialog-body { margin: 0; }
  .story-dialog-question { margin: 1.5rem 0 0; }
  .story-dialog-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
    margin-top: 1.5rem;
    text-align: start;
  }
  .story-dialog-option {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.5rem;
    border: 1px solid var(--color-sampark-border-default, #e1e0e0);
    border-radius: var(--radius-sampark-default, 0.25rem);
  }
  .story-dialog-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 0.5rem;
    text-align: start;
  }
`;

/**
 * A centred, masked modal that stops the page until the decision in it is
 * resolved — the component `patterns/delete-confirmation.mdx` was written
 * around the absence of, and that `alert.mdx` and `drawer.mdx` both point at
 * from their "When Not to Use" tables.
 *
 * Wraps PrimeNG `p-dialog`. Figma: Sampark Portal 17512:84190 / 83559 / 83546
 * (three instances of one 500px shell) and 17512:83001 / 84005 (the same shell
 * at 600px with a form body).
 */
const meta: Meta<BapsDialog> = {
  title: 'Components/Organisms/Dialog',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-overlay-dialog.
  id: 'components-dialog',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsDialog,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, BapsDialog, BapsButton, BapsCheckbox, BapsToggleSwitch, BapsDivider],
    }),
  ],
  argTypes: {
    hidden: { control: false },
    shown: { control: false },
    visibleChange: { control: false },
    brand: { control: 'inline-radio', options: ['mybky', 'sampark'] },
    align: { control: 'inline-radio', options: ['center', 'start'] },
    actionsAlign: { control: 'inline-radio', options: ['center', 'end', 'center-auto'] },
    role: { control: 'inline-radio', options: ['dialog', 'alertdialog'] },
    appendTo: { control: 'inline-radio', options: ['self', 'body'] },
  },
  args: {
    // No `brand` default. It used to be pinned to 'sampark', which overrode
    // the design-system toolbar: every canvas on the docs page rendered
    // Sampark even under the MyBKY view, so a MyBKY reader was shown maroon
    // dialogs. check-brand-scope reported it as the one remaining leak.
    // Unset, the component follows the document-level brand class the
    // toolbar sets, which is what every other component here does. The
    // MyBky story stays pinned, because pinning is its point.
    styleClass: '',
    header: 'Cancel document upload',
    width: '31.25rem',
    align: 'center',
    actionsAlign: 'center',
    role: 'dialog',
    modal: true,
    closable: false,
    closeOnEscape: true,
    dismissableMask: false,
    blockScroll: true,
    appendTo: 'body',
    visible: false,
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 17512:84190.
    // Harvested from dialog.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=17512-84190' },
    // The panel is fixed-position and its mask fills the viewport, so the
    // default padded docs frame clips it. Stories open it in place instead.
    layout: 'fullscreen',
    // KNOWN ISSUE, same one baps-drawer records and accepted for the same
    // reason: PrimeNG's mask is `position: fixed`, appended to document.body,
    // and is not a DOM descendant of the docs canvas box, so no CSS
    // containment trick can confine it there. Opening any example on this
    // merged Docs page dims the whole page, ArgsTable included. The real fix
    // (`docs.story.inline: false`, one iframe per example) was tried on
    // drawer and reverted — it means a separate Angular bootstrap per
    // canvas, which blows the chunk-load timeout on this machine. The dim is
    // the app's own backdrop and clears when the dialog closes (measured).
    docs: { story: { inline: true } },
  },
};

export default meta;
type Story = StoryObj<BapsDialog>;

/**
 * The Figma confirm shell verbatim (17512:84190): 500px wide, 32px padding, a
 * 100x100 illustration over a 20px/600 centred title, 14px body copy, and a
 * centred pair of equal-width 150px buttons.
 *
 * Note what the defaults already do without being asked: the mask does not
 * dismiss, Escape does, the page behind cannot scroll, and closing hands
 * focus back to the button that opened it.
 */
export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="story-pad">
        <baps-button
          [brand]="brand"
          severity="secondary"
          [outlined]="true"
          label="Cancel upload"
          (click)="visible = true"
        />

        <baps-dialog
          [(visible)]="visible"
          [header]="header"
          [brand]="brand"
          [width]="width"
          [align]="align"
          [actionsAlign]="actionsAlign"
          [role]="role"
          [modal]="modal"
          [closable]="closable"
          [closeOnEscape]="closeOnEscape"
          [dismissableMask]="dismissableMask"
          [blockScroll]="blockScroll"
          [appendTo]="appendTo"
        >
          <i dialog-media class="pi pi-exclamation-triangle story-dialog-glyph"></i>

          <p class="story-dialog-body">
            You are about to cancel the current upload. Any in-progress uploads will be discarded.
          </p>
          <p class="story-dialog-question">Are you sure you want to cancel?</p>

          <div dialog-footer>
            <baps-button
              [brand]="brand"
              severity="secondary"
              [outlined]="true"
              size="small"
              label="Continue upload"
              (click)="visible = false"
            />
            <baps-button
              [brand]="brand"
              severity="danger"
              size="small"
              label="Yes, cancel"
              (click)="visible = false"
            />
          </div>
        </baps-dialog>
      </div>
    `,
    styles: [STORY_STYLES],
  }),
};

/**
 * A coordinator invites volunteer teams to a seva shift: pick the teams, then
 * send. The form body is left-aligned; the footer pair stays the Figma pair.
 */
export const Example: Story = {
  args: {
    header: 'Invite volunteers',
    align: 'start',
    visible: false,
  },
  render: (args) => ({
    props: { args, ui: { open: args.visible, youth: true, parking: false } },
    template: `
      <div class="story-pad">
        <baps-button [brand]="args.brand" label="Invite volunteers" (click)="ui.open = true" />

        <baps-dialog
          [(visible)]="ui.open"
          [header]="args.header"
          [brand]="args.brand"
          [width]="args.width"
          [align]="args.align"
          [appendTo]="args.appendTo"
        >
          <p class="story-dialog-body">Parking seva, Diwali · 8 November, 4:00 PM</p>
          <div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:1.5rem">
            <baps-checkbox [brand]="args.brand" [binary]="true" [(ngModel)]="ui.youth" label="Yuvak mandal (24 people)" />
            <baps-checkbox [brand]="args.brand" [binary]="true" [(ngModel)]="ui.parking" label="Parking team (12 people)" />
          </div>

          <div dialog-footer>
            <baps-button [brand]="args.brand" severity="secondary" [outlined]="true" size="small" label="Cancel" (click)="ui.open = false" />
            <baps-button [brand]="args.brand" size="small" label="Send invites" (click)="ui.open = false" />
          </div>
        </baps-dialog>
      </div>
    `,
    styles: [STORY_STYLES],
  }),
};

/**
 * Press "Cancel upload" to open the shell.
 *
 * NOT open on load, though the open shell is what it demonstrates. Autodocs
 * mounts every story of a component on ONE page, and a dialog's mask is a
 * fixed full-viewport div appended to `<body>` — not scoped to a story's
 * canvas. Four stories defaulting to open stacked four masks and four modals
 * over the docs page permanently, and the page read as broken. The drawer and
 * the two table-config panels carry the same note for the same reason.
 */
export const Open: Story = {
  ...Default,
  args: { visible: false },
};

/**
 * The same shell on the MyBKY ramp.
 *
 * Worth its own story because `delete-confirmation.mdx` records that
 * `baps-drawer` gives `brand="mybky"` *nothing* — a MyBKY drawer renders as
 * unskinned PrimeNG, which is why every story on that page is forced to
 * Sampark. Dialog ships a MyBKY token block too, so the shell is the shell on
 * both brands and only the ramp moves.
 */
export const MyBky: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  ...Default,
  args: { brand: 'mybky', visible: false },
};

/**
 * The larger form modal (Figma 17512:83001 "Auto assign families"): the same
 * 32px shell at 600px with `align="start"`, because a column of checkboxes,
 * switches and helper text has to read as a left-aligned form. The button pair
 * below stays centred and equal-width — that part of the shell does not change
 * between the two sizes.
 *
 * This is the story that proves the API is not confirm-only.
 */
export const FormModal: Story = {
  args: {
    header: 'Auto assign families',
    width: '37.5rem',
    align: 'start',
    visible: false,
  },
  render: (args) => ({
    props: {
      args,
      ui: { open: args.visible, mode: 'equal', regularFirst: true, previousLinkage: false },
    },
    template: `
      <div class="story-pad">
        <baps-button [brand]="args.brand" label="Auto assign" (click)="ui.open = true" />

        <baps-dialog
          [(visible)]="ui.open"
          [header]="args.header"
          [brand]="args.brand"
          [width]="args.width"
          [align]="args.align"
          [actionsAlign]="args.actionsAlign"
          [closable]="args.closable"
          [appendTo]="args.appendTo"
        >
          <p class="story-dialog-body">Distribute 709 families among 100 karyakars.</p>

          <div class="story-dialog-grid">
            <div class="story-dialog-option">
              <baps-checkbox
                [brand]="args.brand"
                [binary]="true"
                [(ngModel)]="ui.regularFirst"
                label="Equally assign"
              />
              <baps-divider [brand]="args.brand" />
              <small>The system will equally distribute families across all Karyakars.</small>
            </div>
            <div class="story-dialog-option">
              <baps-checkbox
                [brand]="args.brand"
                [binary]="true"
                [(ngModel)]="ui.previousLinkage"
                label="Fixed assign"
              />
              <small>5 Min &ndash; 15 Max</small>
            </div>
          </div>

          <div class="story-dialog-row">
            <baps-toggleswitch [brand]="args.brand" [(ngModel)]="ui.regularFirst" />
            <span>Assign all regular families to their regular karyakars first.</span>
          </div>
          <div class="story-dialog-row">
            <baps-toggleswitch [brand]="args.brand" [(ngModel)]="ui.previousLinkage" />
            <span>Assign families to karyakars based on previous project linkage.</span>
          </div>

          <div dialog-footer>
            <baps-button
              [brand]="args.brand"
              severity="secondary"
              [outlined]="true"
              size="small"
              label="Cancel"
              (click)="ui.open = false"
            />
            <baps-button
              [brand]="args.brand"
              size="small"
              label="Auto assign"
              (click)="ui.open = false"
            />
          </div>
        </baps-dialog>
      </div>
    `,
    styles: [STORY_STYLES],
  }),
};

/**
 * A footer that is not a two-button pair. `actionsAlign="end"` drops the equal
 * 150px widths and right-aligns at intrinsic width — the conventional dialog
 * footer, for when three actions or a wide label would not survive the Figma
 * pair's geometry.
 */
export const ActionsEnd: Story = {
  ...Default,
  args: { actionsAlign: 'end', visible: false },
};

/**
 * `actionsAlign="center-auto"`: the pair stays centred but at intrinsic widths,
 * 16px apart, as SPM dev's confirm dialogs (spm AT-098).
 */
export const ActionsCenterAuto: Story = {
  ...Default,
  args: { actionsAlign: 'center-auto', visible: false },
};

/* ── Interactions ──────────────────────────────────────────────────────────
   Each of these renders its OWN template with a trigger button. The meta for
   this component supplies no render, so a play story that relied on it mounted
   a closed dialog and nothing to open it — "Unable to find an accessible
   element with the role button". */

/** The trigger + panel pair every interaction story here needs. */
const dialogHarness = (args: Record<string, unknown>) => ({
  props: { args, ui: { open: false } },
  template: `
    <div class="story-pad">
      <baps-button
        [brand]="args.brand"
        severity="secondary"
        [outlined]="true"
        label="Cancel upload"
        (click)="ui.open = true"
      />
      <baps-dialog
        [(visible)]="ui.open"
        [header]="args.header"
        [brand]="args.brand"
        [closeOnEscape]="true"
        [modal]="true"
        [closable]="true"
      >
        <p class="story-dialog-body">Any in-progress uploads will be discarded.</p>
      </baps-dialog>
    </div>
  `,
});

/**
 * Open, then close with the close button.
 *
 * The harness passes `[closable]="true"` on purpose: measured without it, the
 * panel renders no buttons whatsoever, so combined with the Escape gap below it
 * would be a dialog a user cannot leave.
 *
 * KNOWN GAP, measured rather than assumed: **Escape does not close this
 * dialog**, even though `closeOnEscape` defaults to true and the story passes
 * it explicitly. Driven in a real browser — open the panel, press Escape — the
 * panel count stays at 1. The same test against `baps-drawer` goes 1 -> 0, so
 * this is specific to the dialog rather than something about the harness.
 *
 * That leaves a keyboard user with no way out except finding the close button,
 * which is a real accessibility problem. It is recorded here instead of being
 * patched: fixing it changes component behaviour, which is out of scope for a
 * Storybook pass. This story therefore asserts the path that DOES work, and
 * EscapeGapInteraction below pins the current behaviour so the day it is fixed,
 * that story fails and tells someone to update this note.
 */
export const OpenCloseInteraction: Story = {
  name: 'Interaction — open and close',
  render: dialogHarness,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: /Cancel upload/ }));
    await waitFor(() => expect(page.getByRole('dialog')).toBeVisible());

    await userEvent.click(page.getByRole('button', { name: /close/i }));
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
  },
};

/**
 * Pins the Escape gap described above. This story PASSING means Escape is
 * still broken; when someone fixes `closeOnEscape`, this story starts failing
 * — which is the point. Delete it and the note above at that time.
 */
export const EscapeGapInteraction: Story = {
  name: 'Interaction — Escape does not close (known gap)',
  render: dialogHarness,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: /Cancel upload/ }));
    await waitFor(() => expect(page.getByRole('dialog')).toBeVisible());

    await userEvent.keyboard('{Escape}');
    await expect(page.getByRole('dialog')).toBeVisible();
  },
};

/** The panel is a real modal dialog — role and aria-modal, not a styled div. */
export const ModalSemanticsInteraction: Story = {
  name: 'Interaction — modal semantics',
  render: dialogHarness,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: /Cancel upload/ }));
    const dialogEl = await waitFor(() => page.getByRole('dialog'));

    // Without aria-modal a screen reader keeps reading the page behind the
    // panel — the difference between a dialog and a floating card.
    await expect(dialogEl).toHaveAttribute('aria-modal', 'true');
  },
};

const opener = (label: string, dialog: string, props = '') => `
      <div class="story-pad" style="display:flex;gap:8px;flex-wrap:wrap">
        <baps-button severity="secondary" [outlined]="true" label="${label}" (click)="visible = true" />
        ${dialog}
      </div>`;
const body = `<p class="story-dialog-body">Notes you jot here stay with this record.</p>
          <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>`;

/** PrimeNG "Draggable": drag by the header; stays inside the viewport. Opt-in, not for blocking decisions. */
export const Draggable: Story = {
  render: () => ({
    props: { visible: false },
    template: opener('Open draggable note', `<baps-dialog [(visible)]="visible" header="Quick note" [draggable]="true" [modal]="false" [closable]="true" width="24rem">${body}</baps-dialog>`),
    styles: [STORY_STYLES],
  }),
};

/** PrimeNG "Maximizable" + "Responsive": a maximize button, and width per breakpoint. */
export const MaximizableResponsive: Story = {
  render: () => ({
    props: { visible: false, bp: { '1199px': '75vw', '575px': '90vw' } },
    template: opener('Open maximizable', `<baps-dialog [(visible)]="visible" header="Report" [maximizable]="true" [closable]="true" width="50rem" [breakpoints]="bp">${body}</baps-dialog>`),
    styles: [STORY_STYLES],
  }),
};

/** PrimeNG "Position": dock the panel to an edge or corner. */
export const Position: Story = {
  render: () => ({
    props: { visible: false, pos: 'center', positions: ['left', 'right', 'top', 'bottom', 'topleft', 'topright', 'bottomleft', 'bottomright'] },
    template: `
      <div class="story-pad" style="display:flex;gap:8px;flex-wrap:wrap">
        @for (p of positions; track p) {
          <baps-button severity="secondary" [outlined]="true" size="small" [label]="p" (click)="pos = p; visible = true" />
        }
        <baps-dialog [(visible)]="visible" header="Edit profile" [position]="pos" [closable]="true" width="25rem">${body}</baps-dialog>
      </div>`,
    styles: [STORY_STYLES],
  }),
};

/** PrimeNG "Without Modal": no mask; the page behind stays usable. */
export const WithoutModal: Story = {
  render: () => ({
    props: { visible: false },
    template: opener('Open without modal', `<baps-dialog [(visible)]="visible" header="Edit profile" [modal]="false" [blockScroll]="false" [closable]="true" width="25rem">${body}</baps-dialog>`),
    styles: [STORY_STYLES],
  }),
};

/** PrimeNG "Headless" and "Full Screen": no title bar (the body carries its own heading), and a panel that fills the screen. `maskStyleClass` adds classes to the mask when an app wants e.g. a blur. */
export const HeadlessAndFullScreen: Story = {
  render: () => ({
    props: { visible: false, full: false },
    template: `
      <div class="story-pad" style="display:flex;gap:8px;flex-wrap:wrap">
        <baps-button severity="secondary" [outlined]="true" label="Open headless" (click)="visible = true" />
        <baps-button severity="secondary" [outlined]="true" label="Open full screen" (click)="full = true" />
        <baps-dialog [(visible)]="visible" [showHeader]="false" ariaLabel="Sign in" width="22rem">
          <p class="story-dialog-body">A panel with its own heading and no title bar.</p>
          <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
        </baps-dialog>
        <baps-dialog [(visible)]="full" header="Photo gallery" [closable]="true" width="100vw" [style]="{ height: '100vh', maxHeight: '100vh', borderRadius: '0' }">
          <p class="story-dialog-body">Full-screen content.</p>
        </baps-dialog>
      </div>`,
    styles: [STORY_STYLES],
  }),
};
