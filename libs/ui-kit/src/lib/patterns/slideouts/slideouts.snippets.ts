/**
 * Slideout menus — framework snippets, and the single source of the Angular
 * markup the stories render.
 *
 * Each story's template IS its `primeng` string (slideouts.stories.ts reads it
 * from here), so the Show code a reader copies cannot drift from what the
 * canvas draws. That is also why every Angular block is paste-ready: literal
 * attributes, inline literal arrays instead of story-side data, and one
 * component property, `visible`.
 *
 * Geometry after Untitled UI "Slideout menus" (react/components/slideout-menus):
 * a 400px panel (max-w-100), 24px between sections (gap-6), a footer under a
 * hairline with the actions on the right. The panel insets, header row, close
 * button, focus trap and Escape come from baps-drawer, so none of that is
 * repeated here. Colours are BAPS tokens only.
 *
 * No-token values, written as calc() of tokens (open design decision, see the
 * report): the 400px width = calc(var(--space-10) * 10).
 *
 * React: the same composition from @org/ui-kit-react. Every React block
 * passes position="right", the default in both frameworks, so the snippet
 * reads the same as the Angular one.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = setupFor('drawer', false, '@org/ui-kit-react/styles');

/** Untitled max-w-100. No size token: 10 x space-10. */
const WIDTH = 'calc(var(--space-10) * 10)';
const MUTED = 'var(--p-text-muted-color, var(--color-mybky-text-secondary))';
const BORDER = 'var(--p-content-border-color, var(--color-mybky-border-default))';
const RADIUS = 'var(--p-content-border-radius, var(--radius-mybky-md))';

const S = {
  body: 'display: flex; flex-direction: column; gap: var(--space-6)',
  stack: 'display: flex; flex-direction: column; gap: var(--space-4)',
  field: 'display: flex; flex-direction: column; gap: var(--space-1-5)',
  label: 'font-weight: var(--font-weight-medium)',
  muted: 'margin: 0; color: ' + MUTED,
  heading: 'margin: 0; font-size: var(--font-size-md); font-weight: var(--font-weight-semibold)',
  row: 'display: flex; align-items: center; justify-content: space-between; gap: var(--space-3)',
  list: 'display: flex; flex-direction: column; gap: var(--space-4); margin: 0; padding: 0; list-style: none',
  totals: 'display: grid; grid-template-columns: 1fr auto; gap: var(--space-3) var(--space-4); margin: 0',
  dl: 'display: grid; grid-template-columns: auto 1fr; gap: var(--space-3) var(--space-4); margin: 0',
  dt: 'color: ' + MUTED,
  dd: 'margin: 0; font-weight: var(--font-weight-medium)',
  grid2: 'display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4)',
  foot: 'display: flex; justify-content: flex-end; gap: var(--space-3)',
  card: 'display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-4); border: 1px solid ' + BORDER + '; border-radius: ' + RADIUS,
  placeholder: 'flex: 1 1 auto; min-height: calc(var(--space-16) * 4); border: 1px dashed ' + BORDER + '; border-radius: ' + RADIUS,
} as const;

/** "display: flex; gap: var(--space-6)" -> "{ display: 'flex', gap: 'var(--space-6)' }" */
const rs = (css: string): string =>
  '{ ' +
  css
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      const key = d.slice(0, i).trim().replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
      return key + ": '" + d.slice(i + 1).trim() + "'";
    })
    .join(', ') +
  ' }';

/** React `style={...}` attribute for one of the S entries. */
const st = (css: string) => 'style={' + rs(css) + '}';

/* ── Angular ─────────────────────────────────────────────────────────────── */

interface NgDrawer {
  trigger: string;
  header: string;
  body: string;
  footer?: string;
  actions?: string;
  /** A data comment shown above the markup (never needed by the template). */
  note?: string;
}

const ngDrawer = ({ trigger, header, body, footer, actions }: NgDrawer): string =>
  '<baps-button label="' + trigger + '" severity="secondary" [outlined]="true" (click)="visible = true" />\n\n' +
  '<baps-drawer [(visible)]="visible" header="' + header + '" width="' + WIDTH + '" appendTo="body">\n' +
  (actions ? '  <div drawer-actions>\n' + actions + '\n  </div>\n\n' : '') +
  '  <div style="' + S.body + '">\n' + body + '\n  </div>\n' +
  (footer ? '\n  <div drawer-footer style="' + S.foot + '">\n' + footer + '\n  </div>\n' : '') +
  '</baps-drawer>';

const ngButtons = (secondary: string, primary: string) =>
  '    <baps-button label="' + secondary + '" severity="secondary" [outlined]="true" (click)="visible = false" />\n' +
  '    <baps-button label="' + primary + '" (click)="visible = false" />';

const ngField = (id: string, label: string, control: string) =>
  '    <div style="' + S.field + '">\n' +
  '      <label for="' + id + '" style="' + S.label + '">' + label + '</label>\n' +
  '      ' + control + '\n' +
  '    </div>';

/* ── React ───────────────────────────────────────────────────────────────── */

interface RxDrawer {
  name: string;
  imports: string[];
  trigger: string;
  header: string;
  body: string;
  footer?: string;
  actions?: string;
  /** Module-level constants (data arrays) emitted above the component. */
  pre?: string;
}

const rxDrawer = ({ name, imports, trigger, header, body, footer, actions, pre }: RxDrawer): string => {
  const names = Array.from(new Set(['BapsButton', 'BapsDrawer', ...imports])).sort();
  return (
    SETUP +
    "\n\nimport { useState } from 'react';\n" +
    'import { ' + names.join(', ') + " } from '@org/ui-kit-react';\n" +
    (pre ? '\n' + pre + '\n' : '') +
    '\nexport function ' + name + '() {\n' +
    '  const [open, setOpen] = useState(false);\n\n' +
    '  return (\n    <>\n' +
    '      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>\n        ' + trigger + '\n      </BapsButton>\n' +
    '      <BapsDrawer\n' +
    '        visible={open}\n' +
    '        onVisibleChange={setOpen}\n' +
    '        header="' + header + '"\n' +
    '        position="right"\n' +
    "        style={{ width: '" + WIDTH + "' }}\n" +
    (actions ? '        actions={\n' + actions + '\n        }\n' : '') +
    (footer ? '        footer={\n          <div ' + st(S.foot) + '>\n' + footer + '\n          </div>\n        }\n' : '') +
    '      >\n' +
    '        <div ' + st(S.body) + '>\n' + body + '\n        </div>\n' +
    '      </BapsDrawer>\n    </>\n  );\n}'
  );
};

const rxButtons = (secondary: string, primary: string) =>
  '            <BapsButton severity="secondary" outlined onClick={() => setOpen(false)}>' + secondary + '</BapsButton>\n' +
  '            <BapsButton onClick={() => setOpen(false)}>' + primary + '</BapsButton>';

const rxField = (id: string, label: string, control: string) =>
  '          <div ' + st(S.field) + '>\n' +
  '            <label htmlFor="' + id + '" ' + st(S.label) + '>' + label + '</label>\n' +
  '            ' + control + '\n' +
  '          </div>';

const set = (ng: NgDrawer, rx: Omit<RxDrawer, 'trigger' | 'header'>): SnippetSet => {
  const react = rxDrawer({ ...rx, trigger: ng.trigger, header: ng.header });
  return {
    primeng: (ng.note ? '<!-- ' + ng.note + ' -->\n' : '') + ngDrawer(ng),
    react,
    next: "'use client'; // the drawer keeps its open state\n\n" + react.replace('export function', 'export default function'),
  };
};

/* ── The menus ───────────────────────────────────────────────────────────── */

export const slideoutSnippets = {
  /* 1. Placeholder: the bare anatomy, header · content · footer. */
  Placeholder: set(
    {
      trigger: 'Open panel',
      header: 'Panel title',
      body:
        '    <p style="' + S.muted + '">One line on what this panel is for.</p>\n' +
        '    <div style="' + S.placeholder + '"></div>',
      footer: ngButtons('Cancel', 'Confirm'),
    },
    {
      name: 'PlaceholderPanel',
      imports: [],
      body:
        '          <p ' + st(S.muted) + '>One line on what this panel is for.</p>\n' +
        '          <div ' + st(S.placeholder) + ' />',
      footer: rxButtons('Cancel', 'Confirm'),
    },
  ),

  /* 2. User settings: edit your own profile. */
  UserSettings: set(
    {
      trigger: 'Edit profile',
      header: 'Profile settings',
      body:
        '    <baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh.patel@example.org" size="xl" />\n' +
        ngField('us-name', 'Full name', '<input id="us-name" bapsInputText value="Nilesh Patel" autocomplete="name" />') + '\n' +
        ngField('us-email', 'Email', '<input id="us-email" bapsInputText type="email" value="nilesh.patel@example.org" autocomplete="email" />') + '\n' +
        ngField('us-phone', 'Mobile', '<input id="us-phone" bapsInputText type="tel" value="+91 98250 12345" autocomplete="tel" />') + '\n' +
        ngField(
          'us-mandir',
          'Mandir',
          '<baps-select inputId="us-mandir" [options]="[{ label: \'Ahmedabad, Shahibaug\', value: \'ahmedabad\' }, { label: \'Gandhinagar, Akshardham\', value: \'gandhinagar\' }, { label: \'Vadodara, Atladra\', value: \'vadodara\' }]" optionLabel="label" optionValue="value" placeholder="Choose a mandir" appendTo="body" />',
        ) + '\n' +
        ngField('us-bio', 'About you', '<textarea id="us-bio" bapsTextarea rows="3">Parking seva lead for Sunday sabha.</textarea>'),
      footer: ngButtons('Cancel', 'Save changes'),
    },
    {
      name: 'ProfileSettings',
      imports: ['BapsAvatarLabelGroup', 'BapsInputText', 'BapsSelect', 'BapsTextarea'],
      pre:
        'const MANDIRS = [\n' +
        "  { label: 'Ahmedabad, Shahibaug', value: 'ahmedabad' },\n" +
        "  { label: 'Gandhinagar, Akshardham', value: 'gandhinagar' },\n" +
        "  { label: 'Vadodara, Atladra', value: 'vadodara' },\n" +
        '];',
      body:
        '          <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh.patel@example.org" size="xl" />\n' +
        rxField('us-name', 'Full name', '<BapsInputText id="us-name" defaultValue="Nilesh Patel" autoComplete="name" />') + '\n' +
        rxField('us-email', 'Email', '<BapsInputText id="us-email" type="email" defaultValue="nilesh.patel@example.org" autoComplete="email" />') + '\n' +
        rxField('us-phone', 'Mobile', '<BapsInputText id="us-phone" type="tel" defaultValue="+91 98250 12345" autoComplete="tel" />') + '\n' +
        '          <div ' + st(S.field) + '>\n' +
        '            <span id="us-mandir-label" ' + st(S.label) + '>Mandir</span>\n' +
        '            <BapsSelect ariaLabelledBy="us-mandir-label" options={MANDIRS} placeholder="Choose a mandir" />\n' +
        '          </div>\n' +
        rxField('us-bio', 'About you', '<BapsTextarea id="us-bio" rows={3} defaultValue="Parking seva lead for Sunday sabha." />'),
      footer: rxButtons('Cancel', 'Save changes'),
    },
  ),

  /* 3. User profile: read-only view of one volunteer. */
  UserProfile: set(
    {
      trigger: 'View Hetal Shah',
      header: 'Volunteer profile',
      body:
        '    <baps-avatar-label-group name="Hetal Shah" supportingText="Kitchen seva coordinator" size="xl" statusDot="online" />\n' +
        '    <div style="display: flex; flex-wrap: wrap; gap: var(--space-2)">\n' +
        '      <baps-tag value="Kitchen seva" severity="info" />\n' +
        '      <baps-tag value="Mahila mandal" />\n' +
        '    </div>\n' +
        '    <baps-divider />\n' +
        '    <dl style="' + S.dl + '">\n' +
        '      <dt style="' + S.dt + '">Mandir</dt><dd style="' + S.dd + '">Ahmedabad, Shahibaug</dd>\n' +
        '      <dt style="' + S.dt + '">Mobile</dt><dd style="' + S.dd + '">+91 98250 67890</dd>\n' +
        '      <dt style="' + S.dt + '">Volunteering since</dt><dd style="' + S.dd + '">12 March 2019</dd>\n' +
        '      <dt style="' + S.dt + '">Seva this year</dt><dd style="' + S.dd + '">186 hours</dd>\n' +
        '    </dl>',
      footer: ngButtons('Remove from team', 'Send message'),
    },
    {
      name: 'VolunteerProfile',
      imports: ['BapsAvatarLabelGroup', 'BapsDivider', 'BapsTag'],
      body:
        '          <BapsAvatarLabelGroup name="Hetal Shah" supportingText="Kitchen seva coordinator" size="xl" statusDot="online" />\n' +
        "          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>\n" +
        '            <BapsTag value="Kitchen seva" severity="info" />\n' +
        '            <BapsTag value="Mahila mandal" />\n' +
        '          </div>\n' +
        '          <BapsDivider />\n' +
        '          <dl ' + st(S.dl) + '>\n' +
        '            <dt ' + st(S.dt) + '>Mandir</dt><dd ' + st(S.dd) + '>Ahmedabad, Shahibaug</dd>\n' +
        '            <dt ' + st(S.dt) + '>Mobile</dt><dd ' + st(S.dd) + '>+91 98250 67890</dd>\n' +
        '            <dt ' + st(S.dt) + '>Volunteering since</dt><dd ' + st(S.dd) + '>12 March 2019</dd>\n' +
        '            <dt ' + st(S.dt) + '>Seva this year</dt><dd ' + st(S.dd) + '>186 hours</dd>\n' +
        '          </dl>',
      footer: rxButtons('Remove from team', 'Send message'),
    },
  ),

  /* 4. Messages: the inbox, one row per conversation. */
  Messages: set(
    {
      trigger: 'Open messages',
      header: 'Messages',
      body:
        '    <input bapsInputText type="search" placeholder="Search messages" aria-label="Search messages" />\n' +
        '    <ul style="' + S.list + '">\n' +
        '      <li style="' + S.row + '">\n' +
        '        <baps-avatar-label-group name="Hetal Shah" supportingText="Can you cover kitchen seva on Sunday?" size="md" statusDot="online" />\n' +
        '        <span style="display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-1); color: ' + MUTED + '"><small>9:05 AM</small><baps-badge value="2" /></span>\n' +
        '      </li>\n' +
        '      <li style="' + S.row + '">\n' +
        '        <baps-avatar-label-group name="Arjun Mehta" supportingText="Parking roster for Diwali is attached." size="md" />\n' +
        '        <small style="color: ' + MUTED + '">Yesterday</small>\n' +
        '      </li>\n' +
        '      <li style="' + S.row + '">\n' +
        '        <baps-avatar-label-group name="Priya Desai" supportingText="Thank you, the prasad boxes are packed." size="md" />\n' +
        '        <small style="color: ' + MUTED + '">2 November</small>\n' +
        '      </li>\n' +
        '    </ul>',
      footer: '    <baps-button label="New message" icon="pi pi-plus" (click)="visible = false" />',
    },
    {
      name: 'MessagesPanel',
      imports: ['BapsAvatarLabelGroup', 'BapsBadge', 'BapsInputText'],
      body:
        '          <BapsInputText type="search" placeholder="Search messages" aria-label="Search messages" />\n' +
        '          <ul ' + st(S.list) + '>\n' +
        '            <li ' + st(S.row) + '>\n' +
        '              <BapsAvatarLabelGroup name="Hetal Shah" supportingText="Can you cover kitchen seva on Sunday?" size="md" statusDot="online" />\n' +
        "              <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-1)', color: '" + MUTED + "' }}><small>9:05 AM</small><BapsBadge value={2} /></span>\n" +
        '            </li>\n' +
        '            <li ' + st(S.row) + '>\n' +
        '              <BapsAvatarLabelGroup name="Arjun Mehta" supportingText="Parking roster for Diwali is attached." size="md" />\n' +
        "              <small style={{ color: '" + MUTED + "' }}>Yesterday</small>\n" +
        '            </li>\n' +
        '            <li ' + st(S.row) + '>\n' +
        '              <BapsAvatarLabelGroup name="Priya Desai" supportingText="Thank you, the prasad boxes are packed." size="md" />\n' +
        "              <small style={{ color: '" + MUTED + "' }}>2 November</small>\n" +
        '            </li>\n' +
        '          </ul>',
      footer: '            <BapsButton icon="plus" onClick={() => setOpen(false)}>New message</BapsButton>',
    },
  ),

  /* 5. Message chat: one conversation, composer pinned in the footer. */
  MessageChat: set(
    {
      trigger: 'Chat with Hetal Shah',
      header: 'Hetal Shah',
      body:
        '    <baps-activity-feed\n' +
        '      variant="messages"\n' +
        '      ariaLabel="Conversation with Hetal Shah"\n' +
        "      [items]=\"[{ name: 'Hetal Shah', initials: 'HS', time: '9:00 AM', comment: 'Can you cover kitchen seva on Sunday morning?' }, { name: 'You', initials: 'NP', time: '9:04 AM', comment: 'Yes, I will be there by 7:30 AM.', self: true }, { name: 'Hetal Shah', initials: 'HS', time: '9:05 AM', comment: 'Thank you. Please collect your apron from the store room.' }]\"\n" +
        '    />',
      footer: '    <baps-message-composer variant="simple" placeholder="Message Hetal" style="flex: 1 1 auto" />',
    },
    {
      name: 'ChatPanel',
      imports: ['BapsActivityFeed', 'BapsMessageComposer'],
      pre:
        "import type { BapsActivityItem } from '@org/ui-kit-react';\n\n" +
        'const MESSAGES: BapsActivityItem[] = [\n' +
        "  { name: 'Hetal Shah', initials: 'HS', time: '9:00 AM', comment: 'Can you cover kitchen seva on Sunday morning?' },\n" +
        "  { name: 'You', initials: 'NP', time: '9:04 AM', comment: 'Yes, I will be there by 7:30 AM.', self: true },\n" +
        "  { name: 'Hetal Shah', initials: 'HS', time: '9:05 AM', comment: 'Thank you. Please collect your apron from the store room.' },\n" +
        '];',
      body: '          <BapsActivityFeed variant="messages" aria-label="Conversation with Hetal Shah" items={MESSAGES} />',
      footer: "            <BapsMessageComposer variant=\"simple\" placeholder=\"Message Hetal\" style={{ flex: '1 1 auto' }} />",
    },
  ),

  /* 6. Payment method: pick how a donation is paid. */
  PaymentMethod: set(
    {
      trigger: 'Change payment method',
      header: 'Payment method',
      body:
        '    <p style="' + S.muted + '">Used for your monthly Annadan seva contribution.</p>\n' +
        '    <baps-credit-card type="brand-dark" company="Seva card" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/28" />\n' +
        '    <div role="radiogroup" aria-label="Payment method" style="' + S.stack + '">\n' +
        '      <baps-checkbox-card type="radio" name="pm-method" value="card" label="Card ending 2100" hint="Expires August 2028" icon="wallet-money" [checked]="true" />\n' +
        '      <baps-checkbox-card type="radio" name="pm-method" value="upi" label="UPI" hint="nilesh@upi" icon="smartphone" />\n' +
        '      <baps-checkbox-card type="radio" name="pm-method" value="bank" label="Net banking" hint="Paid from your bank account" icon="buildings" />\n' +
        '    </div>',
      footer: ngButtons('Cancel', 'Save method'),
    },
    {
      name: 'PaymentMethodPanel',
      imports: ['BapsCheckboxCard', 'BapsCreditCard'],
      body:
        '          <p ' + st(S.muted) + '>Used for your monthly Annadan seva contribution.</p>\n' +
        '          <BapsCreditCard type="brand-dark" company="Seva card" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/28" />\n' +
        '          <div role="radiogroup" aria-label="Payment method" ' + st(S.stack) + '>\n' +
        '            <BapsCheckboxCard id="pm-method-card" type="radio" name="pm-method" value="card" label="Card ending 2100" hint="Expires August 2028" icon="wallet-money" defaultChecked />\n' +
        '            <BapsCheckboxCard id="pm-method-upi" type="radio" name="pm-method" value="upi" label="UPI" hint="nilesh@upi" icon="smartphone" />\n' +
        '            <BapsCheckboxCard id="pm-method-bank" type="radio" name="pm-method" value="bank" label="Net banking" hint="Paid from your bank account" icon="buildings" />\n' +
        '          </div>',
      footer: rxButtons('Cancel', 'Save method'),
    },
  ),

  /* 7. Payment details: enter a card. */
  PaymentDetails: set(
    {
      trigger: 'Add a card',
      header: 'Card details',
      body:
        '    <p style="' + S.muted + '">Your contribution of ₹ 2,100 to Annadan seva is charged on the 1st of each month.</p>\n' +
        ngField('pd-name', 'Name on card', '<input id="pd-name" bapsInputText autocomplete="cc-name" value="Nilesh Patel" />') + '\n' +
        ngField('pd-number', 'Card number', '<input id="pd-number" bapsInputText inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" />') + '\n' +
        '    <div style="' + S.grid2 + '">\n' +
        ngField('pd-expiry', 'Expiry', '<input id="pd-expiry" bapsInputText autocomplete="cc-exp" placeholder="MM / YY" />') + '\n' +
        ngField('pd-cvc', 'Security code', '<input id="pd-cvc" bapsInputText inputmode="numeric" autocomplete="cc-csc" placeholder="123" />') + '\n' +
        '    </div>\n' +
        '    <baps-checkbox label="Save this card for future donations" [binary]="true" [ngModel]="true" />',
      footer: ngButtons('Cancel', 'Pay ₹ 2,100'),
    },
    {
      name: 'CardDetailsPanel',
      imports: ['BapsCheckbox', 'BapsInputText'],
      body:
        '          <p ' + st(S.muted) + '>Your contribution of ₹ 2,100 to Annadan seva is charged on the 1st of each month.</p>\n' +
        rxField('pd-name', 'Name on card', '<BapsInputText id="pd-name" autoComplete="cc-name" defaultValue="Nilesh Patel" />') + '\n' +
        rxField('pd-number', 'Card number', '<BapsInputText id="pd-number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" />') + '\n' +
        '          <div ' + st(S.grid2) + '>\n' +
        rxField('pd-expiry', 'Expiry', '<BapsInputText id="pd-expiry" autoComplete="cc-exp" placeholder="MM / YY" />') + '\n' +
        rxField('pd-cvc', 'Security code', '<BapsInputText id="pd-cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" />') + '\n' +
        '          </div>\n' +
        '          <BapsCheckbox id="pd-save" label="Save this card for future donations" defaultChecked />',
      footer: rxButtons('Cancel', 'Pay ₹ 2,100'),
    },
  ),

  /* 8. Plan: choose a recurring seva contribution. */
  Plan: set(
    {
      trigger: 'Change contribution',
      header: 'Seva contribution',
      body:
        '    <p style="' + S.muted + '">Choose how often you contribute to Annadan seva. You can change this at any time.</p>\n' +
        '    <div role="radiogroup" aria-label="Contribution plan" style="' + S.stack + '">\n' +
        '      <baps-checkbox-card type="radio" name="plan" value="monthly" label="Monthly" labelMeta="₹ 1,100" hint="Feeds 20 people at the Sunday sabha" indicator="trailing" size="md" [checked]="true" />\n' +
        '      <baps-checkbox-card type="radio" name="plan" value="quarterly" label="Quarterly" labelMeta="₹ 3,100" hint="Sponsors one festival thal" indicator="trailing" size="md" />\n' +
        '      <baps-checkbox-card type="radio" name="plan" value="annual" label="Annual" labelMeta="₹ 11,000" hint="Sponsors Annakut prasad for one mandir" indicator="trailing" size="md" />\n' +
        '    </div>',
      footer: ngButtons('Cancel', 'Continue'),
    },
    {
      name: 'ContributionPanel',
      imports: ['BapsCheckboxCard'],
      body:
        '          <p ' + st(S.muted) + '>Choose how often you contribute to Annadan seva. You can change this at any time.</p>\n' +
        '          <div role="radiogroup" aria-label="Contribution plan" ' + st(S.stack) + '>\n' +
        '            <BapsCheckboxCard id="plan-monthly" type="radio" name="plan" value="monthly" label="Monthly" labelMeta="₹ 1,100" hint="Feeds 20 people at the Sunday sabha" indicator="trailing" size="md" defaultChecked />\n' +
        '            <BapsCheckboxCard id="plan-quarterly" type="radio" name="plan" value="quarterly" label="Quarterly" labelMeta="₹ 3,100" hint="Sponsors one festival thal" indicator="trailing" size="md" />\n' +
        '            <BapsCheckboxCard id="plan-annual" type="radio" name="plan" value="annual" label="Annual" labelMeta="₹ 11,000" hint="Sponsors Annakut prasad for one mandir" indicator="trailing" size="md" />\n' +
        '          </div>',
      footer: rxButtons('Cancel', 'Continue'),
    },
  ),

  /* 9. Team members: invite and list who is on a seva team. */
  TeamMembers: set(
    {
      trigger: 'Manage team',
      header: 'Parking seva team',
      body:
        '    <div style="' + S.field + '">\n' +
        '      <label for="tm-invite" style="' + S.label + '">Invite by email</label>\n' +
        '      <div style="display: flex; gap: var(--space-3)">\n' +
        '        <input id="tm-invite" bapsInputText type="email" placeholder="name@example.org" style="flex: 1 1 auto" />\n' +
        '        <baps-button label="Invite" severity="secondary" [outlined]="true" />\n' +
        '      </div>\n' +
        '    </div>\n' +
        '    <ul style="' + S.list + '">\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Arjun Mehta" supportingText="arjun.mehta@example.org" size="md" /><baps-tag value="Lead" severity="info" /></li>\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh.patel@example.org" size="md" /><baps-tag value="Volunteer" /></li>\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Ketan Joshi" supportingText="ketan.joshi@example.org" size="md" /><baps-tag value="Invited" severity="warn" /></li>\n' +
        '    </ul>',
      footer: '    <baps-button label="Done" (click)="visible = false" />',
    },
    {
      name: 'TeamPanel',
      imports: ['BapsAvatarLabelGroup', 'BapsInputText', 'BapsTag'],
      body:
        '          <div ' + st(S.field) + '>\n' +
        '            <label htmlFor="tm-invite" ' + st(S.label) + '>Invite by email</label>\n' +
        "            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>\n" +
        "              <BapsInputText id=\"tm-invite\" type=\"email\" placeholder=\"name@example.org\" style={{ flex: '1 1 auto' }} />\n" +
        '              <BapsButton severity="secondary" outlined>Invite</BapsButton>\n' +
        '            </div>\n' +
        '          </div>\n' +
        '          <ul ' + st(S.list) + '>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Arjun Mehta" supportingText="arjun.mehta@example.org" size="md" /><BapsTag value="Lead" severity="info" /></li>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh.patel@example.org" size="md" /><BapsTag value="Volunteer" /></li>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Ketan Joshi" supportingText="ketan.joshi@example.org" size="md" /><BapsTag value="Invited" severity="warn" /></li>\n' +
        '          </ul>',
      footer: '            <BapsButton onClick={() => setOpen(false)}>Done</BapsButton>',
    },
  ),

  /* 10. Filters: grouped checkboxes, a select and a date. */
  Filters: set(
    {
      trigger: 'Filters',
      header: 'Filters',
      body:
        '    <fieldset style="' + S.stack + '; margin: 0; padding: 0; border: 0">\n' +
        '      <legend style="' + S.heading + '; padding: 0; margin-block-end: var(--space-4)">Seva type</legend>\n' +
        '      <baps-checkbox label="Kitchen" [binary]="true" [ngModel]="true" />\n' +
        '      <baps-checkbox label="Parking" [binary]="true" [ngModel]="true" />\n' +
        '      <baps-checkbox label="Security" [binary]="true" />\n' +
        '      <baps-checkbox label="Decoration" [binary]="true" />\n' +
        '    </fieldset>\n' +
        '    <baps-divider />\n' +
        ngField(
          'fl-mandir',
          'Mandir',
          '<baps-select inputId="fl-mandir" [options]="[{ label: \'All mandirs\', value: \'all\' }, { label: \'Ahmedabad, Shahibaug\', value: \'ahmedabad\' }, { label: \'Vadodara, Atladra\', value: \'vadodara\' }]" optionLabel="label" optionValue="value" placeholder="All mandirs" appendTo="body" />',
        ) + '\n' +
        ngField('fl-date', 'Seva date', '<baps-datepicker inputId="fl-date" selectionMode="range" placeholder="Choose dates" appendTo="body" />'),
      footer: ngButtons('Clear all', 'Apply'),
    },
    {
      name: 'FiltersPanel',
      imports: ['BapsCheckbox', 'BapsDatepicker', 'BapsDivider', 'BapsSelect'],
      pre:
        'const MANDIRS = [\n' +
        "  { label: 'All mandirs', value: 'all' },\n" +
        "  { label: 'Ahmedabad, Shahibaug', value: 'ahmedabad' },\n" +
        "  { label: 'Vadodara, Atladra', value: 'vadodara' },\n" +
        '];',
      body:
        "          <fieldset style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', margin: 0, padding: 0, border: 0 }}>\n" +
        "            <legend style={{ margin: 0, marginBlockEnd: 'var(--space-4)', padding: 0, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-semibold)' }}>Seva type</legend>\n" +
        '            <BapsCheckbox id="fl-kitchen" label="Kitchen" defaultChecked />\n' +
        '            <BapsCheckbox id="fl-parking" label="Parking" defaultChecked />\n' +
        '            <BapsCheckbox id="fl-security" label="Security" />\n' +
        '            <BapsCheckbox id="fl-decoration" label="Decoration" />\n' +
        '          </fieldset>\n' +
        '          <BapsDivider />\n' +
        '          <div ' + st(S.field) + '>\n' +
        '            <span id="fl-mandir-label" ' + st(S.label) + '>Mandir</span>\n' +
        '            <BapsSelect ariaLabelledBy="fl-mandir-label" options={MANDIRS} placeholder="All mandirs" />\n' +
        '          </div>\n' +
        '          <div ' + st(S.field) + '>\n' +
        '            <span id="fl-date-label" ' + st(S.label) + '>Seva date</span>\n' +
        '            <BapsDatepicker ariaLabelledBy="fl-date-label" selectionMode="range" placeholder="Choose dates" />\n' +
        '          </div>',
      footer: rxButtons('Clear all', 'Apply'),
    },
  ),

  /* 11. Advanced filters, nothing added yet. */
  FiltersAdvancedEmpty: set(
    {
      trigger: 'Advanced filters',
      header: 'Advanced filters',
      body:
        '    <baps-empty-state title="No filters applied" description="Add a filter to narrow the volunteer list by seva, mandir or date." icon="filter" size="sm">\n' +
        '      <baps-button label="Add filter" icon="pi pi-plus" severity="secondary" [outlined]="true" />\n' +
        '    </baps-empty-state>',
      footer: ngButtons('Cancel', 'Apply'),
    },
    {
      name: 'AdvancedFiltersEmpty',
      imports: ['BapsEmptyState'],
      body:
        '          <BapsEmptyState title="No filters applied" description="Add a filter to narrow the volunteer list by seva, mandir or date." icon="filter" size="sm">\n' +
        '            <BapsButton icon="plus" severity="secondary" outlined>Add filter</BapsButton>\n' +
        '          </BapsEmptyState>',
      footer: rxButtons('Cancel', 'Apply'),
    },
  ),

  /* 12. Advanced filters with conditions in place. */
  FiltersAdvancedActive: set(
    {
      trigger: 'Advanced filters (2)',
      header: 'Advanced filters',
      body:
        '    <baps-filter-rows\n' +
        '      ariaLabel="Volunteer filters"\n' +
        "      [fields]=\"[{ label: 'Seva', value: 'seva', options: [{ label: 'Kitchen', value: 'kitchen' }, { label: 'Parking', value: 'parking' }, { label: 'Security', value: 'security' }] }, { label: 'Mandir', value: 'mandir', options: [{ label: 'Ahmedabad', value: 'ahmedabad' }, { label: 'Vadodara', value: 'vadodara' }] }, { label: 'Name', value: 'name' }]\"\n" +
        "      [rows]=\"[{ field: 'seva', operator: 'is', value: 'parking' }, { field: 'mandir', operator: 'is-not', value: 'vadodara' }]\"\n" +
        '    />',
      footer: ngButtons('Clear all', 'Apply'),
    },
    {
      name: 'AdvancedFiltersActive',
      imports: ['BapsFilterRows'],
      pre:
        "import type { BapsFilterField, BapsFilterRow } from '@org/ui-kit-react';\n\n" +
        'const FIELDS: BapsFilterField[] = [\n' +
        "  { label: 'Seva', value: 'seva', options: [{ label: 'Kitchen', value: 'kitchen' }, { label: 'Parking', value: 'parking' }, { label: 'Security', value: 'security' }] },\n" +
        "  { label: 'Mandir', value: 'mandir', options: [{ label: 'Ahmedabad', value: 'ahmedabad' }, { label: 'Vadodara', value: 'vadodara' }] },\n" +
        "  { label: 'Name', value: 'name' },\n" +
        '];\n\n' +
        'const ROWS: BapsFilterRow[] = [\n' +
        "  { field: 'seva', operator: 'is', value: 'parking' },\n" +
        "  { field: 'mandir', operator: 'is-not', value: 'vadodara' },\n" +
        '];',
      body: '          <BapsFilterRows ariaLabel="Volunteer filters" fields={FIELDS} defaultRows={ROWS} />',
      footer: rxButtons('Clear all', 'Apply'),
    },
  ),

  /* 13. File upload: drop zone and the queue under it. */
  FileUpload: set(
    {
      trigger: 'Upload files',
      header: 'Upload files',
      body:
        '    <p style="' + S.muted + '">Attach the seva roster and site plan for Diwali.</p>\n' +
        '    <baps-file-upload accept=".pdf,image/*" [multiple]="true" hint="PDF, PNG or JPG, up to 10 MB" />\n' +
        '    <div style="' + S.stack + '">\n' +
        '      <baps-file-upload-item name="Diwali-parking-roster.pdf" [size]="740000" [progress]="100" />\n' +
        '      <baps-file-upload-item name="Site-plan-east-gate.png" [size]="2400000" [progress]="40" />\n' +
        '      <baps-file-upload-item name="Kitchen-shifts.pdf" [size]="320000" [failed]="true" />\n' +
        '    </div>',
      footer: ngButtons('Cancel', 'Attach files'),
    },
    {
      name: 'UploadPanel',
      imports: ['BapsFileUpload', 'BapsFileUploadItem'],
      body:
        '          <p ' + st(S.muted) + '>Attach the seva roster and site plan for Diwali.</p>\n' +
        '          <BapsFileUpload accept=".pdf,image/*" multiple hint="PDF, PNG or JPG, up to 10 MB" />\n' +
        '          <div ' + st(S.stack) + '>\n' +
        '            <BapsFileUploadItem name="Diwali-parking-roster.pdf" size={740000} progress={100} />\n' +
        '            <BapsFileUploadItem name="Site-plan-east-gate.png" size={2400000} progress={40} />\n' +
        '            <BapsFileUploadItem name="Kitchen-shifts.pdf" size={320000} failed />\n' +
        '          </div>',
      footer: rxButtons('Cancel', 'Attach files'),
    },
  ),

  /* 14. Labels: tick the labels that apply, or make a new one. */
  Labels: set(
    {
      trigger: 'Edit labels',
      header: 'Labels',
      body:
        '    <input bapsInputText type="search" placeholder="Search labels" aria-label="Search labels" />\n' +
        '    <div style="' + S.stack + '">\n' +
        '      <baps-checkbox label="Yuva sabha" [binary]="true" [ngModel]="true" />\n' +
        '      <baps-checkbox label="Bal sabha" [binary]="true" />\n' +
        '      <baps-checkbox label="Mahila sabha" [binary]="true" [ngModel]="true" />\n' +
        '      <baps-checkbox label="Festival" [binary]="true" />\n' +
        '      <baps-checkbox label="Needs follow-up" [binary]="true" />\n' +
        '    </div>\n' +
        '    <div><baps-button label="Create label" icon="pi pi-plus" [link]="true" /></div>',
      footer: ngButtons('Cancel', 'Apply labels'),
    },
    {
      name: 'LabelsPanel',
      imports: ['BapsCheckbox', 'BapsInputText'],
      body:
        '          <BapsInputText type="search" placeholder="Search labels" aria-label="Search labels" />\n' +
        '          <div ' + st(S.stack) + '>\n' +
        '            <BapsCheckbox id="lb-yuva" label="Yuva sabha" defaultChecked />\n' +
        '            <BapsCheckbox id="lb-bal" label="Bal sabha" />\n' +
        '            <BapsCheckbox id="lb-mahila" label="Mahila sabha" defaultChecked />\n' +
        '            <BapsCheckbox id="lb-festival" label="Festival" />\n' +
        '            <BapsCheckbox id="lb-follow-up" label="Needs follow-up" />\n' +
        '          </div>\n' +
        '          <div><BapsButton icon="plus" variant="link">Create label</BapsButton></div>',
      footer: rxButtons('Cancel', 'Apply labels'),
    },
  ),

  /* 15. Project details: one event at a glance. */
  ProjectDetails: set(
    {
      trigger: 'View event',
      header: 'Diwali Annakut 2026',
      body:
        '    <p style="' + S.muted + '">Annakut darshan and prasad distribution at Shahibaug mandir.</p>\n' +
        '    <dl style="' + S.dl + '">\n' +
        '      <dt style="' + S.dt + '">Status</dt><dd style="' + S.dd + '"><baps-tag value="In planning" severity="info" /></dd>\n' +
        '      <dt style="' + S.dt + '">Date</dt><dd style="' + S.dd + '">9 November 2026</dd>\n' +
        '      <dt style="' + S.dt + '">Lead</dt><dd style="' + S.dd + '"><baps-avatar-label-group name="Arjun Mehta" size="sm" /></dd>\n' +
        '      <dt style="' + S.dt + '">Venue</dt><dd style="' + S.dd + '">Shahibaug, main hall</dd>\n' +
        '    </dl>\n' +
        '    <baps-progressbar [value]="80" label="Volunteers confirmed, 128 of 160" labelLayout="top-floating" ariaLabel="Volunteers confirmed" />\n' +
        '    <baps-divider />\n' +
        '    <h3 style="' + S.heading + '">Recent activity</h3>\n' +
        '    <baps-activity-feed\n' +
        '      layout="connected"\n' +
        '      ariaLabel="Recent activity"\n' +
        "      [items]=\"[{ name: 'Hetal Shah', initials: 'HS', time: '2 hours ago', text: 'confirmed', target: '32 kitchen volunteers' }, { name: 'Arjun Mehta', initials: 'AM', time: 'Yesterday', text: 'uploaded', target: 'Site plan, east gate' }]\"\n" +
        '    />',
      footer: ngButtons('Archive', 'Edit event'),
    },
    {
      name: 'EventDetails',
      imports: ['BapsActivityFeed', 'BapsAvatarLabelGroup', 'BapsDivider', 'BapsProgressBar', 'BapsTag'],
      pre:
        "import type { BapsActivityItem } from '@org/ui-kit-react';\n\n" +
        'const ACTIVITY: BapsActivityItem[] = [\n' +
        "  { name: 'Hetal Shah', initials: 'HS', time: '2 hours ago', text: 'confirmed', target: '32 kitchen volunteers' },\n" +
        "  { name: 'Arjun Mehta', initials: 'AM', time: 'Yesterday', text: 'uploaded', target: 'Site plan, east gate' },\n" +
        '];',
      body:
        '          <p ' + st(S.muted) + '>Annakut darshan and prasad distribution at Shahibaug mandir.</p>\n' +
        '          <dl ' + st(S.dl) + '>\n' +
        '            <dt ' + st(S.dt) + '>Status</dt><dd ' + st(S.dd) + '><BapsTag value="In planning" severity="info" /></dd>\n' +
        '            <dt ' + st(S.dt) + '>Date</dt><dd ' + st(S.dd) + '>9 November 2026</dd>\n' +
        '            <dt ' + st(S.dt) + '>Lead</dt><dd ' + st(S.dd) + '><BapsAvatarLabelGroup name="Arjun Mehta" size="sm" /></dd>\n' +
        '            <dt ' + st(S.dt) + '>Venue</dt><dd ' + st(S.dd) + '>Shahibaug, main hall</dd>\n' +
        '          </dl>\n' +
        '          <BapsProgressBar value={80} label="Volunteers confirmed, 128 of 160" labelLayout="top-floating" aria-label="Volunteers confirmed" />\n' +
        '          <BapsDivider />\n' +
        '          <h3 ' + st(S.heading) + '>Recent activity</h3>\n' +
        '          <BapsActivityFeed layout="connected" aria-label="Recent activity" items={ACTIVITY} />',
      footer: rxButtons('Archive', 'Edit event'),
    },
  ),

  /* 16. Notification settings as a channel grid of checkboxes. */
  NotificationSettingsCheckbox: set(
    {
      trigger: 'Notification settings',
      header: 'Notification settings',
      body:
        '    <p style="' + S.muted + '">Choose where each kind of update reaches you.</p>\n' +
        '    <table style="width: 100%; border-collapse: collapse">\n' +
        '      <thead>\n' +
        '        <tr><th scope="col" style="text-align: start; padding-block: var(--space-2)">Update</th><th scope="col">Email</th><th scope="col">SMS</th><th scope="col">App</th></tr>\n' +
        '      </thead>\n' +
        '      <tbody>\n' +
        '        <tr><th scope="row" style="text-align: start; font-weight: var(--font-weight-regular); padding-block: var(--space-3)">Seva reminders</th><td style="text-align: center"><baps-checkbox ariaLabel="Seva reminders by email" [binary]="true" [ngModel]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Seva reminders by SMS" [binary]="true" [ngModel]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Seva reminders in the app" [binary]="true" /></td></tr>\n' +
        '        <tr><th scope="row" style="text-align: start; font-weight: var(--font-weight-regular); padding-block: var(--space-3)">Event updates</th><td style="text-align: center"><baps-checkbox ariaLabel="Event updates by email" [binary]="true" [ngModel]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Event updates by SMS" [binary]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Event updates in the app" [binary]="true" [ngModel]="true" /></td></tr>\n' +
        '        <tr><th scope="row" style="text-align: start; font-weight: var(--font-weight-regular); padding-block: var(--space-3)">Donation receipts</th><td style="text-align: center"><baps-checkbox ariaLabel="Donation receipts by email" [binary]="true" [ngModel]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Donation receipts by SMS" [binary]="true" /></td><td style="text-align: center"><baps-checkbox ariaLabel="Donation receipts in the app" [binary]="true" /></td></tr>\n' +
        '      </tbody>\n' +
        '    </table>',
      footer: ngButtons('Cancel', 'Save'),
    },
    {
      name: 'NotificationChannels',
      imports: ['BapsCheckbox'],
      pre:
        "const CHANNELS = ['email', 'SMS', 'the app'] as const;\n" +
        'const ROWS = [\n' +
        "  { update: 'Seva reminders', on: [true, true, false] },\n" +
        "  { update: 'Event updates', on: [true, false, true] },\n" +
        "  { update: 'Donation receipts', on: [true, false, false] },\n" +
        '];',
      body:
        '          <p ' + st(S.muted) + '>Choose where each kind of update reaches you.</p>\n' +
        "          <table style={{ width: '100%', borderCollapse: 'collapse' }}>\n" +
        '            <thead>\n' +
        "              <tr><th scope=\"col\" style={{ textAlign: 'start', paddingBlock: 'var(--space-2)' }}>Update</th><th scope=\"col\">Email</th><th scope=\"col\">SMS</th><th scope=\"col\">App</th></tr>\n" +
        '            </thead>\n' +
        '            <tbody>\n' +
        '              {ROWS.map((row) => (\n' +
        '                <tr key={row.update}>\n' +
        "                  <th scope=\"row\" style={{ textAlign: 'start', fontWeight: 'var(--font-weight-regular)', paddingBlock: 'var(--space-3)' }}>{row.update}</th>\n" +
        '                  {CHANNELS.map((channel, i) => (\n' +
        "                    <td key={channel} style={{ textAlign: 'center' }}>\n" +
        "                      <BapsCheckbox aria-label={row.update + (channel === 'the app' ? ' in ' : ' by ') + channel} defaultChecked={row.on[i]} />\n" +
        '                    </td>\n' +
        '                  ))}\n' +
        '                </tr>\n' +
        '              ))}\n' +
        '            </tbody>\n' +
        '          </table>',
      footer: rxButtons('Cancel', 'Save'),
    },
  ),

  /* 17. Notification settings as one switch per kind of update. */
  NotificationSettingsToggle: set(
    {
      trigger: 'Notification settings',
      header: 'Notification settings',
      body:
        '    <p style="' + S.muted + '">We only send what you turn on here.</p>\n' +
        '    <baps-toggleswitch label="Seva reminders" hint="The evening before each assigned shift" [ngModel]="true" />\n' +
        '    <baps-toggleswitch label="Event updates" hint="Changes to timing or venue for events you joined" [ngModel]="true" />\n' +
        '    <baps-toggleswitch label="Sabha announcements" hint="Weekly notes from your mandal" />\n' +
        '    <baps-toggleswitch label="Donation receipts" hint="A receipt by email after each contribution" [ngModel]="true" />',
      footer: ngButtons('Cancel', 'Save'),
    },
    {
      name: 'NotificationSwitches',
      imports: ['BapsToggleSwitch'],
      body:
        '          <p ' + st(S.muted) + '>We only send what you turn on here.</p>\n' +
        '          <BapsToggleSwitch id="ns-seva" label="Seva reminders" hint="The evening before each assigned shift" defaultChecked />\n' +
        '          <BapsToggleSwitch id="ns-events" label="Event updates" hint="Changes to timing or venue for events you joined" defaultChecked />\n' +
        '          <BapsToggleSwitch id="ns-sabha" label="Sabha announcements" hint="Weekly notes from your mandal" />\n' +
        '          <BapsToggleSwitch id="ns-receipts" label="Donation receipts" hint="A receipt by email after each contribution" defaultChecked />',
      footer: rxButtons('Cancel', 'Save'),
    },
  ),

  /* 18. Notifications: the feed, with mark-all in the header. */
  Notifications: set(
    {
      trigger: 'Notifications',
      header: 'Notifications',
      actions: '    <baps-button label="Mark all as read" [link]="true" size="small" />',
      body:
        '    <baps-activity-feed\n' +
        '      ariaLabel="Notifications"\n' +
        "      [items]=\"[{ name: 'Hetal Shah', initials: 'HS', time: '5 mins ago', text: 'assigned you to', target: 'Kitchen seva, Sunday 7:30 AM', unread: true }, { name: 'Arjun Mehta', initials: 'AM', time: '1 hour ago', text: 'shared', target: 'Diwali parking roster', attachment: { name: 'Diwali-parking-roster.pdf', size: '740 KB' }, unread: true }, { name: 'Priya Desai', initials: 'PD', time: 'Yesterday', text: 'commented on', target: 'Annakut prasad', comment: 'The thal count is final at 240.' }]\"\n" +
        '    />',
    },
    {
      name: 'NotificationsPanel',
      imports: ['BapsActivityFeed'],
      pre:
        "import type { BapsActivityItem } from '@org/ui-kit-react';\n\n" +
        'const NOTIFICATIONS: BapsActivityItem[] = [\n' +
        "  { name: 'Hetal Shah', initials: 'HS', time: '5 mins ago', text: 'assigned you to', target: 'Kitchen seva, Sunday 7:30 AM', unread: true },\n" +
        "  { name: 'Arjun Mehta', initials: 'AM', time: '1 hour ago', text: 'shared', target: 'Diwali parking roster', attachment: { name: 'Diwali-parking-roster.pdf', size: '740 KB' }, unread: true },\n" +
        "  { name: 'Priya Desai', initials: 'PD', time: 'Yesterday', text: 'commented on', target: 'Annakut prasad', comment: 'The thal count is final at 240.' },\n" +
        '];',
      actions: '          <BapsButton variant="link" size="small">Mark all as read</BapsButton>',
      body: '          <BapsActivityFeed aria-label="Notifications" items={NOTIFICATIONS} />',
    },
  ),

  /* 19. Order summary: line items and a total before paying. */
  OrderSummary: set(
    {
      trigger: 'View order',
      header: 'Prasad order',
      body:
        '    <ul style="' + S.list + '">\n' +
        '      <li style="' + S.row + '"><span>Mohanthal, 500 g <small style="color: ' + MUTED + '">× 2</small></span><span>₹ 400</span></li>\n' +
        '      <li style="' + S.row + '"><span>Chevdo, 250 g <small style="color: ' + MUTED + '">× 1</small></span><span>₹ 150</span></li>\n' +
        '      <li style="' + S.row + '"><span>Diwali thal, family size <small style="color: ' + MUTED + '">× 1</small></span><span>₹ 1,100</span></li>\n' +
        '    </ul>\n' +
        '    <baps-divider />\n' +
        '    <dl style="' + S.totals + '">\n' +
        '      <dt style="' + S.dt + '">Subtotal</dt><dd style="margin: 0">₹ 1,650</dd>\n' +
        '      <dt style="' + S.dt + '">Collection</dt><dd style="margin: 0">Free at the mandir</dd>\n' +
        '      <dt style="font-weight: var(--font-weight-semibold)">Total</dt><dd style="margin: 0; font-weight: var(--font-weight-semibold)">₹ 1,650</dd>\n' +
        '    </dl>\n' +
        '    <p style="' + S.muted + '">Collect from the prasad counter, Shahibaug, after 6:30 PM on 9 November 2026.</p>',
      footer: ngButtons('Back', 'Place order'),
    },
    {
      name: 'OrderSummaryPanel',
      imports: ['BapsDivider'],
      pre:
        'const ITEMS = [\n' +
        "  { name: 'Mohanthal, 500 g', qty: 2, price: '₹ 400' },\n" +
        "  { name: 'Chevdo, 250 g', qty: 1, price: '₹ 150' },\n" +
        "  { name: 'Diwali thal, family size', qty: 1, price: '₹ 1,100' },\n" +
        '];',
      body:
        '          <ul ' + st(S.list) + '>\n' +
        '            {ITEMS.map((item) => (\n' +
        '              <li key={item.name} ' + st(S.row) + '>\n' +
        "                <span>{item.name} <small style={{ color: '" + MUTED + "' }}>× {item.qty}</small></span>\n" +
        '                <span>{item.price}</span>\n' +
        '              </li>\n' +
        '            ))}\n' +
        '          </ul>\n' +
        '          <BapsDivider />\n' +
        '          <dl ' + st(S.totals) + '>\n' +
        '            <dt ' + st(S.dt) + '>Subtotal</dt><dd style={{ margin: 0 }}>₹ 1,650</dd>\n' +
        '            <dt ' + st(S.dt) + '>Collection</dt><dd style={{ margin: 0 }}>Free at the mandir</dd>\n' +
        "            <dt style={{ fontWeight: 'var(--font-weight-semibold)' }}>Total</dt><dd style={{ margin: 0, fontWeight: 'var(--font-weight-semibold)' }}>₹ 1,650</dd>\n" +
        '          </dl>\n' +
        '          <p ' + st(S.muted) + '>Collect from the prasad counter, Shahibaug, after 6:30 PM on 9 November 2026.</p>',
      footer: rxButtons('Back', 'Place order'),
    },
  ),

  /* 20. Calendar event: when, where, who, and an RSVP. */
  CalendarEvent: set(
    {
      trigger: 'View Yuva sabha',
      header: 'Yuva sabha',
      body:
        '    <baps-featured-icon icon="calendar" severity="primary" size="lg" />\n' +
        '    <dl style="' + S.dl + '">\n' +
        '      <dt style="' + S.dt + '"><baps-icon name="calendar-date" size="sm" label="Date" /></dt><dd style="' + S.dd + '">Saturday, 7 November 2026</dd>\n' +
        '      <dt style="' + S.dt + '"><baps-icon name="clock" size="sm" label="Time" /></dt><dd style="' + S.dd + '">6:30 PM to 8:30 PM</dd>\n' +
        '      <dt style="' + S.dt + '"><baps-icon name="map-pin" size="sm" label="Venue" /></dt><dd style="' + S.dd + '">Shahibaug mandir, Yuva hall</dd>\n' +
        '    </dl>\n' +
        '    <p style="margin: 0">Weekly sabha with katha, kirtan and a short quiz on the Vachanamrut.</p>\n' +
        '    <h3 style="' + S.heading + '">Attending, 64</h3>\n' +
        '    <div style="' + S.stack + '">\n' +
        '      <baps-avatar-label-group name="Arjun Mehta" supportingText="Sabha lead" size="sm" />\n' +
        '      <baps-avatar-label-group name="Ketan Joshi" supportingText="Kirtan" size="sm" />\n' +
        '    </div>',
      footer: ngButtons('Cannot attend', 'Attend'),
    },
    {
      name: 'CalendarEventPanel',
      imports: ['BapsAvatarLabelGroup', 'BapsFeaturedIcon', 'BapsIcon'],
      body:
        '          <BapsFeaturedIcon icon="calendar" severity="primary" size="lg" />\n' +
        '          <dl ' + st(S.dl) + '>\n' +
        '            <dt ' + st(S.dt) + '><BapsIcon name="calendar-date" size="sm" label="Date" /></dt><dd ' + st(S.dd) + '>Saturday, 7 November 2026</dd>\n' +
        '            <dt ' + st(S.dt) + '><BapsIcon name="clock" size="sm" label="Time" /></dt><dd ' + st(S.dd) + '>6:30 PM to 8:30 PM</dd>\n' +
        '            <dt ' + st(S.dt) + '><BapsIcon name="map-pin" size="sm" label="Venue" /></dt><dd ' + st(S.dd) + '>Shahibaug mandir, Yuva hall</dd>\n' +
        '          </dl>\n' +
        '          <p style={{ margin: 0 }}>Weekly sabha with katha, kirtan and a short quiz on the Vachanamrut.</p>\n' +
        '          <h3 ' + st(S.heading) + '>Attending, 64</h3>\n' +
        '          <div ' + st(S.stack) + '>\n' +
        '            <BapsAvatarLabelGroup name="Arjun Mehta" supportingText="Sabha lead" size="sm" />\n' +
        '            <BapsAvatarLabelGroup name="Ketan Joshi" supportingText="Kirtan" size="sm" />\n' +
        '          </div>',
      footer: rxButtons('Cannot attend', 'Attend'),
    },
  ),

  /* 21. Assistant, first open: what it can help with. */
  AssistantIntro: set(
    {
      trigger: 'Ask the assistant',
      header: 'Seva assistant',
      body:
        '    <baps-empty-state title="How can I help with your seva?" description="Ask about shifts, rosters or event timings. Answers come from your mandir records." icon="ai" size="sm" />\n' +
        '    <div style="' + S.stack + '">\n' +
        '      <baps-button label="When is my next seva shift?" severity="secondary" [outlined]="true" [fluid]="true" />\n' +
        '      <baps-button label="Who is on the Diwali parking roster?" severity="secondary" [outlined]="true" [fluid]="true" />\n' +
        '      <baps-button label="What time does Annakut darshan open?" severity="secondary" [outlined]="true" [fluid]="true" />\n' +
        '    </div>',
      footer: '    <baps-message-composer variant="simple" placeholder="Ask a question" style="flex: 1 1 auto" />',
    },
    {
      name: 'AssistantIntroPanel',
      imports: ['BapsEmptyState', 'BapsMessageComposer'],
      body:
        '          <BapsEmptyState title="How can I help with your seva?" description="Ask about shifts, rosters or event timings. Answers come from your mandir records." icon="ai" size="sm" />\n' +
        '          <div ' + st(S.stack) + '>\n' +
        '            <BapsButton severity="secondary" outlined>When is my next seva shift?</BapsButton>\n' +
        '            <BapsButton severity="secondary" outlined>Who is on the Diwali parking roster?</BapsButton>\n' +
        '            <BapsButton severity="secondary" outlined>What time does Annakut darshan open?</BapsButton>\n' +
        '          </div>',
      footer: "            <BapsMessageComposer variant=\"simple\" placeholder=\"Ask a question\" style={{ flex: '1 1 auto' }} />",
    },
  ),

  /* 22. Assistant, in conversation. */
  AssistantMessage: set(
    {
      trigger: 'Ask the assistant',
      header: 'Seva assistant',
      body:
        '    <baps-activity-feed\n' +
        '      variant="messages"\n' +
        '      ariaLabel="Conversation with the seva assistant"\n' +
        "      [items]=\"[{ name: 'You', initials: 'NP', time: '10:02 AM', comment: 'When is my next seva shift?', self: true }, { name: 'Seva assistant', initials: 'SA', time: '10:02 AM', comment: 'Your next shift is Kitchen seva on Sunday, 8 November, from 7:30 AM to 11:00 AM. Hetal Shah is the coordinator.' }, { name: 'You', initials: 'NP', time: '10:03 AM', comment: 'Can I swap it for parking seva?', self: true }, { name: 'Seva assistant', initials: 'SA', time: '10:03 AM', comment: 'Parking seva has two open places on Sunday. I can send Arjun Mehta a swap request for you.' }]\"\n" +
        '    />',
      footer: '    <baps-message-composer variant="simple" placeholder="Ask a question" style="flex: 1 1 auto" />',
    },
    {
      name: 'AssistantChatPanel',
      imports: ['BapsActivityFeed', 'BapsMessageComposer'],
      pre:
        "import type { BapsActivityItem } from '@org/ui-kit-react';\n\n" +
        'const MESSAGES: BapsActivityItem[] = [\n' +
        "  { name: 'You', initials: 'NP', time: '10:02 AM', comment: 'When is my next seva shift?', self: true },\n" +
        "  { name: 'Seva assistant', initials: 'SA', time: '10:02 AM', comment: 'Your next shift is Kitchen seva on Sunday, 8 November, from 7:30 AM to 11:00 AM. Hetal Shah is the coordinator.' },\n" +
        "  { name: 'You', initials: 'NP', time: '10:03 AM', comment: 'Can I swap it for parking seva?', self: true },\n" +
        "  { name: 'Seva assistant', initials: 'SA', time: '10:03 AM', comment: 'Parking seva has two open places on Sunday. I can send Arjun Mehta a swap request for you.' },\n" +
        '];',
      body: '          <BapsActivityFeed variant="messages" aria-label="Conversation with the seva assistant" items={MESSAGES} />',
      footer: "            <BapsMessageComposer variant=\"simple\" placeholder=\"Ask a question\" style={{ flex: '1 1 auto' }} />",
    },
  ),

  /* 23. Share: a link, an invite, and who already has access. */
  ShareProject: set(
    {
      trigger: 'Share event',
      header: 'Share Diwali Annakut 2026',
      body:
        '    <div style="' + S.field + '">\n' +
        '      <label for="sh-link" style="' + S.label + '">Event link</label>\n' +
        '      <div style="display: flex; gap: var(--space-3)">\n' +
        '        <input id="sh-link" bapsInputText readonly value="https://events.example.org/annakut-2026" style="flex: 1 1 auto" />\n' +
        '        <baps-button label="Copy link" severity="secondary" [outlined]="true" />\n' +
        '      </div>\n' +
        '    </div>\n' +
        '    <div style="' + S.field + '">\n' +
        '      <label for="sh-invite" style="' + S.label + '">Invite people</label>\n' +
        '      <div style="display: flex; gap: var(--space-3)">\n' +
        '        <input id="sh-invite" bapsInputText type="email" placeholder="name@example.org" style="flex: 1 1 auto" />\n' +
        '        <baps-button label="Invite" />\n' +
        '      </div>\n' +
        '    </div>\n' +
        '    <h3 style="' + S.heading + '">People with access</h3>\n' +
        '    <ul style="' + S.list + '">\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Arjun Mehta" supportingText="arjun.mehta@example.org" size="md" /><baps-tag value="Owner" /></li>\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Hetal Shah" supportingText="hetal.shah@example.org" size="md" /><baps-tag value="Can edit" severity="info" /></li>\n' +
        '      <li style="' + S.row + '"><baps-avatar-label-group name="Priya Desai" supportingText="priya.desai@example.org" size="md" /><baps-tag value="Can view" /></li>\n' +
        '    </ul>',
      footer: '    <baps-button label="Done" (click)="visible = false" />',
    },
    {
      name: 'SharePanel',
      imports: ['BapsAvatarLabelGroup', 'BapsInputText', 'BapsTag'],
      body:
        '          <div ' + st(S.field) + '>\n' +
        '            <label htmlFor="sh-link" ' + st(S.label) + '>Event link</label>\n' +
        "            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>\n" +
        "              <BapsInputText id=\"sh-link\" readOnly defaultValue=\"https://events.example.org/annakut-2026\" style={{ flex: '1 1 auto' }} />\n" +
        '              <BapsButton severity="secondary" outlined>Copy link</BapsButton>\n' +
        '            </div>\n' +
        '          </div>\n' +
        '          <div ' + st(S.field) + '>\n' +
        '            <label htmlFor="sh-invite" ' + st(S.label) + '>Invite people</label>\n' +
        "            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>\n" +
        "              <BapsInputText id=\"sh-invite\" type=\"email\" placeholder=\"name@example.org\" style={{ flex: '1 1 auto' }} />\n" +
        '              <BapsButton>Invite</BapsButton>\n' +
        '            </div>\n' +
        '          </div>\n' +
        '          <h3 ' + st(S.heading) + '>People with access</h3>\n' +
        '          <ul ' + st(S.list) + '>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Arjun Mehta" supportingText="arjun.mehta@example.org" size="md" /><BapsTag value="Owner" /></li>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Hetal Shah" supportingText="hetal.shah@example.org" size="md" /><BapsTag value="Can edit" severity="info" /></li>\n' +
        '            <li ' + st(S.row) + '><BapsAvatarLabelGroup name="Priya Desai" supportingText="priya.desai@example.org" size="md" /><BapsTag value="Can view" /></li>\n' +
        '          </ul>',
      footer: '            <BapsButton onClick={() => setOpen(false)}>Done</BapsButton>',
    },
  ),

  /* 24. Create event: the new-record form. */
  CreateEvent: set(
    {
      trigger: 'New event',
      header: 'Create event',
      body:
        ngField('ce-name', 'Event name', '<input id="ce-name" bapsInputText placeholder="For example, Yuva sabha" />') + '\n' +
        ngField('ce-date', 'Date', '<baps-datepicker inputId="ce-date" placeholder="Choose a date" appendTo="body" />') + '\n' +
        '    <div style="' + S.grid2 + '">\n' +
        ngField('ce-start', 'Starts', '<input id="ce-start" bapsInputText type="time" value="18:30" />') + '\n' +
        ngField('ce-end', 'Ends', '<input id="ce-end" bapsInputText type="time" value="20:30" />') + '\n' +
        '    </div>\n' +
        ngField('ce-venue', 'Venue', '<input id="ce-venue" bapsInputText placeholder="Mandir and hall" />') + '\n' +
        ngField('ce-notes', 'Description', '<textarea id="ce-notes" bapsTextarea rows="4" placeholder="What volunteers and guests should know"></textarea>') + '\n' +
        '    <baps-toggleswitch label="Open for registration" hint="Members can register from the app once you publish" [ngModel]="true" />',
      footer: ngButtons('Cancel', 'Create event'),
    },
    {
      name: 'CreateEventPanel',
      imports: ['BapsDatepicker', 'BapsInputText', 'BapsTextarea', 'BapsToggleSwitch'],
      body:
        rxField('ce-name', 'Event name', '<BapsInputText id="ce-name" placeholder="For example, Yuva sabha" />') + '\n' +
        '          <div ' + st(S.field) + '>\n' +
        '            <span id="ce-date-label" ' + st(S.label) + '>Date</span>\n' +
        '            <BapsDatepicker ariaLabelledBy="ce-date-label" placeholder="Choose a date" />\n' +
        '          </div>' + '\n' +
        '          <div ' + st(S.grid2) + '>\n' +
        rxField('ce-start', 'Starts', '<BapsInputText id="ce-start" type="time" defaultValue="18:30" />') + '\n' +
        rxField('ce-end', 'Ends', '<BapsInputText id="ce-end" type="time" defaultValue="20:30" />') + '\n' +
        '          </div>\n' +
        rxField('ce-venue', 'Venue', '<BapsInputText id="ce-venue" placeholder="Mandir and hall" />') + '\n' +
        rxField('ce-notes', 'Description', '<BapsTextarea id="ce-notes" rows={4} placeholder="What volunteers and guests should know" />') + '\n' +
        '          <BapsToggleSwitch id="ce-open" label="Open for registration" hint="Members can register from the app once you publish" defaultChecked />',
      footer: rxButtons('Cancel', 'Create event'),
    },
  ),

  /* 25. Integration: one connected service and its settings. */
  Integration: set(
    {
      trigger: 'Calendar sync',
      header: 'Calendar sync',
      body:
        '    <div style="' + S.row + '; justify-content: flex-start">\n' +
        '      <baps-featured-icon icon="calendar-settings" severity="primary" theme="modern" size="lg" />\n' +
        '      <div style="display: flex; flex-direction: column; gap: var(--space-1)">\n' +
        '        <strong>Mandir calendar</strong>\n' +
        '        <baps-tag value="Connected" severity="success" size="s" />\n' +
        '      </div>\n' +
        '    </div>\n' +
        '    <p style="' + S.muted + '">Adds your seva shifts and the sabhas you joined to your phone calendar, and keeps them up to date.</p>\n' +
        '    <baps-toggleswitch label="Sync seva shifts" [ngModel]="true" />\n' +
        '    <baps-toggleswitch label="Sync sabhas and festivals" [ngModel]="true" />\n' +
        '    <baps-toggleswitch label="Add a reminder one hour before" />\n' +
        '    <baps-divider />\n' +
        '    <dl style="' + S.dl + '">\n' +
        '      <dt style="' + S.dt + '">Last synced</dt><dd style="' + S.dd + '">Today, 9:12 AM</dd>\n' +
        '      <dt style="' + S.dt + '">Events added</dt><dd style="' + S.dd + '">14</dd>\n' +
        '    </dl>',
      footer:
        '    <baps-button label="Disconnect" severity="danger" [outlined]="true" (click)="visible = false" />\n' +
        '    <baps-button label="Save" (click)="visible = false" />',
    },
    {
      name: 'CalendarSyncPanel',
      imports: ['BapsDivider', 'BapsFeaturedIcon', 'BapsTag', 'BapsToggleSwitch'],
      body:
        "          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>\n" +
        '            <BapsFeaturedIcon icon="calendar-settings" severity="primary" theme="modern" size="lg" />\n' +
        "            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>\n" +
        '              <strong>Mandir calendar</strong>\n' +
        '              <BapsTag value="Connected" severity="success" size="s" />\n' +
        '            </div>\n' +
        '          </div>\n' +
        '          <p ' + st(S.muted) + '>Adds your seva shifts and the sabhas you joined to your phone calendar, and keeps them up to date.</p>\n' +
        '          <BapsToggleSwitch id="cs-shifts" label="Sync seva shifts" defaultChecked />\n' +
        '          <BapsToggleSwitch id="cs-sabhas" label="Sync sabhas and festivals" defaultChecked />\n' +
        '          <BapsToggleSwitch id="cs-reminder" label="Add a reminder one hour before" />\n' +
        '          <BapsDivider />\n' +
        '          <dl ' + st(S.dl) + '>\n' +
        '            <dt ' + st(S.dt) + '>Last synced</dt><dd ' + st(S.dd) + '>Today, 9:12 AM</dd>\n' +
        '            <dt ' + st(S.dt) + '>Events added</dt><dd ' + st(S.dd) + '>14</dd>\n' +
        '          </dl>',
      footer:
        '            <BapsButton variant="ghost" severity="danger" onClick={() => setOpen(false)}>Disconnect</BapsButton>\n' +
        '            <BapsButton onClick={() => setOpen(false)}>Save</BapsButton>',
    },
  ),
} satisfies Record<string, SnippetSet>;

export type SlideoutKey = keyof typeof slideoutSnippets;
