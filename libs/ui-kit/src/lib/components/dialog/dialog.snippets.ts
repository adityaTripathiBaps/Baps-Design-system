/**
 * Framework snippets for the Dialog docs page.
 *
 * ## Route B: no Custom tab
 *
 * The dialog is appended to the document at open time — PrimeNG's overlay in
 * Angular, a portal in `@org/ui-kit-react` — and is not in the DOM at all
 * while closed. Static markup cannot reproduce that, so none is written.
 *
 * The skin ships: `dialog.css` styles `.p-dialog`, its header, content,
 * footer and mask.
 *
 * ## What a dialog owes a keyboard user
 *
 * Three things, all from the component rather than the caller: focus moves in
 * on open and returns to the trigger on close, Escape dismisses it, and focus
 * cannot leave while it is open. A hand-rolled dialog usually gets the first
 * and misses the third, stranding a keyboard user behind a modal they can tab
 * out of but not see.
 *
 * It also needs a name. `header` supplies one; without it the dialog is
 * announced as nothing, which is the `aria-dialog-name` finding the a11y
 * audit still reports elsewhere in this library.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('dialog', false, '@org/ui-kit-react/styles');

const EXAMPLE_BODY = `export function InviteVolunteers() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton onClick={() => setOpen(true)}>Invite volunteers</BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Invite volunteers"
        align="start"
        footer={
          <>
            <BapsButton severity="secondary" outlined size="small" onClick={() => setOpen(false)}>
              Cancel
            </BapsButton>
            <BapsButton size="small" onClick={() => setOpen(false)}>
              Send invites
            </BapsButton>
          </>
        }
      >
        <p>Parking seva, Diwali · 8 November, 4:00 PM</p>
        <BapsCheckbox id="invite-youth" label="Yuvak mandal (24 people)" defaultChecked />
        <BapsCheckbox id="invite-parking" label="Parking team (12 people)" />
      </BapsDialog>
    </>
  );
}`;

const EXAMPLE_IMPORTS = `import { useState } from 'react';
import { BapsButton, BapsCheckbox, BapsDialog } from '@org/ui-kit-react';`;

export const dialogSnippets: Record<string, SnippetSet> = {
  // The page's opening example: a short form in the dialog body.
  Example: {
    primeng: `<baps-button label="Invite volunteers" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Invite volunteers" align="start">
  <p>Parking seva, Diwali · 8 November, 4:00 PM</p>
  <baps-checkbox [binary]="true" [(ngModel)]="youth" label="Yuvak mandal (24 people)" />
  <baps-checkbox [binary]="true" [(ngModel)]="parking" label="Parking team (12 people)" />
  <div dialog-footer>
    <baps-button severity="secondary" [outlined]="true" size="small" label="Cancel" (click)="visible = false" />
    <baps-button size="small" label="Send invites" (click)="visible = false" />
  </div>
</baps-dialog>`,
    react: `${SETUP}

${EXAMPLE_IMPORTS}

${EXAMPLE_BODY}`,
    next: `'use client';

${SETUP}

${EXAMPLE_IMPORTS}

${EXAMPLE_BODY.replace('export function', 'export default function')}`,
  },

  // A form inside. The submit button sits in the footer and the form is in
  // the body, so it carries form="..." — otherwise Enter in a field does
  // nothing and the button submits nothing.
  FormModal: {
    primeng: `<baps-dialog [(visible)]="visible" header="Rename project">
  <input pInputText [(ngModel)]="name" />
  <ng-template pTemplate="footer">
    <baps-button label="Cancel" severity="secondary" (click)="visible = false" />
    <baps-button label="Save" (click)="save()" />
  </ng-template>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog, BapsInputText } from '@org/ui-kit-react';

export function RenameDialog({ open, onOpenChange, onSave }) {
  const [name, setName] = useState('');

  return (
    <BapsDialog
      visible={open}
      onVisibleChange={onOpenChange}
      header="Rename project"
      footer={
        <>
          <BapsButton severity="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </BapsButton>
          {/* type="submit" plus form="rename-form": the button is outside the
              form element, and this is what still connects them. */}
          <BapsButton type="submit" form="rename-form">
            Save
          </BapsButton>
        </>
      }
    >
      <form
        id="rename-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(name);
        }}
      >
        <BapsInputText
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Project name"
        />
      </form>
    </BapsDialog>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog, BapsInputText } from '@org/ui-kit-react';

export default function RenameDialog({ open, onOpenChange, onSave }) {
  const [name, setName] = useState('');

  return (
    <BapsDialog
      visible={open}
      onVisibleChange={onOpenChange}
      header="Rename project"
      footer={
        <>
          <BapsButton severity="secondary" onClick={() => onOpenChange(false)}>Cancel</BapsButton>
          <BapsButton type="submit" form="rename-form">Save</BapsButton>
        </>
      }
    >
      <form id="rename-form" onSubmit={(e) => { e.preventDefault(); onSave(name); }}>
        <BapsInputText value={name} onChange={(e) => setName(e.target.value)} aria-label="Project name" />
      </form>
    </BapsDialog>
  );
}`,
  },

  // Footer actions pushed to the end, with Cancel first in source order.
  ActionsEnd: {
    primeng: `<baps-dialog [(visible)]="visible" header="Delete project">
  <ng-template pTemplate="footer">
    <baps-button label="Cancel" severity="secondary" (click)="visible = false" />
    <baps-button label="Delete" severity="danger" (click)="remove()" />
  </ng-template>
</baps-dialog>`,
    react: `${SETUP}

import { BapsButton, BapsDialog } from '@org/ui-kit-react';

export function DeleteDialog({ open, onOpenChange, onDelete }) {
  return (
    <BapsDialog
      visible={open}
      onVisibleChange={onOpenChange}
      header="Delete project"
      footer={
        <>
          {/* Cancel first in SOURCE order. Where they sit visually is the
              footer's job; tab reaching the safe action before the
              destructive one is not a style choice. */}
          <BapsButton severity="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </BapsButton>
          <BapsButton severity="danger" onClick={onDelete}>
            Delete
          </BapsButton>
        </>
      }
    >
      <p>This cannot be undone.</p>
    </BapsDialog>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsButton, BapsDialog } from '@org/ui-kit-react';

export default function DeleteDialog({ open, onOpenChange, onDelete }) {
  return (
    <BapsDialog
      visible={open}
      onVisibleChange={onOpenChange}
      header="Delete project"
      footer={
        <>
          <BapsButton severity="secondary" onClick={() => onOpenChange(false)}>Cancel</BapsButton>
          <BapsButton severity="danger" onClick={onDelete}>Delete</BapsButton>
        </>
      }
    >
      <p>This cannot be undone.</p>
    </BapsDialog>
  );
}`,
  },

  // Trigger plus dialog, closed to begin with.
  Default: {
    primeng: `<baps-button label="Open" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Project details">
  <p>Created 4 March by J. Patel.</p>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

export function ProjectDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton onClick={() => setOpen(true)}>Open</BapsButton>
      {/* header is the accessible name. Without it the dialog is announced
          as nothing at all. */}
      <BapsDialog visible={open} onVisibleChange={setOpen} header="Project details">
        <p>Created 4 March by J. Patel.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* 'use client': the dialog portals and owns focus while open. */
export default function ProjectDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton onClick={() => setOpen(true)}>Open</BapsButton>
      <BapsDialog visible={open} onVisibleChange={setOpen} header="Project details">
        <p>Created 4 March by J. Patel.</p>
      </BapsDialog>
    </>
  );
}`,
  },

  // Open on mount, for a docs page or a route that IS the dialog.
  Open: {
    primeng: `<baps-dialog [visible]="true" header="Project details" />`,
    react: `${SETUP}

import { BapsDialog } from '@org/ui-kit-react';

export function AlwaysOpenDialog() {
  // Still controlled: visible is a prop even when it never changes, so the
  // component never disagrees with the caller about what is on screen.
  return (
    <BapsDialog visible header="Project details" onVisibleChange={() => {}}>
      <p>Created 4 March by J. Patel.</p>
    </BapsDialog>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsDialog } from '@org/ui-kit-react';

export default function AlwaysOpenDialog() {
  return (
    <BapsDialog visible header="Project details" onVisibleChange={() => {}}>
      <p>Created 4 March by J. Patel.</p>
    </BapsDialog>
  );
}`,
  },

  // MyBKY. Identical markup — the brand is the one prop that changes, and it
  // is the default, so passing it is documentation rather than configuration.
  MyBky: {
    primeng: `<baps-dialog [(visible)]="visible" brand="mybky" header="Project details" />`,
    react: `${SETUP}

import { BapsDialog } from '@org/ui-kit-react';

export function MyBkyDialog({ open, onOpenChange }) {
  return (
    <BapsDialog visible={open} onVisibleChange={onOpenChange} header="Project details">
      <p>Created 4 March by J. Patel.</p>
    </BapsDialog>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsDialog } from '@org/ui-kit-react';

export default function MyBkyDialog({ open, onOpenChange }) {
  return (
    <BapsDialog visible={open} onVisibleChange={onOpenChange} header="Project details">
      <p>Created 4 March by J. Patel.</p>
    </BapsDialog>
  );
}`,
  },
  ActionsCenterAuto: {
    primeng: `<baps-dialog brand="sampark" actionsAlign="center-auto" header="You have unsaved changes">…</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* center-auto keeps the pair centred at their own widths, 16px apart,
   instead of the default two equal full-width halves. */
export function UnsavedChanges() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Leave page
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        brand="sampark"
        actionsAlign="center-auto"
        header="You have unsaved changes"
        footer={
          <>
            <BapsButton brand="sampark" severity="secondary" outlined onClick={() => setOpen(false)}>
              Stay
            </BapsButton>
            <BapsButton brand="sampark" onClick={() => setOpen(false)}>
              Leave
            </BapsButton>
          </>
        }
      >
        <p>Leave without saving?</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* center-auto keeps the pair centred at their own widths, 16px apart,
   instead of the default two equal full-width halves. */
export default function UnsavedChanges() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Leave page
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        brand="sampark"
        actionsAlign="center-auto"
        header="You have unsaved changes"
        footer={
          <>
            <BapsButton brand="sampark" severity="secondary" outlined onClick={() => setOpen(false)}>
              Stay
            </BapsButton>
            <BapsButton brand="sampark" onClick={() => setOpen(false)}>
              Leave
            </BapsButton>
          </>
        }
      >
        <p>Leave without saving?</p>
      </BapsDialog>
    </>
  );
}`,
  },
  Draggable: {
    primeng: `<!-- visible = false; is a field on your component -->
<baps-button severity="secondary" [outlined]="true" label="Open draggable note" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Quick note" [draggable]="true" [modal]="false" [closable]="true" width="24rem">
  <p>Notes you jot here stay with this record.</p>
  <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* Drag it by the header. modal={false} because a panel you move around is
   one you want to see the page behind; it stays inside the viewport. */
export function DraggableNote() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open draggable note
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Quick note"
        draggable
        modal={false}
        closable
        width="24rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* Drag it by the header. modal={false} because a panel you move around is
   one you want to see the page behind; it stays inside the viewport. */
export default function DraggableNote() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open draggable note
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Quick note"
        draggable
        modal={false}
        closable
        width="24rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
  },
  MaximizableResponsive: {
    primeng: `<!-- visible = false; is a field on your component -->
<baps-button severity="secondary" [outlined]="true" label="Open maximizable" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Report" [maximizable]="true" [closable]="true" width="50rem" [breakpoints]="{ '1199px': '75vw', '575px': '90vw' }">
  <p>Notes you jot here stay with this record.</p>
  <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* breakpoints are max-width media queries: 75vw below 1200px, 90vw below
   576px. The header button maximizes to the whole viewport and back. */
export function ReportDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open maximizable
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Report"
        maximizable
        closable
        width="50rem"
        breakpoints={{ '1199px': '75vw', '575px': '90vw' }}
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* breakpoints are max-width media queries: 75vw below 1200px, 90vw below
   576px. The header button maximizes to the whole viewport and back. */
export default function ReportDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open maximizable
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Report"
        maximizable
        closable
        width="50rem"
        breakpoints={{ '1199px': '75vw', '575px': '90vw' }}
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
  },
  Position: {
    primeng: `<!-- visible = false; is a field on your component.
     position: left | right | top | bottom | topleft | topright | bottomleft | bottomright | center (default) -->
<baps-button severity="secondary" [outlined]="true" label="Open top right" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Edit profile" position="topright" [closable]="true" width="25rem">
  <p>Notes you jot here stay with this record.</p>
  <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* position: left | right | top | bottom | topleft | topright | bottomleft |
   bottomright | center (default). The docked edges keep a 0.75rem gutter. */
export function TopRightDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open top right
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Edit profile"
        position="topright"
        closable
        width="25rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* position: left | right | top | bottom | topleft | topright | bottomleft |
   bottomright | center (default). The docked edges keep a 0.75rem gutter. */
export default function TopRightDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open top right
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Edit profile"
        position="topright"
        closable
        width="25rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
  },
  WithoutModal: {
    primeng: `<!-- visible = false; is a field on your component -->
<baps-button severity="secondary" [outlined]="true" label="Open without modal" (click)="visible = true" />
<baps-dialog [(visible)]="visible" header="Edit profile" [modal]="false" [blockScroll]="false" [closable]="true" width="25rem">
  <p>Notes you jot here stay with this record.</p>
  <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* No backdrop and the page stays usable, so the dialog is not aria-modal.
   Escape still closes it. */
export function ModelessDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open without modal
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Edit profile"
        modal={false}
        blockScroll={false}
        closable
        width="25rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* No backdrop and the page stays usable, so the dialog is not aria-modal.
   Escape still closes it. */
export default function ModelessDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open without modal
      </BapsButton>
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        header="Edit profile"
        modal={false}
        blockScroll={false}
        closable
        width="25rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>Notes you jot here stay with this record.</p>
      </BapsDialog>
    </>
  );
}`,
  },
  HeadlessAndFullScreen: {
    primeng: `<!-- visible = false; and fullScreen = false; are fields on your component -->
<baps-button severity="secondary" [outlined]="true" label="Open headless" (click)="visible = true" />
<baps-button severity="secondary" [outlined]="true" label="Open full screen" (click)="fullScreen = true" />
<baps-dialog [(visible)]="visible" [showHeader]="false" ariaLabel="Sign in" width="22rem">
  <p>A panel with its own heading and no title bar.</p>
  <div dialog-footer><baps-button size="small" label="Close" (click)="visible = false" /></div>
</baps-dialog>
<baps-dialog [(visible)]="fullScreen" header="Photo gallery" [closable]="true" width="100vw" [style]="{ height: '100vh', maxHeight: '100vh', borderRadius: '0' }">
  <p>Full-screen content.</p>
</baps-dialog>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* showHeader={false} drops the title bar, so aria-label names the dialog.
   Full screen is a 100vw panel with the height and radius overridden. */
export function HeadlessAndFullScreen() {
  const [open, setOpen] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open headless
      </BapsButton>
      <BapsButton severity="secondary" outlined onClick={() => setFullScreen(true)}>
        Open full screen
      </BapsButton>

      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        showHeader={false}
        aria-label="Sign in"
        width="22rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>A panel with its own heading and no title bar.</p>
      </BapsDialog>

      <BapsDialog
        visible={fullScreen}
        onVisibleChange={setFullScreen}
        header="Photo gallery"
        closable
        width="100vw"
        style={{ boxSizing: 'border-box', height: '100vh', maxHeight: '100vh', maxWidth: '100vw', borderRadius: 0 }}
      >
        <p>Full-screen content.</p>
      </BapsDialog>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDialog } from '@org/ui-kit-react';

/* showHeader={false} drops the title bar, so aria-label names the dialog.
   Full screen is a 100vw panel with the height and radius overridden. */
export default function HeadlessAndFullScreen() {
  const [open, setOpen] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        Open headless
      </BapsButton>
      <BapsButton severity="secondary" outlined onClick={() => setFullScreen(true)}>
        Open full screen
      </BapsButton>

      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        showHeader={false}
        aria-label="Sign in"
        width="22rem"
        footer={
          <BapsButton size="small" onClick={() => setOpen(false)}>
            Close
          </BapsButton>
        }
      >
        <p>A panel with its own heading and no title bar.</p>
      </BapsDialog>

      <BapsDialog
        visible={fullScreen}
        onVisibleChange={setFullScreen}
        header="Photo gallery"
        closable
        width="100vw"
        style={{ boxSizing: 'border-box', height: '100vh', maxHeight: '100vh', maxWidth: '100vw', borderRadius: 0 }}
      >
        <p>Full-screen content.</p>
      </BapsDialog>
    </>
  );
}`,
  },
};
