import { Component, Input, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata, applicationConfig } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';
import { MessageService } from 'primeng/api';
import { BapsToast } from './toast.component';
import { BapsButton } from '../button/button.component';

/**
 * A host that INJECTS MessageService, because a story template cannot.
 *
 * This is not story scaffolding for its own sake — it mirrors the only way the
 * component is usable in a real app: something has to hold the service and
 * call `add()`. A template-only story would have nothing to push messages
 * with, which is exactly the mistake the component's own doc warns about.
 */
@Component({
  selector: 'baps-toast-demo',
  imports: [BapsToast, BapsButton],
  template: `
    <div style="padding:1.5rem; display:flex; gap:0.5rem; flex-wrap:wrap">
      <baps-button
        label="Success"
        severity="success"
        [brand]="brand"
        (click)="push('success', 'Saved', 'Template updated.')"
      />
      <baps-button
        label="Info"
        [brand]="brand"
        (click)="push('info', 'Heads up', 'Sync runs at 6:30 PM.')"
      />
      <baps-button
        label="Warning"
        severity="warn"
        [brand]="brand"
        (click)="push('warn', 'Check this', 'Two rows have no department.')"
      />
      <baps-button
        label="Error"
        severity="danger"
        [brand]="brand"
        (click)="
          push('error', 'Could not save', 'The server rejected the change.')
        "
      />
    </div>
    <baps-toast
      [position]="position"
      [life]="life"
      [preventOpenDuplicates]="preventOpenDuplicates"
      [brand]="brand"
    />
  `,
})
class ToastDemo {
  @Input() position:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center'
    | 'center' = 'top-right';
  @Input() life = 4000;
  @Input() preventOpenDuplicates = false;
  @Input() brand: 'mybky' | 'sampark' = 'mybky';

  private readonly messages = inject(MessageService);

  push(severity: string, summary: string, detail: string): void {
    this.messages.add({ severity, summary, detail });
  }
}

/**
 * The page's opening example: one Save button on an event form, and the
 * confirmation it pushes. Same host pattern as ToastDemo, because something
 * has to inject MessageService. Nothing shows until the button is clicked.
 */
@Component({
  selector: 'baps-toast-save-demo',
  imports: [BapsToast, BapsButton],
  template: `
    <div style="padding:1.5rem">
      <baps-button label="Save event" (click)="save()" />
    </div>
    <baps-toast />
  `,
})
class ToastSaveDemo {
  private readonly messages = inject(MessageService);

  save(): void {
    this.messages.add({
      severity: 'success',
      summary: 'Event saved',
      detail: 'Yuva Sabha on 3 May 2026 is now visible to members.',
    });
  }
}

/**
 * Toast — transient notifications, rendered once near the app root.
 *
 * This wrapper takes no content. Messages arrive through PrimeNG's
 * `MessageService`, which the APPLICATION provides — these stories provide it
 * through `applicationConfig`, the same place a real app would.
 *
 * The usual way this silently does nothing: providing MessageService on a
 * COMPONENT rather than the root. The instance the caller injects is then a
 * different one from the instance the toast subscribes to, the message goes
 * nowhere, and nothing errors.
 *
 * Severity is carried by a 4px leading bar, not a tinted panel — a fully
 * coloured toast over live content is hard to read and harder to ignore.
 */
const meta: Meta<BapsToast> = {
  title: 'Components/Molecules/Toast',
  // Pinned so the categorised title above does not move the docs URL.
  id: 'components-toast',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // BapsToast, not ToastDemo. compodoc is run with `-p
  // libs/ui-kit/tsconfig.lib.json`, which excludes *.stories.ts, so a
  // story-local class can never reach documentation.json — naming one here
  // logged "Component not found in compodoc JSON: 'ToastDemo'" on every docs
  // render. Pointing at the exported component also makes the props table
  // describe the public API a consumer writes against, rather than a private
  // demo host.
  component: BapsToast,
  decorators: [
    applicationConfig({ providers: [MessageService] }),
    moduleMetadata({ imports: [ToastDemo] }),
  ],
  // Explicit, because `component` no longer names the thing that renders.
  // Without this Storybook would auto-template <baps-toast>, and the buttons
  // that push the messages — the entire point of these stories — would go.
  render: (args) => ({
    props: args,
    template: `<baps-toast-demo
      [position]="position"
      [life]="life"
      [preventOpenDuplicates]="preventOpenDuplicates"
      [brand]="brand" />`,
  }),
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-right',
        'top-left',
        'bottom-right',
        'bottom-left',
        'top-center',
        'bottom-center',
        'center',
      ],
    },
    brand: { control: 'inline-radio', options: ['mybky', 'sampark'] },
    // BapsToast's remaining inputs are real, but the demo host above does not
    // forward them. Left on, they would render controls that look live and
    // change nothing — worse than not offering them.
    key: { control: false, table: { disable: true } },
    preventDuplicates: { control: false, table: { disable: true } },
    autoZIndex: { control: false, table: { disable: true } },
    baseZIndex: { control: false, table: { disable: true } },
    styleClass: { control: false, table: { disable: true } },
  },
  args: {
    position: 'top-right',
    life: 4000,
    preventOpenDuplicates: false,
    brand: 'mybky',
  },
};

export default meta;
type Story = StoryObj<BapsToast>;

/** Click a button to push a message of that severity. */
export const Default: Story = {};

/** An organiser saves an event and gets a short confirmation. Click Save event. */
export const Example: Story = {
  decorators: [moduleMetadata({ imports: [ToastSaveDemo] })],
  render: () => ({ template: `<baps-toast-save-demo />` }),
};

/**
 * The toast is portalled: PrimeNG renders it at the document root, outside
 * `canvasElement`, so this asserts against `document.body` rather than the
 * canvas. A screenshot cannot tell whether the click reached the service — it
 * only shows a toast that may have been there all along.
 */
export const PushInteraction: Story = {
  name: 'Interaction — clicking Success pushes a toast',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const successBtn = canvas.getByRole('button', { name: /Success/i });

    successBtn.focus();
    expect(successBtn).toHaveFocus();

    await userEvent.click(successBtn);

    const rootCanvas = within(canvasElement.ownerDocument.body);
    const toastMessage = await rootCanvas.findByText('Template updated.');
    expect(toastMessage).toBeTruthy();
  },
};

/** Bottom-centre, for a screen where the top-right corner is already busy. */
export const BottomCenter: Story = {
  args: { position: 'bottom-center' },
};

/**
 * `preventOpenDuplicates` drops a message identical to one already on screen —
 * useful when a retry loop would otherwise stack the same failure five deep.
 * Click Error twice to compare against the default story.
 */
export const NoDuplicates: Story = {
  args: { preventOpenDuplicates: true },
};
