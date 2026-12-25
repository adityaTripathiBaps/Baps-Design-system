import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Component, Input, inject } from '@angular/core';
import { SharedModule } from 'primeng/api';
import { BapsConfirmPopup } from './confirm-popup.component';
import { BapsConfirmationService } from '../confirm-dialog/confirmation.service';
import { BapsButton } from '../button/button.component';

/** A host that injects BapsConfirmationService, because a story template cannot. */
@Component({
  selector: 'baps-confirm-popup-demo',
  imports: [BapsConfirmPopup, BapsButton, SharedModule],
  template: `
    <baps-confirmpopup [defaultFocus]="defaultFocus" />
    <baps-confirmpopup key="custom">
      <ng-template pTemplate="content" let-c>
        <div style="display:flex;flex-direction:column;align-items:center;gap:var(--space-3);padding:var(--space-4) var(--space-4) 0">
          <i class="pi pi-users" style="font-size:2rem;color:var(--p-primary-color)"></i>
          <p style="margin:0;max-width:16rem;text-align:center">{{ c.message }}</p>
        </div>
      </ng-template>
    </baps-confirmpopup>
    <div style="display:flex;gap:var(--space-3);align-items:center;padding:var(--space-12) 0">
      <baps-button label="Save" (click)="save($event)" />
      <baps-button label="Delete" severity="danger" [outlined]="true" (click)="remove($event)" />
      <baps-button label="Assign" severity="secondary" [outlined]="true" (click)="assign($event)" />
      <code>result: {{ result }}</code>
    </div>
  `,
})
class ConfirmPopupDemo {
  /** Forwarded from the Basic story's Controls to the first popup. */
  @Input() defaultFocus: 'accept' | 'reject' | 'none' = 'accept';
  private readonly svc = inject(BapsConfirmationService);
  result = 'none';

  save(event: Event): void {
    this.svc.confirm({
      target: event.currentTarget,
      message: 'Save the changes to this family?',
      icon: 'pi pi-exclamation-triangle',
      accept: () => (this.result = 'saved'),
      reject: () => (this.result = 'kept editing'),
    });
  }

  remove(event: Event): void {
    this.svc.confirm({
      target: event.currentTarget,
      message: 'Delete this visit note?',
      icon: 'pi pi-info-circle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptSeverity: 'danger',
      accept: () => (this.result = 'deleted'),
      reject: () => (this.result = 'cancelled'),
    });
  }

  assign(event: Event): void {
    this.svc.confirm({
      key: 'custom',
      target: event.currentTarget,
      message: 'Assign these 12 families to Mira Shah?',
      acceptLabel: 'Assign',
      rejectLabel: 'Not now',
      accept: () => (this.result = 'assigned'),
      reject: () => (this.result = 'not assigned'),
    });
  }
}

/** The Example story's host: one rota row whose Remove asks first. */
@Component({
  selector: 'baps-confirm-popup-example',
  imports: [BapsConfirmPopup, BapsButton],
  template: `
    <baps-confirmpopup />
    <div style="display:flex;gap:var(--space-3);align-items:center;justify-content:space-between;max-width:28rem;padding:var(--space-12) 0">
      @if (removed) {
        <span>Ravi Joshi was removed from the rota.</span>
      } @else {
        <span>Ravi Joshi · Parking · Saturday</span>
        <baps-button label="Remove" severity="danger" [outlined]="true" (click)="remove($event)" />
      }
    </div>
  `,
})
class ConfirmPopupExample {
  private readonly svc = inject(BapsConfirmationService);
  removed = false;

  remove(event: Event): void {
    this.svc.confirm({
      target: event.currentTarget,
      message: "Remove Ravi Joshi from Saturday's parking rota?",
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Remove',
      rejectLabel: 'Keep',
      acceptSeverity: 'danger',
      accept: () => (this.removed = true),
    });
  }
}

const meta: Meta<BapsConfirmPopup> = {
  title: 'Components/Molecules/ConfirmPopup',
  id: 'components-confirmpopup',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsConfirmPopup,
  argTypes: {
    defaultFocus: { control: 'inline-radio', options: ['accept', 'reject', 'none'] },
    // The toolbar's Design-system toggle drives brand through the page scope.
    brand: { control: false },
  },
  decorators: [moduleMetadata({ imports: [ConfirmPopupDemo, ConfirmPopupExample] })],
};
export default meta;
type Story = StoryObj;

/** PrimeNG "Basic": the popup opens at the button that asked; Delete uses a danger accept. */
export const Basic: Story = {
  args: { defaultFocus: 'accept' },
  render: (args) => ({ props: args, template: `<baps-confirm-popup-demo [defaultFocus]="defaultFocus" />` }),
  // Only defaultFocus is live here: the popup itself is configured per call, in confirm({ … }).
  parameters: { controls: { include: ['defaultFocus'] } },
};

/**
 * Taking a volunteer off a seva rota: a small, reversible-looking click that
 * is not, so the popup asks right at the button and names who goes.
 */
export const Example: Story = {
  render: () => ({ template: `<baps-confirm-popup-example />` }),
};

/** PrimeNG "Template": a second popup with its own `key` and a content template (the Assign button). */
export const Template: Story = {
  render: () => ({ template: `<baps-confirm-popup-demo />` }),
};
