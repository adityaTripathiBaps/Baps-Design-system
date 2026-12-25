/**
 * Framework snippets for the Menu item docs page.
 *
 * ## Route A: a real Custom tab
 *
 * `baps-menu-item` wraps nothing. It renders its own `<div class="menu-item">`
 * and `menu-item.css` styles exactly that, so raw markup works unchanged —
 * no PrimeNG DOM, no runtime theme, no portal.
 *
 * ## Inputs become classes, with one exception
 *
 *   selected        .menu-item--selected
 *   severity=danger .menu-item--danger
 *   disabled        .menu-item--disabled
 *   subtitle        .menu-item--two-line, PLUS the subtitle span
 *   brand=sampark   .baps-sampark on the HOST element
 *
 * `subtitle` is the exception: it is the only input that changes both a class
 * and the markup, because a two-line row needs the extra height and the extra
 * element.
 *
 * `control` and `media` select which optional child renders — a check, a
 * radio, an icon or an avatar — rather than toggling a class.
 *
 * ## The bar is not decoration
 *
 * `.menu-item__bar` is always present and always first. It is the selected
 * indicator, drawn even when unselected so the row's text never shifts when
 * selection changes. Leave it out and every selected row jumps.
 *
 * Every control and the icon are `aria-hidden`: the row's accessible name is
 * its title, and a checkmark announced beside it would say the same thing
 * twice.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const REACT_SETUP = setupFor('menu-item', true, '@org/ui-kit-react/styles');

export const menuItemSnippets: Record<string, SnippetSet> = {
  // Every variant together. Worth reading for what is independent of what:
  // control, media and severity combine freely, and only the subtitle changes
  // the markup as well as a class.
  AllVariants: {
    primeng: `<baps-menu-item brand="sampark" title="Notifications" subtitle="3 unread" control="checkbox" [checked]="true" />
<baps-menu-item brand="sampark" title="Delete account" severity="danger" media="icon" icon="pi-trash" />
<baps-menu-item brand="sampark" title="Archived" [disabled]="true" />`,
    custom: `<!-- brand="sampark" is a class on the HOST, not on .menu-item. -->
<baps-menu-item class="baps-sampark">
  <div class="menu-item menu-item--two-line">
    <span class="menu-item__bar"></span>
    <span class="menu-item__control menu-item__control--check is-checked" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
    <span class="menu-item__text">
      <span class="menu-item__title">Notifications</span>
      <span class="menu-item__subtitle">3 unread</span>
    </span>
  </div>
</baps-menu-item>

<baps-menu-item class="baps-sampark">
  <div class="menu-item menu-item--danger">
    <span class="menu-item__bar"></span>
    <i class="menu-item__icon pi pi-trash" aria-hidden="true"></i>
    <span class="menu-item__text">
      <span class="menu-item__title">Delete account</span>
    </span>
  </div>
</baps-menu-item>

<baps-menu-item class="baps-sampark">
  <div class="menu-item menu-item--disabled">
    <span class="menu-item__bar"></span>
    <span class="menu-item__text">
      <span class="menu-item__title">Archived</span>
    </span>
  </div>
</baps-menu-item>`,
    react: `${REACT_SETUP}

import { BapsMenuItem } from '@org/ui-kit-react';

export function MenuItems({ onSelect }) {
  // brand puts the Sampark class on the host, the same as the Angular input.
  return (
    <>
      <BapsMenuItem
        brand="sampark"
        title="Notifications"
        subtitle="3 unread"
        control="checkbox"
        checked
        onActivated={() => onSelect('notify')}
      />
      <BapsMenuItem
        brand="sampark"
        title="Delete account"
        severity="danger"
        media="icon"
        icon="pi-trash"
        onActivated={() => onSelect('delete')}
      />
      {/* disabled drops the row from the tab order and ignores activation. */}
      <BapsMenuItem brand="sampark" title="Archived" disabled />
    </>
  );
}`,
    next: `'use client';

${REACT_SETUP}

/* 'use client' only for the activation handlers. */
import { BapsMenuItem } from '@org/ui-kit-react';

export default function MenuItems({ onSelect }) {
  // brand puts the Sampark class on the host, the same as the Angular input.
  return (
    <>
      <BapsMenuItem
        brand="sampark"
        title="Notifications"
        subtitle="3 unread"
        control="checkbox"
        checked
        onActivated={() => onSelect('notify')}
      />
      <BapsMenuItem
        brand="sampark"
        title="Delete account"
        severity="danger"
        media="icon"
        icon="pi-trash"
        onActivated={() => onSelect('delete')}
      />
      {/* disabled drops the row from the tab order and ignores activation. */}
      <BapsMenuItem brand="sampark" title="Archived" disabled />
    </>
  );
}`,
  },

  // The page's opening example: people rows with avatars, one selected.
  Example: {
    primeng: `<div role="menu" aria-label="Event lead" style="width:300px; display:flex; flex-direction:column;">
  <baps-menu-item title="Nilesh Patel" subtitle="Kitchen coordinator" media="avatar" avatarLabel="NP" [selected]="true" />
  <baps-menu-item title="Priya Shah" subtitle="Registration lead" media="avatar" avatarLabel="PS" />
  <baps-menu-item title="Ketan Desai" subtitle="Parking lead" media="avatar" avatarLabel="KD" />
</div>`,
    react: `${REACT_SETUP}

import { useState } from 'react';
import { BapsMenuItem } from '@org/ui-kit-react';

const LEADS = [
  { id: 'np', title: 'Nilesh Patel', subtitle: 'Kitchen coordinator', avatarLabel: 'NP' },
  { id: 'ps', title: 'Priya Shah', subtitle: 'Registration lead', avatarLabel: 'PS' },
  { id: 'kd', title: 'Ketan Desai', subtitle: 'Parking lead', avatarLabel: 'KD' },
];

export function EventLeadPicker() {
  const [lead, setLead] = useState('np');
  return (
    <div role="menu" aria-label="Event lead" style={{ width: 300, display: 'flex', flexDirection: 'column' }}>
      {LEADS.map(({ id, ...row }) => (
        <BapsMenuItem key={id} {...row} media="avatar" selected={lead === id} onActivated={() => setLead(id)} />
      ))}
    </div>
  );
}`,
    next: `'use client';

${REACT_SETUP}

import { useState } from 'react';
import { BapsMenuItem } from '@org/ui-kit-react';

const LEADS = [
  { id: 'np', title: 'Nilesh Patel', subtitle: 'Kitchen coordinator', avatarLabel: 'NP' },
  { id: 'ps', title: 'Priya Shah', subtitle: 'Registration lead', avatarLabel: 'PS' },
  { id: 'kd', title: 'Ketan Desai', subtitle: 'Parking lead', avatarLabel: 'KD' },
];

export default function EventLeadPicker() {
  const [lead, setLead] = useState('np');
  return (
    <div role="menu" aria-label="Event lead" style={{ width: 300, display: 'flex', flexDirection: 'column' }}>
      {LEADS.map(({ id, ...row }) => (
        <BapsMenuItem key={id} {...row} media="avatar" selected={lead === id} onActivated={() => setLead(id)} />
      ))}
    </div>
  );
}`,
  },

  // The controls story: one row, every knob reachable.
  MenuItemPlayground: {
    primeng: `<baps-menu-item title="Export as CSV" icon="pi-download" media="icon" />`,
    custom: `<baps-menu-item>
  <div class="menu-item">
    <!-- Always present, always first. This is the selected indicator; drawing
         it unselected too is what stops the text shifting when selection
         changes. -->
    <span class="menu-item__bar"></span>
    <i class="menu-item__icon pi pi-download" aria-hidden="true"></i>
    <span class="menu-item__text">
      <span class="menu-item__title">Export as CSV</span>
    </span>
  </div>
</baps-menu-item>`,
    react: `${REACT_SETUP}

import { BapsMenuItem } from '@org/ui-kit-react';

export function ExportItem({ onSelect }) {
  // The row is role="menuitem". Put it inside a role="menu" container, as
  // BapsMenu does; on its own a plain button is the better element.
  return (
    <BapsMenuItem title="Export as CSV" media="icon" icon="pi-download" onActivated={onSelect} />
  );
}`,
    next: `'use client';

${REACT_SETUP}

import { BapsMenuItem } from '@org/ui-kit-react';

export default function ExportItem({ onSelect }) {
  // The row is role="menuitem". Put it inside a role="menu" container, as
  // BapsMenu does; on its own a plain button is the better element.
  return (
    <BapsMenuItem title="Export as CSV" media="icon" icon="pi-download" onActivated={onSelect} />
  );
}`,
  },

  // The MyBKY set. Identical markup to Sampark; the only difference is the
  // absent host class, because MyBKY is the default and carries none.
  AllVariantsMyBKY: {
    primeng: `<baps-menu-item title="Notifications" subtitle="3 unread" control="checkbox" [checked]="true" />
<baps-menu-item title="Delete account" severity="danger" media="icon" icon="pi-trash" />`,
    custom: `<!-- No class on the host: MyBKY is the default, so Sampark is what gets
     added rather than MyBKY being selected. -->
<baps-menu-item>
  <div class="menu-item menu-item--two-line">
    <span class="menu-item__bar"></span>
    <span class="menu-item__control menu-item__control--check is-checked" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
    <span class="menu-item__text">
      <span class="menu-item__title">Notifications</span>
      <!-- A subtitle needs BOTH the span and --two-line: the class buys the
           height, the span carries the text. -->
      <span class="menu-item__subtitle">3 unread</span>
    </span>
  </div>
</baps-menu-item>`,
    react: `${REACT_SETUP}

import { BapsMenuItem } from '@org/ui-kit-react';

/* MyBKY is the default brand, so no brand prop. */
export function MyBkyMenuItem({ onSelect }) {
  return (
    <>
      <BapsMenuItem
        title="Notifications"
        subtitle="3 unread"
        control="checkbox"
        checked
        onActivated={onSelect}
      />
      <BapsMenuItem title="Delete account" severity="danger" media="icon" icon="pi-trash" />
    </>
  );
}`,
    next: `'use client';

${REACT_SETUP}

import { BapsMenuItem } from '@org/ui-kit-react';

/* MyBKY is the default brand, so no brand prop. */
export default function MyBkyMenuItem({ onSelect }) {
  return (
    <>
      <BapsMenuItem
        title="Notifications"
        subtitle="3 unread"
        control="checkbox"
        checked
        onActivated={onSelect}
      />
      <BapsMenuItem title="Delete account" severity="danger" media="icon" icon="pi-trash" />
    </>
  );
}`,
  },

  // Angular only: the slots are content projection on baps-menu-item.
  SamparkSlots: {
    primeng: `<baps-menu-item title="Copy" shortcut="⌘C" />
<baps-menu-item title="Notifications">
  <baps-indicator menu-item-leading severity="success" size="s" ariaLabel="On" />
  <baps-indicator menu-item-trailing severity="error" size="l" ariaLabel="8 unread">8</baps-indicator>
</baps-menu-item>`,
    react: `${REACT_SETUP}

import { BapsIndicator, BapsMenuItem } from '@org/ui-kit-react';

/* leading and trailing are Angular's menu-item-leading / menu-item-trailing
   slots; shortcut renders as a <kbd> at the row's end. */
export function SlotItems() {
  return (
    <>
      <BapsMenuItem brand="sampark" title="Copy" shortcut="⌘C" />
      <BapsMenuItem
        brand="sampark"
        title="Notifications"
        leading={<BapsIndicator severity="success" size="s" aria-label="On" />}
        trailing={
          <BapsIndicator severity="error" size="l" aria-label="8 unread">
            8
          </BapsIndicator>
        }
      />
    </>
  );
}`,
    next: `${REACT_SETUP}

import { BapsIndicator, BapsMenuItem } from '@org/ui-kit-react';

/* leading and trailing are Angular's menu-item-leading / menu-item-trailing
   slots; shortcut renders as a <kbd> at the row's end. */
export default function SlotItems() {
  return (
    <>
      <BapsMenuItem brand="sampark" title="Copy" shortcut="⌘C" />
      <BapsMenuItem
        brand="sampark"
        title="Notifications"
        leading={<BapsIndicator severity="success" size="s" aria-label="On" />}
        trailing={
          <BapsIndicator severity="error" size="l" aria-label="8 unread">
            8
          </BapsIndicator>
        }
      />
    </>
  );
}`,
  },
};
