/**
 * Framework snippets for the ConfirmPopup docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-confirm-popup yet.
 *
 * Route B: no Custom tab. The popup is opened by BapsConfirmationService and
 * positioned at its target at runtime; static markup has nothing to open it.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const confirmPopupSnippets: Record<string, SnippetSet> = {
  Basic: {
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
  },
  Template: {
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
  },
};
