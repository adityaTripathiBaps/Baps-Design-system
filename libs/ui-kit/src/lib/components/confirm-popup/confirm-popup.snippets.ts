/**
 * Framework snippets for the ConfirmPopup docs page, keyed by story export name.
 *
 * React / Next: BapsConfirmProvider + useConfirm from @org/ui-kit-react. A
 * confirm() with a `target` opens BapsConfirmPopup at that element, as
 * baps-confirm-popup does for BapsConfirmationService in Angular. The
 * Template example uses BapsConfirmPopup directly, with `content`.
 *
 * Custom: the open popup as static markup. Placing it under its target
 * (top / inset-inline-start, --p-confirmpopup-arrow-left), Escape, the
 * outside click and returning focus are yours to wire.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = setupFor('confirm-popup', true, '@org/ui-kit-react/styles');

const next = (react: string) => `'use client';\n\n${react.replace('export function Example()', 'export default function Example()')}`;

/* ── React ──────────────────────────────────────────────────────────── */

const basicReact = `${setup}

import { BapsButton, BapsConfirmProvider, useConfirm } from '@org/ui-kit-react';

function FamilyActions() {
  const { confirm } = useConfirm();
  return (
    <>
      <BapsButton
        label="Save"
        onClick={async (e) => {
          const ok = await confirm({
            target: e.currentTarget,
            message: 'Save the changes to this family?',
            icon: 'pi pi-exclamation-triangle',
          });
          if (ok) saveFamily();
        }}
      />
      <BapsButton
        label="Delete"
        severity="danger"
        outlined
        onClick={async (e) => {
          const ok = await confirm({
            target: e.currentTarget,
            message: 'Delete this visit note?',
            icon: 'pi pi-info-circle',
            acceptLabel: 'Delete',
            rejectLabel: 'Cancel',
            acceptSeverity: 'danger',
          });
          if (ok) deleteNote();
        }}
      />
    </>
  );
}

export function Example() {
  return (
    <BapsConfirmProvider>
      <FamilyActions />
    </BapsConfirmProvider>
  );
}

function saveFamily() {}
function deleteNote() {}`;

const templateReact = `${setup}

import { useState } from 'react';
import { BapsButton, BapsConfirmPopup } from '@org/ui-kit-react';

export function Example() {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  return (
    <>
      <BapsButton label="Assign" severity="secondary" outlined onClick={(e) => setTarget(e.currentTarget)} />
      <BapsConfirmPopup
        target={target}
        acceptLabel="Assign"
        rejectLabel="Not now"
        onAccept={assignFamilies}
        onHide={() => setTarget(null)}
        content={
          <>
            <i className="pi pi-users" aria-hidden="true" />
            <p>Assign these 12 families to Mira Shah?</p>
          </>
        }
      />
    </>
  );
}

function assignFamilies() {}`;

const exampleReact = `${setup}

import { useState } from 'react';
import { BapsButton, BapsConfirmProvider, useConfirm } from '@org/ui-kit-react';

function RotaRow() {
  const { confirm } = useConfirm();
  const [removed, setRemoved] = useState(false);
  if (removed) return <span>Ravi Joshi was removed from the rota.</span>;
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', justifyContent: 'space-between', maxWidth: '28rem' }}>
      <span>Ravi Joshi · Parking · Saturday</span>
      <BapsButton
        label="Remove"
        severity="danger"
        outlined
        onClick={async (e) => {
          const ok = await confirm({
            target: e.currentTarget,
            message: "Remove Ravi Joshi from Saturday's parking rota?",
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Remove',
            rejectLabel: 'Keep',
            acceptSeverity: 'danger',
          });
          if (ok) setRemoved(true);
        }}
      />
    </div>
  );
}

export function Example() {
  return (
    <BapsConfirmProvider>
      <RotaRow />
    </BapsConfirmProvider>
  );
}`;

/* ── Custom ─────────────────────────────────────────────────────────── */

const custom = (body: string, reject: string, accept: string) => `<!-- Portalled to <body>, placed under the button that asked. -->
<div role="alertdialog" class="p-confirmpopup p-component"
     style="top: 120px; inset-inline-start: 16px; --p-confirmpopup-arrow-left: 0px">
  <div class="p-confirmpopup-content">
${body}
  </div>
  <div class="p-confirmpopup-footer">
    <button type="button" class="baps-button baps-button--primary baps-button--s p-confirmpopup-reject-button">
      <span class="baps-button__label">${reject}</span>
    </button>
    <button type="button" class="baps-button baps-button--primary baps-button--s p-confirmpopup-accept-button">
      <span class="baps-button__label">${accept}</span>
    </button>
  </div>
</div>`;

/* ── Examples ───────────────────────────────────────────────────────── */

export const confirmPopupSnippets: Record<string, SnippetSet> = {
  // The page's opening example: removing a volunteer from a rota. No `custom`.
  Example: {
    react: exampleReact,
    next: next(exampleReact),
    primeng: `@Component({
  imports: [BapsConfirmPopup, BapsButton],
  template: \`
    <baps-confirm-popup />
    @if (removed) {
      <span>Ravi Joshi was removed from the rota.</span>
    } @else {
      <span>Ravi Joshi · Parking · Saturday</span>
      <baps-button label="Remove" severity="danger" [outlined]="true" (click)="remove($event)" />
    }
  \`,
})
export class RotaRow {
  private readonly confirm = inject(BapsConfirmationService);
  removed = false;

  remove(event: Event): void {
    this.confirm.confirm({
      target: event.currentTarget,
      message: "Remove Ravi Joshi from Saturday's parking rota?",
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Remove',
      rejectLabel: 'Keep',
      acceptSeverity: 'danger',
      accept: () => (this.removed = true),
    });
  }
}`,
    interactive: true,
  },
  Basic: {
    react: basicReact,
    next: next(basicReact),
    primeng: `@Component({
  imports: [BapsConfirmPopup, BapsButton],
  template: \`
    <baps-confirm-popup />
    <baps-button label="Save" (click)="save($event)" />
    <baps-button label="Delete" severity="danger" [outlined]="true" (click)="remove($event)" />
  \`,
})
export class FamilyActions {
  private readonly confirm = inject(BapsConfirmationService);

  save(event: Event): void {
    this.confirm.confirm({
      target: event.currentTarget,
      message: 'Save the changes to this family?',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.saveFamily(),
    });
  }

  remove(event: Event): void {
    this.confirm.confirm({
      target: event.currentTarget,
      message: 'Delete this visit note?',
      icon: 'pi pi-info-circle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptSeverity: 'danger',
      accept: () => this.deleteNote(),
    });
  }

  private saveFamily(): void {}
  private deleteNote(): void {}
}`,
    custom: custom(
      `    <i class="p-confirmpopup-icon pi pi-exclamation-triangle" aria-hidden="true"></i>
    <span class="p-confirmpopup-message">Save the changes to this family?</span>`,
      'No',
      'Yes',
    ),
    interactive: true,
  },
  Template: {
    react: templateReact,
    next: next(templateReact),
    primeng: `<baps-confirm-popup key="assign">
  <ng-template pTemplate="content" let-c>
    <i class="pi pi-users"></i>
    <p>{{ c.message }}</p>
  </ng-template>
</baps-confirm-popup>
<baps-button label="Assign" severity="secondary" [outlined]="true" (click)="assign($event)" />

<!-- In the component: -->
assign(event: Event): void {
  this.confirm.confirm({
    key: 'assign',
    target: event.currentTarget,
    message: 'Assign these 12 families to Mira Shah?',
    acceptLabel: 'Assign',
    rejectLabel: 'Not now',
    accept: () => this.assignFamilies(),
  });
}`,
    custom: custom(
      `    <i class="pi pi-users" aria-hidden="true"></i>
    <p>Assign these 12 families to Mira Shah?</p>`,
      'Not now',
      'Assign',
    ),
    interactive: true,
  },
};
