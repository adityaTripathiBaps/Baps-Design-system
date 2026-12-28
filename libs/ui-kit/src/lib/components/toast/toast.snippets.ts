/**
 * Framework snippets for the Toast docs page.
 *
 * ## Route B: no Custom tab
 *
 * A toast has no markup until something pushes one. The container lives at a
 * document corner and its children appear and leave on a timer, so there is
 * no static DOM to write — only the call that creates one.
 *
 * The skin ships: `toast.css` styles the container and the severities.
 *
 * ## A toast is for something that already happened
 *
 * It cannot be relied on to be read: it leaves on its own, it may appear
 * while the reader is looking elsewhere, and on a small screen it covers
 * content. So it reports an outcome, never asks a question and never carries
 * the only copy of something.
 *
 * The container is a live region. That is what makes a toast announced at
 * all, and it is also why pushing two identical messages says the same thing
 * twice — the NoDuplicates example is about the reader, not the pixels.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('toast', false, '@org/ui-kit-react/styles');

const EXAMPLE_REACT = `${SETUP}

import { BapsButton, BapsToastProvider, useToast } from '@org/ui-kit-react';

function SaveEventButton() {
  const toast = useToast();

  return (
    <BapsButton
      label="Save event"
      onClick={() =>
        toast.show({
          severity: 'success',
          summary: 'Event saved',
          detail: 'Yuva Sabha on 3 May 2026 is now visible to members.',
        })
      }
    />
  );
}

export function Example() {
  return (
    <BapsToastProvider>
      <SaveEventButton />
    </BapsToastProvider>
  );
}`;

export const toastSnippets: Record<string, SnippetSet> = {
  // The page's opening example: a Save button and its confirmation.
  Example: {
    primeng: `<baps-button label="Save event" (click)="save()" />
<baps-toast />

<!-- On the component, with MessageService provided at the root:
     save() {
       this.messageService.add({
         severity: 'success',
         summary: 'Event saved',
         detail: 'Yuva Sabha on 3 May 2026 is now visible to members.',
       });
     } -->`,
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example(', 'export default function Example(')}`,
  },

  // One container, pushed from anywhere.
  Default: {
    primeng: `<baps-toast />

<!-- On the component:
     this.messageService.add({
       severity: 'success',
       summary: 'Saved',
       detail: 'Project updated.',
     }); -->`,
    react: `${SETUP}

import { BapsButton, BapsToastProvider, useToast } from '@org/ui-kit-react';

export function App({ children }) {
  // The provider IS the container — it portals one to document.body itself,
  // so there is nothing to render beside it. Mount it twice and every
  // message is announced twice.
  return <BapsToastProvider>{children}</BapsToastProvider>;
}

export function SaveButton() {
  const toast = useToast();

  return (
    <BapsButton
      onClick={() => toast.show({ severity: 'success', summary: 'Saved', detail: 'Project updated.' })}
    >
      Save
    </BapsButton>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsToastProvider } from '@org/ui-kit-react';

/* 'use client' for the provider: the queue is state and the timers are
   browser timers. Mount it in the root layout so one container serves every
   route. */
export default function ToastRoot({ children }) {
  return <BapsToastProvider>{children}</BapsToastProvider>;
}`,
  },

  // Bottom centre. Placement is the container's, not the message's — a
  // message that could land anywhere is a message nobody learns to look for.
  BottomCenter: {
    primeng: `<baps-toast position="bottom-center" />`,
    react: `${SETUP}

import { BapsToastProvider } from '@org/ui-kit-react';

export function App({ children }) {
  // Placement is a prop on the provider, because the provider owns the
  // container the messages land in.
  return (
    <BapsToastProvider position="bottom-center">{children}</BapsToastProvider>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsToastProvider } from '@org/ui-kit-react';

export default function ToastRoot({ children }) {
  return (
    <BapsToastProvider position="bottom-center">{children}</BapsToastProvider>
  );
}`,
  },

  // Collapsing duplicates. Worth doing because the container is a live
  // region: two identical toasts are read out twice, which is noise rather
  // than emphasis.
  NoDuplicates: {
    primeng: `<baps-toast [preventDuplicates]="true" />`,
    react: `${SETUP}

import { BapsButton, BapsToastProvider, useToast } from '@org/ui-kit-react';

/* preventDuplicates on the provider, not a guard at every call site. The
   container is a live region, so a duplicate is the same sentence read out
   twice — which is what a retry loop produces. It collapses against what is
   ON SCREEN, so the failure can be announced again once the first has gone. */
export function App({ children }) {
  return <BapsToastProvider preventDuplicates>{children}</BapsToastProvider>;
}

export function SyncButton({ onSync }) {
  const toast = useToast();

  const notify = () =>
    toast.show({
      severity: 'error',
      summary: 'Sync failed',
      detail: 'Retrying in the background.',
      life: 4000,
    });

  return <BapsButton onClick={() => onSync().catch(notify)}>Sync</BapsButton>;
}`,
    next: `'use client';

${SETUP}

import { BapsToastProvider } from '@org/ui-kit-react';

/* Same prop, same reason. Messages are matched on severity, summary and
   detail — what the reader actually hears — so a message that differs in any
   of the three is still announced. */
export default function ToastRoot({ children }) {
  return <BapsToastProvider preventDuplicates>{children}</BapsToastProvider>;
}`,
  },
};

/* ── Untitled UI notifications: baps-notification ─────────────────────────
 *
 * The card a toast shows. Which Untitled example it is follows from the
 * inputs that are set:
 *   color="default|brand|gray|error|warning|success" -> baps-notification--<color>
 *   (no avatar or image)                            -> baps-notification--icon
 *   avatarImage / avatarLabel                       -> baps-notification--avatar
 *   imageSrc                                        -> baps-notification--image (496px)
 *   progress                                        -> a baps-progressbar under the text
 * It is presentational: it does not time out. The parent removes it on
 * (dismissed). No Custom tab: it composes baps-featured-icon, baps-avatar and
 * baps-progressbar, whose markup Angular builds. */
const NOTIFICATION_SETUP = `${setupFor('toast', false, '@org/ui-kit-react/styles')}

import { BapsNotification } from '@org/ui-kit-react';`;

const notificationSet = (name: string, ngAttrs: string, jsxProps: string): SnippetSet => {
  const body = `  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <BapsNotification
${jsxProps}
      onDismiss={() => setOpen(false)}
      onConfirm={() => console.log('confirmed')}
    />
  );`;
  return {
    primeng: `<!-- (dismissed) fires for the close X and the dismiss action; the parent removes the card. -->
@if (open) {
  <baps-notification
${ngAttrs}
    (dismissed)="open = false"
    (confirmed)="onConfirm()"
  />
}`,
    react: `'use client';

import { useState } from 'react';
${NOTIFICATION_SETUP}

export function ${name}() {
${body}
}`,
    next: `'use client';

import { useState } from 'react';
${NOTIFICATION_SETUP}

export default function ${name}() {
${body}
}`,
  };
};

const iconSet = (name: string, color: string, title: string, description: string, confirm: string) =>
  notificationSet(
    name,
    `    color="${color}"
    title="${title}"
    description="${description}"
    confirmLabel="${confirm}"`,
    `      color="${color}"
      title="${title}"
      description="${description}"
      confirmLabel="${confirm}"`,
  );

export const notificationSnippets: Record<string, SnippetSet> = {
  IconNotificationDefault: iconSet('IconNotificationDefault', 'default', 'Sabha starts in 15 minutes', 'Sunday sabha begins at 4:00 PM in the main hall. Seating opens at 3:45 PM.', 'View details'),
  IconNotificationBrand: iconSet('IconNotificationBrand', 'brand', 'New event published', 'Diwali annakut, 8 November, is now open for volunteer sign-up.', 'Sign up'),
  IconNotificationGray: iconSet('IconNotificationGray', 'gray', 'Roster updated', 'The parking seva roster for this weekend changed. Check your shift.', 'View roster'),
  IconNotificationError: iconSet('IconNotificationError', 'error', 'Could not save attendance', 'The server did not respond. Your marks are kept on this device; try again.', 'Try again'),
  IconNotificationWarning: iconSet('IconNotificationWarning', 'warning', 'Storage almost full', 'The centre photo library is 90% full. Archive old albums to free space.', 'Manage storage'),
  IconNotificationSuccess: iconSet('IconNotificationSuccess', 'success', 'Registration confirmed', 'Nilesh is on the parking team for Diwali, 8 November at 4:00 PM.', 'View details'),
  ProgressNotification: notificationSet(
    'ProgressNotification',
    `    color="brand"
    icon="cloud-upload"
    title="Uploading shibir photos"
    description="12 of 30 photos from the Yuva shibir are uploaded to the centre album."
    [progress]="40"
    progressLabel="40% uploaded..."
    dismissLabel="Cancel"
    confirmLabel="Upload more"`,
    `      color="brand"
      icon="cloud-upload"
      title="Uploading shibir photos"
      description="12 of 30 photos from the Yuva shibir are uploaded to the centre album."
      progress={40}
      progressLabel="40% uploaded..."
      dismissLabel="Cancel"
      confirmLabel="Upload more"`,
  ),
  ImageNotification: notificationSet(
    'ImageNotification',
    `    imageSrc="/images/janmashtami.jpg"
    imageAlt=""
    title="Festival album is live"
    timestamp="2 mins ago"
    description="Photos from the Janmashtami celebration are ready to view and share."
    confirmLabel="View album"`,
    `      imageSrc="/images/janmashtami.jpg"
      imageAlt=""
      title="Festival album is live"
      timestamp="2 mins ago"
      description="Photos from the Janmashtami celebration are ready to view and share."
      confirmLabel="View album"`,
  ),
  AvatarNotification: notificationSet(
    'AvatarNotification',
    `    avatarImage="/images/amita.jpg"
    title="Amita Patel"
    timestamp="2 mins ago"
    description="Shared the bal mandal lesson plan for 18 May with you."
    confirmLabel="Open plan"`,
    `      avatarImage="/images/amita.jpg"
      avatarAlt="Amita Patel"
      title="Amita Patel"
      timestamp="2 mins ago"
      description="Shared the bal mandal lesson plan for 18 May with you."
      confirmLabel="Open plan"`,
  ),
};
