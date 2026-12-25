/*
 * Route B: no Custom tab.
 *
 * ConfirmDialog is service-driven: opening is imperative, so the Angular and
 * React snippets demonstrate the provider and service call rather than only
 * the template/JSX.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('confirm-dialog', true, '@org/ui-kit-react/styles')}

import { BapsConfirmProvider, BapsConfirmDialog, useConfirm } from '@org/ui-kit-react';`;

const EXAMPLE_REACT_BODY = `function DeleteEventButton({ onDelete }) {
  const confirm = useConfirm();

  const handleDelete = async () => {
    const accepted = await confirm.confirm({
      header: 'Delete this event?',
      message: 'Yuva shibir on 3 May and its 96 registrations will be removed. This cannot be undone.',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete event',
      rejectLabel: 'Keep event',
      acceptSeverity: 'danger',
    });
    if (accepted) onDelete();
  };

  return <button onClick={handleDelete}>Delete event</button>;
}`;

export const confirmDialogSnippets: Record<string, SnippetSet> = {
  // The page's opening example: deleting an event.
  Example: {
    primeng: `<!-- Once, at your app root: -->
<baps-confirm-dialog />

<!-- In the events list: -->
@Component({
  template: \`<baps-button label="Delete event" icon="trash" severity="danger" (click)="confirmDelete()" />\`,
})
export class EventActions {
  private readonly confirm = inject(BapsConfirmationService);

  confirmDelete(): void {
    this.confirm.confirm({
      header: 'Delete this event?',
      message: 'Yuva shibir on 3 May and its 96 registrations will be removed. This cannot be undone.',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete event',
      rejectLabel: 'Keep event',
      acceptSeverity: 'danger',
      rejectSeverity: 'secondary',
      accept: () => this.deleteEvent(),
    });
  }
}`,
    react: `${SETUP}

export function App({ onDelete }) {
  return (
    <BapsConfirmProvider>
      <DeleteEventButton onDelete={onDelete} />
    </BapsConfirmProvider>
  );
}

${EXAMPLE_REACT_BODY}`,
    next: `'use client';

${SETUP}

export default function App({ onDelete }) {
  return (
    <BapsConfirmProvider>
      <DeleteEventButton onDelete={onDelete} />
    </BapsConfirmProvider>
  );
}

${EXAMPLE_REACT_BODY}`,
  },

  Default: {
    primeng: `<!-- Once, at your app root: -->
<baps-confirm-dialog />

<!-- In a component: -->
@Component({
  template: \`<baps-button label="Confirm" (click)="open()" />\`,
})
export class MyComponent {
  private readonly confirm = inject(BapsConfirmationService);

  open(): void {
    this.confirm.confirm({
      header: 'Confirm action',
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-question-circle',
      accept: () => console.log('Accepted'),
      reject: () => console.log('Rejected'),
    });
  }
}`,
    react: `${SETUP}

export function App() {
  return (
    <BapsConfirmProvider>
      <ConfirmExample />
    </BapsConfirmProvider>
  );
}

function ConfirmExample() {
  const confirm = useConfirm();

  const handleClick = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm action',
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-question-circle',
    });
    console.log(accepted ? 'Accepted' : 'Rejected');
  };

  return <button onClick={handleClick}>Confirm</button>;
}`,
    next: `'use client';

${SETUP}

export default function App() {
  return (
    <BapsConfirmProvider>
      <ConfirmExample />
    </BapsConfirmProvider>
  );
}

function ConfirmExample() {
  const confirm = useConfirm();

  const handleClick = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm action',
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-question-circle',
    });
    console.log(accepted ? 'Accepted' : 'Rejected');
  };

  return <button onClick={handleClick}>Confirm</button>;
}`,
  },

  DeleteConfirmation: {
    primeng: `this.confirm.confirm({
  header: 'Confirm deletion',
  message: 'This will permanently remove the member. This action cannot be undone.',
  icon: 'pi pi-exclamation-triangle',
  acceptLabel: 'Delete',
  rejectLabel: 'Cancel',
  acceptSeverity: 'danger',
  rejectSeverity: 'secondary',
  accept: () => this.deleteMember(),
});`,
    react: `${SETUP}

export function App({ onDelete }) {
  return (
    <BapsConfirmProvider>
      <DeleteButton onDelete={onDelete} />
    </BapsConfirmProvider>
  );
}

function DeleteButton({ onDelete }) {
  const confirm = useConfirm();

  const handleDelete = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm deletion',
      message: 'This will permanently remove the member. This action cannot be undone.',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptSeverity: 'danger',
    });
    if (accepted) onDelete();
  };

  return <button onClick={handleDelete}>Delete member</button>;
}`,
    next: `'use client';

${SETUP}

export default function App({ onDelete }) {
  return (
    <BapsConfirmProvider>
      <DeleteButton onDelete={onDelete} />
    </BapsConfirmProvider>
  );
}

function DeleteButton({ onDelete }) {
  const confirm = useConfirm();

  const handleDelete = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm deletion',
      message: 'This will permanently remove the member. This action cannot be undone.',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptSeverity: 'danger',
    });
    if (accepted) onDelete();
  };

  return <button onClick={handleDelete}>Delete member</button>;
}`,
  },

  KeyRouting: {
    primeng: `<!-- Two dialogs with different keys -->
<baps-confirm-dialog key="dialog-a" />
<baps-confirm-dialog key="dialog-b" />

<!-- Trigger them separately -->
<baps-button label="Open A" (click)="confirmSvc.confirm({ key: 'dialog-a', header: 'Dialog A', message: '...' })" />
<baps-button label="Open B" (click)="confirmSvc.confirm({ key: 'dialog-b', header: 'Dialog B', message: '...' })" />`,
    react: `${SETUP}

/* React has no key: useConfirm() opens the dialog of the NEAREST provider.
   Two differently configured dialogs are two providers, each around the part
   of the tree that uses it. */
export function App() {
  return (
    <BapsConfirmProvider>
      <OpenButton label="Open A" header="Dialog A" />
      <BapsConfirmProvider brand="sampark">
        <OpenButton label="Open B" header="Dialog B" />
      </BapsConfirmProvider>
    </BapsConfirmProvider>
  );
}

function OpenButton({ label, header }) {
  const confirm = useConfirm();

  return (
    <button onClick={() => confirm.confirm({ header, message: 'Are you sure you want to proceed?' })}>
      {label}
    </button>
  );
}`,
    next: `'use client';

${SETUP}

/* React has no key: useConfirm() opens the dialog of the NEAREST provider.
   Two differently configured dialogs are two providers, each around the part
   of the tree that uses it. */
export default function App() {
  return (
    <BapsConfirmProvider>
      <OpenButton label="Open A" header="Dialog A" />
      <BapsConfirmProvider brand="sampark">
        <OpenButton label="Open B" header="Dialog B" />
      </BapsConfirmProvider>
    </BapsConfirmProvider>
  );
}

function OpenButton({ label, header }) {
  const confirm = useConfirm();

  return (
    <button onClick={() => confirm.confirm({ header, message: 'Are you sure you want to proceed?' })}>
      {label}
    </button>
  );
}`,
  },

  Sampark: {
    primeng: `<baps-confirm-dialog brand="sampark" />`,
    react: `${SETUP}

export function SamparkApp() {
  return (
    <BapsConfirmProvider brand="sampark">
      <ConfirmExample />
    </BapsConfirmProvider>
  );
}

function ConfirmExample() {
  const confirm = useConfirm();

  const handleClick = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm action',
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-question-circle',
    });
    console.log(accepted ? 'Accepted' : 'Rejected');
  };

  return <button onClick={handleClick}>Confirm</button>;
}`,
    next: `'use client';

${SETUP}

export default function SamparkApp() {
  return (
    <BapsConfirmProvider brand="sampark">
      <ConfirmExample />
    </BapsConfirmProvider>
  );
}

function ConfirmExample() {
  const confirm = useConfirm();

  const handleClick = async () => {
    const accepted = await confirm.confirm({
      header: 'Confirm action',
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-question-circle',
    });
    console.log(accepted ? 'Accepted' : 'Rejected');
  };

  return <button onClick={handleClick}>Confirm</button>;
}`,
  },
  WithoutHeader: {
    primeng: `<baps-confirm-dialog brand="sampark" [showHeader]="false" />`,
    react: `${SETUP}

/* showHeader={false} on the provider drops the title bar of every dialog it
   opens. The header text still names the dialog for a screen reader. */
export function App() {
  return (
    <BapsConfirmProvider brand="sampark" showHeader={false}>
      <LeaveButton />
    </BapsConfirmProvider>
  );
}

function LeaveButton() {
  const confirm = useConfirm();

  return (
    <button
      onClick={() =>
        confirm.confirm({ header: 'You have unsaved changes', message: 'Leave without saving?' })
      }
    >
      Open without header
    </button>
  );
}`,
    next: `'use client';

${SETUP}

/* showHeader={false} on the provider drops the title bar of every dialog it
   opens. The header text still names the dialog for a screen reader. */
export default function App() {
  return (
    <BapsConfirmProvider brand="sampark" showHeader={false}>
      <LeaveButton />
    </BapsConfirmProvider>
  );
}

function LeaveButton() {
  const confirm = useConfirm();

  return (
    <button
      onClick={() =>
        confirm.confirm({ header: 'You have unsaved changes', message: 'Leave without saving?' })
      }
    >
      Open without header
    </button>
  );
}`,
  },
};
