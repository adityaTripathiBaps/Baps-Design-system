/**
 * React and Next snippets for the Patterns → Modals pages, one record per
 * page, keyed by story export name. The Angular tab comes from the story
 * source itself.
 *
 * Every snippet is the same skeleton: a trigger, then BapsDialog with
 * className="baps-modal-panel" and a BapsModalHeader passed as `title`, so
 * the native dialog's aria-labelledby points at the heading. Footers are a
 * fragment of buttons, or a BapsSectionFooter when something sits opposite
 * them. `modal-header.css` carries the frame and the body helpers.
 *
 * Known React differences, said where they apply: the React datepicker has
 * no time picker (Create event uses a native time input beside it), and
 * React avatars need `imageAlt` with `image` (empty: the name is beside it).
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = setupFor('modal-header', false, '@org/ui-kit-react/styles');

const indent = (text: string, by: number) =>
  text
    .split('\n')
    .map((line) => (line ? ' '.repeat(by) + line : line))
    .join('\n');

type Dialog = {
  trigger: string;
  /** Extra kit components used, beyond BapsButton, BapsDialog and BapsModalHeader. */
  uses?: string[];
  /** Extra useState lines. */
  state?: string;
  props: string;
  title: string;
  body?: string;
  footer?: string;
};

const snippet = ({ trigger, uses = [], state = '', props, title, body = '', footer }: Dialog): SnippetSet => {
  const names = [...new Set(['BapsButton', 'BapsDialog', 'BapsModalHeader', ...uses])].sort();
  const imports = `import { useState } from 'react';
import { ${names.join(', ')} } from '@org/ui-kit-react';`;
  const footerProp = footer ? `\n  footer={\n${indent(footer, 4)}\n  }` : '';
  const jsx = `<BapsDialog
  visible={open}
  onVisibleChange={setOpen}
  className="baps-modal-panel${props}
  title={
${indent(title, 4)}
  }${footerProp}
>
${indent(body, 2)}
</BapsDialog>`;
  const fn = `function Example() {
  const [open, setOpen] = useState(false);${state ? '\n' + indent(state, 2) : ''}

  return (
    <>
      <BapsButton label="${trigger}" severity="secondary" outlined onClick={() => setOpen(true)} />
${indent(jsx, 6)}
    </>
  );
}`;
  return {
    react: `${SETUP}\n\n${imports}\n\nexport ${fn}`,
    next: `'use client';\n\n${SETUP}\n\n${imports}\n\nexport default ${fn}`,
  };
};

const header = (heading: string, description: string, media = '', extra = '') =>
  `<BapsModalHeader${extra}
  heading="${heading}"${description ? `\n  description="${description}"` : ''}${media ? `\n  media={${media}}` : ''}
/>`;

const icon = (name: string, severity: string, size = 'md') =>
  `<BapsFeaturedIcon icon="${name}" severity="${severity}" theme="modern" size="${size}" />`;

const pair = (cancel: string, confirm: string, confirmProps = '') => `<>
  <BapsButton label="${cancel}" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="${confirm}"${confirmProps} onClick={() => setOpen(false)} />
</>`;

const opposite = (start: string, cancel: string, confirm: string, confirmProps = '') => `<BapsSectionFooter divider={false} start={${start}}>
  <BapsButton label="${cancel}" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="${confirm}"${confirmProps} onClick={() => setOpen(false)} />
</BapsSectionFooter>`;

const SM = '"\n  width="25rem"\n  align="start"\n  closable';
const SM_CENTRE = '"\n  width="25rem"\n  closable';
const MD = '"\n  width="30rem"\n  align="start"\n  closable';

const COPY_FIELD = (id: string, label: string, value: string) => `<div className="baps-modal-field">
  <label htmlFor="${id}">${label}</label>
  <BapsInputGroup
    trailingControl={<BapsButton icon="copy" variant="ghost" severity="secondary" aria-label="Copy link" />}
  >
    <BapsInputText id="${id}" readOnly defaultValue="${value}" />
  </BapsInputGroup>
</div>`;

const AMY = 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
const ASIYA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const ONYAMA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png';
const IONI = 'https://primefaces.org/cdn/primeng/images/demo/avatar/ionibowcher.png';
const GALLERY = 'https://primefaces.org/cdn/primeng/images/demo/galleria';

const TEAM_GROUP = `<BapsAvatarGroup size="l" aria-label="Parking team">
  <BapsAvatar image="${AMY}" imageAlt="" shape="circle" size="l" />
  <BapsAvatar image="${ASIYA}" imageAlt="" shape="circle" size="l" />
  <BapsAvatar image="${ONYAMA}" imageAlt="" shape="circle" size="l" />
</BapsAvatarGroup>`;

/* ── Confirmation ──────────────────────────────────────────────────────── */

const PUBLISHED = ['Seva report published', 'The Diwali seva report is live. Coordinators can edit it and publish changes.'] as const;
const UNSAVED = ['Unsaved changes', 'Do you want to save or discard your changes to the volunteer roster?'] as const;
const DELETE = ['Delete event', 'Delete Annakut 2026 and its seva sign-ups? This cannot be undone.'] as const;

const DONT_SHOW = `<BapsCheckbox
  id="dont-show"
  label="Don't show this again"
  checked={dontShow}
  onChange={(e) => setDontShow(e.target.checked)}
/>`;

const horizontal = (trigger: string, text: readonly [string, string], glyph: string, severity: string, cancel: string, confirm: string, danger: boolean) =>
  snippet({
    trigger,
    uses: ['BapsCheckbox', 'BapsFeaturedIcon', 'BapsSectionFooter'],
    state: 'const [dontShow, setDontShow] = useState(false);',
    props: `baps-modal-panel--actions-end"\n  width="34rem"\n  align="start"${danger ? '\n  role="alertdialog"' : ''}\n  closable`,
    title: header(text[0], text[1], icon(glyph, severity), '\n  layout="horizontal"'),
    footer: opposite(DONT_SHOW, cancel, confirm, danger ? ' severity="danger"' : ''),
  });

export const confirmationModalSnippets: Record<string, SnippetSet> = {
  StackedLeftAligned: snippet({
    trigger: 'Publish seva report',
    uses: ['BapsFeaturedIcon'],
    props: SM,
    title: header(...PUBLISHED, icon('check-circle', 'success')),
    footer: pair('Cancel', 'Confirm'),
  }),
  WarningStackedLeftAligned: snippet({
    trigger: 'Leave roster',
    uses: ['BapsFeaturedIcon'],
    props: SM,
    title: header(...UNSAVED, icon('alert-triangle', 'warning')),
    footer: pair('Discard', 'Save changes'),
  }),
  DestructiveStackedLeftAligned: snippet({
    trigger: 'Delete event',
    uses: ['BapsFeaturedIcon'],
    props: `"\n  width="25rem"\n  align="start"\n  role="alertdialog"\n  closable`,
    title: header(...DELETE, icon('trash', 'error')),
    footer: `<>
  <BapsButton label="Cancel" severity="secondary" outlined autoFocus onClick={() => setOpen(false)} />
  <BapsButton label="Delete" severity="danger" onClick={() => setOpen(false)} />
</>`,
  }),
  Horizontal: horizontal('Publish seva report', PUBLISHED, 'check-circle', 'success', 'Cancel', 'Confirm', false),
  WarningHorizontal: horizontal('Leave roster', UNSAVED, 'alert-triangle', 'warning', 'Discard', 'Save changes', false),
  DestructiveHorizontal: horizontal('Delete event', DELETE, 'trash', 'error', 'Cancel', 'Delete', true),
  Checkboxes: snippet({
    trigger: 'Publish seva report',
    uses: ['BapsCheckbox', 'BapsFeaturedIcon'],
    props: SM,
    title: header('Seva report published', 'The Diwali seva report is live. Choose who else should hear about it.', icon('check-circle', 'success')),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Share the report</legend>
  <BapsCheckbox id="share-sanchalaks" label="Email the sanchalaks" />
  <BapsCheckbox id="share-board" label="Post on the mandir notice board" />
  <BapsCheckbox id="share-volunteers" label="Message the volunteer list" />
</fieldset>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  Toggles: snippet({
    trigger: 'Publish seva report',
    uses: ['BapsFeaturedIcon', 'BapsToggleSwitch'],
    props: SM,
    title: header('Seva report published', 'The Diwali seva report is live. Choose where to announce it.', icon('check-circle', 'success')),
    body: `<div className="baps-modal-body">
  <BapsToggleSwitch id="announce-group" label="Announce in the seva group" hint="Diwali seva 2026, 214 members" defaultChecked />
  <BapsToggleSwitch id="announce-board" label="Post on the notice board" hint="Shahibaug mandir" defaultChecked />
  <BapsToggleSwitch id="announce-email" label="Email the sabha list" hint="1,260 subscribers" />
</div>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  LinkField: snippet({
    trigger: 'Share sign-up link',
    uses: ['BapsFeaturedIcon', 'BapsInputGroup', 'BapsInputText'],
    props: SM,
    title: header('Sign-up page published', 'Volunteers can now sign up for Diwali seva. Share the link with your mandal.', icon('check-circle', 'success')),
    body: COPY_FIELD('modal-share-link', 'Share link', 'seva.baps.org/diwali-2026'),
    footer: pair('Cancel', 'Confirm'),
  }),
  Dropdown: snippet({
    trigger: 'Assign team lead',
    uses: ['BapsFeaturedIcon', 'BapsSelect'],
    state: "const [lead, setLead] = useState('Nilesh Patel');",
    props: SM,
    title: header('Parking team created', 'Choose who leads the parking team on Diwali night.', icon('check-circle', 'success')),
    body: `<div className="baps-modal-field">
  <label id="modal-lead-label">Team lead</label>
  <BapsSelect
    ariaLabelledBy="modal-lead-label"
    placeholder="Select a volunteer"
    options={['Nilesh Patel', 'Priya Shah', 'Kiran Desai', 'Hetal Amin', 'Rohan Mehta'].map((v) => ({ label: v, value: v }))}
    value={lead}
    onValueChange={(value) => setLead(value ?? '')}
  />
</div>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  InputField: snippet({
    trigger: 'New event',
    uses: ['BapsFeaturedIcon', 'BapsInputText'],
    props: SM,
    title: header('Event created', 'Give this event a name volunteers will recognise.', icon('calendar-add', 'primary')),
    body: `<div className="baps-modal-field">
  <label htmlFor="modal-event-name">Event name</label>
  <BapsInputText id="modal-event-name" placeholder="e.g. Annakut 2026" />
</div>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  Labels: snippet({
    trigger: 'Edit labels',
    uses: ['BapsFeaturedIcon', 'BapsInputText', 'BapsTag', 'BapsTagGroup'],
    state: "const [labels, setLabels] = useState(['Festival', 'Youth', 'Kitchen seva']);",
    props: SM,
    title: header('Add labels to event', 'Labels help coordinators sort events.', icon('flag', 'primary')),
    body: `<div className="baps-modal-body">
  <BapsInputText aria-label="Search for a label" placeholder="Search for a label" />
  <BapsTagGroup ariaLabel="Event labels" onRemove={(key) => setLabels(labels.filter((l) => l !== key))}>
    {labels.map((label) => (
      <BapsTag key={label} value={label} />
    ))}
  </BapsTagGroup>
</div>`,
    footer: pair('Cancel', 'Add labels'),
  }),
  CenteredPhoto: snippet({
    trigger: 'Publish album',
    props: SM_CENTRE,
    title: header(
      'Annakut album published',
      'Families can view and download the photos from the mandir page.',
      `<img className="baps-modal-media" src="${GALLERY}/galleria5.jpg" alt="" width={352} height={264} />`,
      '\n  align="center"',
    ),
    footer: `<>
  <BapsButton label="Copy link" icon="link" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="Done" onClick={() => setOpen(false)} />
</>`,
  }),
};

/* ── Authentication ────────────────────────────────────────────────────── */

const field = (id: string, label: string, input: string) => `<div className="baps-modal-field">
  <label htmlFor="${id}">${label}</label>
  ${input}
</div>`;

export const authenticationModalSnippets: Record<string, SnippetSet> = {
  Login: snippet({
    trigger: 'Log in',
    uses: ['BapsCheckbox', 'BapsFeaturedIcon', 'BapsInputText', 'BapsLink', 'BapsSocialButton'],
    props: SM_CENTRE,
    title: header('Log in to Sampark', 'Welcome back. Enter your details to continue.', icon('user', 'grey', 'lg'), '\n  align="center"'),
    body: `<form className="baps-modal-body" onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
  ${field('login-email', 'Email', '<BapsInputText id="login-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" />')}
  ${field('login-password', 'Password', '<BapsInputText id="login-password" name="password" type="password" autoComplete="current-password" />')}
  <div className="baps-modal-split">
    <BapsCheckbox id="login-remember" name="remember" label="Remember me for 30 days" />
    <BapsLink href="#">Forgot password</BapsLink>
  </div>
  <div className="baps-modal-stack">
    <BapsButton type="submit" label="Log in" />
    <BapsSocialButton social="google" label="Log in with Google" />
  </div>
</form>`,
  }),
  Signup01: snippet({
    trigger: 'Sign up',
    uses: ['BapsFeaturedIcon', 'BapsInputText', 'BapsSocialButton'],
    props: SM_CENTRE,
    title: header('Create your account', 'Join the volunteer portal for your mandir.', icon('user-plus', 'grey', 'lg'), '\n  align="center"'),
    body: `<form className="baps-modal-body" onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
  ${field('signup-name', 'Full name', '<BapsInputText id="signup-name" name="name" autoComplete="name" placeholder="Enter your name" />')}
  ${field('signup-email', 'Email', '<BapsInputText id="signup-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" />')}
  <div className="baps-modal-field">
    <label htmlFor="signup-password">Password</label>
    <BapsInputText id="signup-password" name="password" type="password" autoComplete="new-password" aria-describedby="signup-password-hint" />
    <p id="signup-password-hint" className="baps-modal-hint">At least 8 characters.</p>
  </div>
  <div className="baps-modal-stack">
    <BapsButton type="submit" label="Create account" />
    <BapsSocialButton social="google" label="Sign up with Google" />
  </div>
</form>`,
  }),
  Signup02: snippet({
    trigger: 'Sign up',
    uses: ['BapsDivider', 'BapsFeaturedIcon', 'BapsInputText', 'BapsSocialButton'],
    props: SM_CENTRE,
    title: header('Create your account', 'Sign up in a minute. You can add your mandir later.', icon('user-plus', 'grey', 'lg'), '\n  align="center"'),
    body: `<form className="baps-modal-body" onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
  <div className="baps-modal-stack">
    <BapsInputText name="email" type="email" autoComplete="email" aria-label="Email" placeholder="Enter your email" />
    <BapsButton type="submit" label="Get started" />
  </div>
  <BapsDivider align="center">or</BapsDivider>
  <div className="baps-modal-stack">
    <BapsSocialButton social="google" label="Sign up with Google" />
    <BapsSocialButton social="facebook" label="Sign up with Facebook" />
    <BapsSocialButton social="apple" label="Sign up with Apple" />
  </div>
</form>`,
  }),
  VerificationCode: snippet({
    trigger: 'Verify email',
    uses: ['BapsFeaturedIcon', 'BapsInputOtp', 'BapsLink'],
    props: '"\n  width="25.5rem"\n  closable',
    title: header('Check your email', 'We sent a code to nilesh.patel@example.org', icon('icon-mail', 'grey', 'lg'), '\n  align="center"'),
    body: `<div className="baps-modal-body baps-modal-body--center">
  <BapsInputOtp inputId="verify-code" length={4} integerOnly size="lg" />
  <p className="baps-modal-hint">
    Did not get a code? <BapsLink href="#">Resend</BapsLink>
  </p>
</div>`,
    footer: pair('Cancel', 'Verify'),
  }),
  TwoFactorCode: snippet({
    trigger: 'Set up two-factor',
    uses: ['BapsFeaturedIcon', 'BapsInputOtp', 'BapsLink', 'BapsQrCode'],
    props: '"\n  width="32rem"\n  closable',
    title: header(
      'Set up two-factor authentication',
      'Scan this QR code with your authenticator app, then enter the code it shows.',
      icon('shield-check', 'grey', 'lg'),
      '\n  align="center"',
    ),
    body: `<div className="baps-modal-body baps-modal-body--center">
  <BapsQrCode
    value="otpauth://totp/Sampark:nilesh.patel?secret=JBSWY3DPEHPK3PXP&issuer=Sampark"
    aria-label="QR code for your authenticator app"
  />
  <div className="baps-modal-field">
    <label htmlFor="twofa-code">Verification code</label>
    <BapsInputOtp inputId="twofa-code" length={6} separator integerOnly />
  </div>
  <p className="baps-modal-hint">
    Did not get a code? <BapsLink href="#">Resend</BapsLink>
  </p>
</div>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  PasswordPrompt: snippet({
    trigger: 'Change bank details',
    uses: ['BapsFeaturedIcon', 'BapsInputText'],
    props: SM,
    title: header('Enter your password', 'Confirm it is you before changing the donation bank account.', icon('lock', 'grey')),
    body: `<form className="baps-modal-body">
  ${field('prompt-user', 'Email or username', '<BapsInputText id="prompt-user" name="username" autoComplete="username" defaultValue="nilesh.patel@example.org" />')}
  ${field('prompt-password', 'Password', '<BapsInputText id="prompt-password" name="password" type="password" autoComplete="current-password" />')}
</form>`,
    footer: pair('Cancel', 'Verify'),
  }),
};

/* ── Team ──────────────────────────────────────────────────────────────── */

const person = (avatar: string, name: string, second: string, trailing = '') => `<li className="baps-modal-person">
  ${avatar}
  <span className="baps-modal-person__text">
    <span className="baps-modal-person__name">${name}</span>
    <span>${second}</span>
  </span>${trailing ? `\n  ${trailing}` : ''}
</li>`;

export const teamModalSnippets: Record<string, SnippetSet> = {
  AccessRequest: snippet({
    trigger: 'Review request',
    uses: ['BapsAvatar', 'BapsFeaturedIcon'],
    props: SM,
    title: header('Priya has asked to edit', 'A volunteer has asked for edit access to the Annakut 2026 seva roster.', icon('user-hand-up', 'primary')),
    body: `<div className="baps-modal-person">
  <BapsAvatar image="${ASIYA}" imageAlt="" shape="circle" />
  <span className="baps-modal-person__text">
    <span className="baps-modal-person__name">Priya Shah</span>
    <span>priya.shah@example.org</span>
  </span>
</div>`,
    footer: pair('Decline', 'Allow edit access'),
  }),
  EmailInvite: snippet({
    trigger: 'Invite coordinators',
    uses: ['BapsFeaturedIcon', 'BapsInputText'],
    state: "const [emails, setEmails] = useState(['', '']);",
    props: SM,
    title: header('Invite coordinators', 'Your event is ready. Invite coordinators to plan the seva with you.', icon('user-plus', 'primary')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-field">
    <span className="baps-modal-label" id="invite-emails-label">Email address</span>
    {emails.map((email, i) => (
      <BapsInputText
        key={i}
        type="email"
        placeholder="name@example.org"
        aria-labelledby="invite-emails-label"
        value={email}
        onChange={(e) => setEmails(emails.map((v, j) => (j === i ? e.target.value : v)))}
      />
    ))}
  </div>
  <div>
    <BapsButton label="Add another" icon="plus" variant="ghost" size="small" onClick={() => setEmails([...emails, ''])} />
  </div>
</div>`,
    footer: pair('Cancel', 'Send invites'),
  }),
  UserInvite: snippet({
    trigger: 'Share roster',
    uses: ['BapsAvatar', 'BapsFeaturedIcon', 'BapsSelect'],
    state: `const [people, setPeople] = useState([
  { name: 'Priya Shah', email: 'priya.shah@example.org' },
  { name: 'Kiran Desai', email: 'kiran.desai@example.org' },
  { name: 'Amit Joshi', email: 'amit.joshi@example.org' },
]);`,
    props: SM,
    title: header('Share with volunteers', 'These volunteers can see the parking roster.', icon('users-2', 'primary')),
    body: `<div className="baps-modal-body">
  <ul className="baps-modal-list">
    {people.map((p) => (
${indent(
  person(
    '<BapsAvatar label={p.name.split(\' \').map((w) => w[0]).join(\'\')} shape="circle" />',
    '{p.name}',
    '{p.email}',
    `<BapsButton
    label="Remove"
    variant="ghost"
    severity="secondary"
    size="small"
    aria-label={\`Remove \${p.name}\`}
    onClick={() => setPeople(people.filter((x) => x !== p))}
  />`,
  ).replace('<li className', '<li key={p.email} className'),
  6,
)}
    ))}
  </ul>
  <div className="baps-modal-field">
    <label id="invite-member-label">Volunteer</label>
    <BapsSelect
      ariaLabelledBy="invite-member-label"
      placeholder="Select a volunteer"
      filter
      options={['Hetal Amin', 'Rohan Mehta', 'Jay Trivedi', 'Mira Joshi', 'Dev Parikh'].map((v) => ({ label: v, value: v }))}
    />
  </div>
</div>`,
    footer: pair('Cancel', 'Done'),
  }),
  StackedWithTeam: snippet({
    trigger: 'Accept invite',
    uses: ['BapsAvatar', 'BapsAvatarGroup'],
    props: SM_CENTRE,
    title: header(
      'You have joined the parking team',
      'Thank you for accepting the invite. You are on the team as a shift lead.',
      `(\n    ${indent(TEAM_GROUP, 4).trim()}\n  )`,
      '\n  align="center"',
    ),
    footer: pair('Cancel', 'View my shifts'),
  }),
  StackedWithTeamAndLink: snippet({
    trigger: 'Invite team',
    uses: ['BapsAvatar', 'BapsAvatarGroup', 'BapsInputGroup', 'BapsInputText'],
    props: SM_CENTRE,
    title: header(
      'Invite your team',
      'Your seva team is set up. Share this link so volunteers can join.',
      `(\n    ${indent(TEAM_GROUP, 4).trim()}\n  )`,
      '\n  align="center"',
    ),
    body: COPY_FIELD('team-link', 'Invite link', 'seva.baps.org/join/parking'),
    footer: pair('Cancel', 'Continue'),
  }),
  StackedWithTeamAndInvites: snippet({
    trigger: 'Add team members',
    uses: ['BapsAvatar', 'BapsAvatarGroup', 'BapsCheckbox'],
    props: ' baps-modal-panel--divider"\n  width="25rem"\n  closable',
    title: header(
      'Add your team',
      'Your seva team is set up. Choose who to add to it.',
      `(\n    ${indent(TEAM_GROUP, 4).trim()}\n  )`,
      '\n  align="center"',
    ),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Volunteers to add</legend>
  <ul className="baps-modal-list">
    {[
      { name: 'Priya Shah', handle: '@priya', role: 'Lead', image: '${ASIYA}' },
      { name: 'Amit Joshi', handle: '@amit', role: 'Volunteer', image: '${IONI}' },
      { name: 'Neha Patel', handle: '@neha', role: 'Volunteer', image: '${AMY}' },
    ].map((p) => (
      <li key={p.handle} className="baps-modal-person">
        <BapsCheckbox aria-label={\`Add \${p.name}\`} defaultChecked />
        <BapsAvatar image={p.image} imageAlt="" shape="circle" />
        <span className="baps-modal-person__text">
          <span className="baps-modal-person__name">{p.name}</span>
          <span>{p.handle}</span>
        </span>
        <span className="baps-modal-hint">{p.role}</span>
      </li>
    ))}
  </ul>
</fieldset>`,
    footer: pair('Cancel', 'Add to team'),
  }),
  ShareProject: snippet({
    trigger: 'Share roster',
    uses: ['BapsAvatar', 'BapsFeaturedIcon', 'BapsInputGroup', 'BapsInputText', 'BapsSectionFooter', 'BapsSelect'],
    props: ' baps-modal-panel--divider baps-modal-panel--actions-end"\n  width="30rem"\n  align="start"\n  closable',
    title: header('Share this roster', 'Invite coordinators to review and edit the seva roster.', icon('share', 'primary')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-split">
    <span className="baps-modal-label" id="share-access-label">Anyone with the link</span>
    <BapsSelect ariaLabelledBy="share-access-label" size="small" options={['can view', 'can edit'].map((v) => ({ label: v, value: v }))} defaultValue="can edit" />
  </div>
  <BapsInputGroup trailingControl={<BapsButton icon="copy" variant="ghost" severity="secondary" aria-label="Copy link" />}>
    <BapsInputText readOnly aria-label="Roster link" defaultValue="seva.baps.org/roster/annakut-2026" />
  </BapsInputGroup>
  <div className="baps-modal-field">
    <span className="baps-modal-label">Who has access</span>
    <BapsInputText aria-label="Search by name or email" placeholder="Search by name or email" />
  </div>
  <ul className="baps-modal-list">
    {[
      { name: 'Nilesh Patel', email: 'nilesh.patel@example.org', image: '${IONI}', role: 'Owner' },
      { name: 'Priya Shah', email: 'priya.shah@example.org', image: '${ASIYA}', role: 'Can edit' },
    ].map((p) => (
      <li key={p.email} className="baps-modal-person">
        <BapsAvatar image={p.image} imageAlt="" shape="circle" />
        <span className="baps-modal-person__text">
          <span className="baps-modal-person__name">{p.name}</span>
          <span>{p.email}</span>
        </span>
        <BapsSelect size="small" ariaLabel={\`Access for \${p.name}\`} options={['Owner', 'Can edit', 'Can view'].map((v) => ({ label: v, value: v }))} defaultValue={p.role} />
      </li>
    ))}
  </ul>
</div>`,
    footer: opposite('<BapsButton label="Get embed code" icon="copy" variant="ghost" severity="secondary" />', 'Cancel', 'Done'),
  }),
  UserSelection: snippet({
    trigger: 'Reserve seats',
    uses: ['BapsFeaturedIcon', 'BapsInputNumber'],
    state: 'const [seats, setSeats] = useState(4);',
    props: MD,
    title: header('Reserve coach seats', 'Choose how many seats your family needs for the Sarangpur yatra.', icon('users-2', 'primary')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-field">
    <label htmlFor="seat-count">Seats</label>
    <BapsInputNumber
      inputId="seat-count"
      showButtons
      buttonLayout="horizontal"
      min={1}
      max={12}
      value={seats}
      onInput={(e) => setSeats(Number(e.value ?? 1))}
    />
  </div>
  <dl className="baps-modal-summary">
    <dt>Fare per seat</dt>
    <dd>₹ 650</dd>
    <dt>Total</dt>
    <dd>₹ {(seats * 650).toLocaleString('en-IN')}</dd>
  </dl>
</div>`,
    footer: pair('Cancel', 'Reserve seats'),
  }),
};

/* ── Payment ───────────────────────────────────────────────────────────── */

const CARD_FORM = `<form className="baps-modal-body">
  <div className="baps-modal-row">
    <div className="baps-modal-field baps-modal-grow">
      <label htmlFor="card-name">Name on card</label>
      <BapsInputText id="card-name" name="ccname" autoComplete="cc-name" defaultValue="Nilesh Patel" />
    </div>
    <div className="baps-modal-field">
      <label htmlFor="card-expiry">Expiry</label>
      <BapsInputText id="card-expiry" name="ccexp" autoComplete="cc-exp" inputMode="numeric" placeholder="MM / YY" />
    </div>
  </div>
  <div className="baps-modal-row">
    <div className="baps-modal-field baps-modal-grow">
      <label htmlFor="card-number">Card number</label>
      <BapsInputText id="card-number" name="ccnumber" autoComplete="cc-number" inputMode="numeric" />
    </div>
    <div className="baps-modal-field">
      <label htmlFor="card-cvv">CVV</label>
      <BapsInputText id="card-cvv" name="cccsc" type="password" autoComplete="cc-csc" inputMode="numeric" maxLength={4} />
    </div>
  </div>
</form>`;

const radioCard = (name: string, value: string, label: string, meta: string, hint: string, extra = '') =>
  `<BapsCheckboxCard
  id="${name}-${value}"
  type="radio"
  name="${name}"
  value="${value}"
  label="${label}"${meta ? `\n  labelMeta="${meta}"` : ''}${hint ? `\n  hint="${hint}"` : ''}${extra}
/>`;

export const paymentModalSnippets: Record<string, SnippetSet> = {
  PaymentDetails: snippet({
    trigger: 'Update card',
    uses: ['BapsFeaturedIcon', 'BapsInputText'],
    props: MD,
    title: header('Update payment method', 'The card for your monthly Annadan Seva donation.', icon('card-send', 'primary')),
    body: CARD_FORM,
    footer: pair('Cancel', 'Update'),
  }),
  PaymentDetailsWithImage: snippet({
    trigger: 'Update card',
    uses: ['BapsCreditCard', 'BapsInputText'],
    props: MD,
    title: header(
      'Update payment method',
      'The card for your monthly Annadan Seva donation.',
      '<BapsCreditCard company="BAPS Charities" cardHolder="Nilesh Patel" cardExpiration="08 / 29" cardNumber="4242 4242 4242 2100" width={432} />',
    ),
    body: CARD_FORM,
    footer: pair('Cancel', 'Update'),
  }),
  Plan01: snippet({
    trigger: 'Change monthly seva',
    uses: ['BapsCheckboxCard', 'BapsFeaturedIcon'],
    props: MD,
    title: header('Change your monthly seva', 'Annadan Seva. Change or stop it at any time.', icon('gift', 'primary')),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Monthly amount</legend>
${indent(radioCard('plan', '501', 'Meals for a family', '₹ 501 a month', 'Feeds one family for a week through the mandir kitchen.', '\n  defaultChecked'), 2)}
${indent(radioCard('plan', '1100', 'Meals for a sabha', '₹ 1,100 a month', 'Covers prasad for one Sunday sabha.'), 2)}
${indent(radioCard('plan', '5100', 'Meals for a festival', '₹ 5,100 a month', 'Shared towards the Annakut kitchen.'), 2)}
</fieldset>`,
    footer: pair('Cancel', 'Confirm'),
  }),
  Plan02: snippet({
    trigger: 'Choose sponsorship',
    uses: ['BapsCheckboxCard', 'BapsFeaturedIcon', 'BapsSectionFooter'],
    props: ' baps-modal-panel--actions-end"\n  width="35rem"\n  align="start"\n  closable',
    title: header('Choose a sponsorship', 'Shibir sponsorship, billed once a year.', icon('gift', 'primary')),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Sponsorship</legend>
  <div className="baps-modal-row">
    <BapsCheckboxCard id="sponsor-child" type="radio" name="sponsor" value="child" indicator="trailing" label="₹ 2,100" labelMeta="One child" defaultChecked>
      <ul className="baps-modal-list baps-modal-hint">
        <li>Shibir fee</li>
        <li>Meals for three days</li>
        <li>Travel from the mandir</li>
      </ul>
    </BapsCheckboxCard>
    <BapsCheckboxCard id="sponsor-group" type="radio" name="sponsor" value="group" indicator="trailing" label="₹ 11,000" labelMeta="A group of six">
      <ul className="baps-modal-list baps-modal-hint">
        <li>Shibir fee for six</li>
        <li>Meals for three days</li>
        <li>Travel and a group leader</li>
      </ul>
    </BapsCheckboxCard>
  </div>
</fieldset>`,
    footer: opposite('<BapsButton label="Ask a question" icon="send" variant="ghost" severity="secondary" />', 'Cancel', 'Choose'),
  }),
  PaymentMethod: snippet({
    trigger: 'Change card',
    uses: ['BapsCheckboxCard', 'BapsFeaturedIcon'],
    props: MD,
    title: header('Change your payment method', 'The card your monthly Annadan Seva is charged to.', icon('card-search', 'primary')),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Saved cards</legend>
  {[
    { id: 'visa-2100', label: 'Visa ending in 2100', expiry: 'Expires 08/2029' },
    { id: 'rupay-5101', label: 'RuPay ending in 5101', expiry: 'Expires 03/2028' },
  ].map((card, i) => (
    <div key={card.id} className="baps-modal-field">
      <BapsCheckboxCard id={card.id} type="radio" name="card" value={card.id} icon="card-send" label={card.label} hint={card.expiry} defaultChecked={i === 0} />
      {/* Outside the card: the card is a label, and a button inside it would select the card on every click. */}
      <span className="baps-modal-actions">
        <BapsButton label="Set as default" variant="ghost" severity="secondary" size="small" aria-label={\`Set \${card.label} as default\`} />
        <BapsButton label="Edit" variant="ghost" size="small" aria-label={\`Edit \${card.label}\`} />
      </span>
    </div>
  ))}
</fieldset>`,
    footer: pair('Cancel', 'Confirm'),
  }),
};

/* ── Onboarding ────────────────────────────────────────────────────────── */

const TIPS = `const tips = [
  { title: 'Welcome to the volunteer portal', text: 'A few quick tips to get you ready for your first seva.', image: '${GALLERY}/galleria1.jpg' },
  { title: 'Find a seva', text: 'Browse open shifts by mandir, date and team.', image: '${GALLERY}/galleria2.jpg' },
  { title: 'Sign up in one step', text: 'Your coordinator sees your sign-up straight away.', image: '${GALLERY}/galleria3.jpg' },
  { title: 'Get reminders', text: 'We remind you the evening before each shift.', image: '${GALLERY}/galleria4.jpg' },
];
const [page, setPage] = useState(0);`;

const TOUR_FOOTER = `<>
  <BapsButton label="Skip" severity="secondary" outlined onClick={() => setOpen(false)} />
  {page < tips.length - 1 ? (
    <BapsButton label="Next" onClick={() => setPage(page + 1)} />
  ) : (
    <BapsButton label="Get started" onClick={() => setOpen(false)} />
  )}
</>`;

const tour = (trigger: string, width: string, item: string, dotsLabel: string) =>
  snippet({
    trigger,
    uses: ['BapsCarousel', 'BapsPaginationDots', ...(item.includes('BapsVideoPlayer') ? ['BapsVideoPlayer'] : [])],
    state: TIPS,
    props: `"\n  width="${width}"\n  closable`,
    title: `<BapsModalHeader
  align="center"
  heading={tips[page].title}
  description={tips[page].text}
  media={
    <BapsCarousel
      value={tips}
      numVisible={1}
      page={page}
      onPageChange={setPage}
      showIndicators={false}
      showNavigators={false}
      item={(tip) => ${item}}
    />
  }
/>`,
    body: `<div className="baps-modal-body baps-modal-body--center">
  <BapsPaginationDots ariaLabel="${dotsLabel}" total={tips.length} page={page + 1} onPageChange={(p) => setPage(p - 1)} />
</div>`,
    footer: TOUR_FOOTER,
  });

export const onboardingModalSnippets: Record<string, SnippetSet> = {
  CenteredPhotoCarousel: tour(
    'Show tips',
    '25rem',
    '<img className="baps-modal-media" src={tip.image} alt="" width={352} height={264} />',
    'Tips',
  ),
  CenteredVideoCarousel: tour(
    'Watch the tour',
    '38rem',
    '<BapsVideoPlayer src="/media/tour.webm" thumbnail={tip.image} size="lg" label={tip.title} />',
    'Clips',
  ),
  Integration: snippet({
    trigger: 'Connect app',
    uses: ['BapsAvatar', 'BapsIcon', 'BapsInputGroup', 'BapsInputText'],
    props: '"\n  width="27.5rem"\n  closable',
    title: header(
      'Connect Sampark to MyBKY',
      'Share sabha attendance so karyakars see one record for each family.',
      `(\n    <span className="baps-modal-split">\n      <BapsAvatar label="SP" shape="square" size="l" />\n      <BapsIcon name="link" size="md" />\n      <BapsAvatar label="MB" shape="square" size="l" variant="secondary" />\n    </span>\n  )`,
      '\n  align="center"',
    ),
    body: `<div className="baps-modal-body">
  <span className="baps-modal-label">Sampark will be able to</span>
  <ul className="baps-modal-list">
    {[
      'See the names of families in your mandir',
      'See sabha attendance',
      'Add attendance from MyBKY',
      'Update a family’s karyakar',
    ].map((permission) => (
      <li key={permission} className="baps-modal-person">
        <BapsIcon name="check-circle" size="md" />
        <span className="baps-modal-person__text">{permission}</span>
      </li>
    ))}
  </ul>
  <BapsInputGroup trailingControl={<BapsButton icon="copy" variant="ghost" severity="secondary" aria-label="Copy address" />}>
    <BapsInputText readOnly aria-label="Connection address" defaultValue="sampark.baps.org/integrations/mybky" />
  </BapsInputGroup>
</div>`,
    footer: `<>
  <BapsButton label="Read the guide" icon="file" severity="secondary" outlined />
  <BapsButton label="Connect" onClick={() => setOpen(false)} />
</>`,
  }),
  AiAssistant: snippet({
    trigger: 'Ask the assistant',
    uses: ['BapsMessageComposer'],
    props: MD,
    title: header('Good evening, Nilesh. How can I help?', 'Ask about seva rosters, events or attendance, or start from a prompt below.'),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-actions">
    <BapsButton label="Plan a roster" icon="calendar" severity="secondary" outlined size="small" />
    <BapsButton label="Summarise attendance" icon="checklist" severity="secondary" outlined size="small" />
    <BapsButton label="Draft an announcement" icon="edit" severity="secondary" outlined size="small" />
    <BapsButton label="Find volunteers" icon="users-2" severity="secondary" outlined size="small" />
  </div>
  <BapsMessageComposer placeholder="Ask anything about your seva" messageLabel="Message the assistant" onSend={() => setOpen(false)} />
</div>`,
  }),
  CalendarEvent: snippet({
    trigger: 'Open invitation',
    uses: ['BapsAvatar', 'BapsAvatarGroup'],
    props: ' baps-modal-panel--divider"\n  width="25rem"\n  align="start"\n  closable',
    title: header(
      'Invitation: Yuva sabha',
      'From Kiran Desai, for Sunday 8 November 2026',
      `(\n    <span className="baps-modal-date" aria-hidden="true">\n      <span>Nov</span>\n      <strong>8</strong>\n    </span>\n  )`,
    ),
    body: `<div className="baps-modal-body">
  <dl className="baps-modal-summary">
    <dt>Date</dt>
    <dd>Sunday 8 November 2026</dd>
    <dt>Time</dt>
    <dd>4:00 PM to 6:00 PM</dd>
    <dt>Reminder</dt>
    <dd>30 minutes before</dd>
  </dl>
  <div className="baps-modal-field">
    <span className="baps-modal-label">Organiser</span>
    <div className="baps-modal-person">
      <BapsAvatar label="KD" shape="circle" />
      <span className="baps-modal-person__text">
        <span className="baps-modal-person__name">Kiran Desai</span>
        <span>kiran.desai@example.org</span>
      </span>
    </div>
  </div>
  <div className="baps-modal-field">
    <span className="baps-modal-label">Guests</span>
    <BapsAvatarGroup aria-label="Guests">
      <BapsAvatar image="${AMY}" imageAlt="" shape="circle" />
      <BapsAvatar image="${ASIYA}" imageAlt="" shape="circle" />
      <BapsAvatar image="${ONYAMA}" imageAlt="" shape="circle" />
      <BapsAvatar image="${IONI}" imageAlt="" shape="circle" />
      <BapsAvatar label="+2" shape="circle" />
    </BapsAvatarGroup>
    <p className="baps-modal-hint">6 guests · 5 coming · 1 not answered</p>
  </div>
</div>`,
    footer: `<>
  <BapsButton label="Maybe" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="Decline" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="Accept" onClick={() => setOpen(false)} />
</>`,
  }),
};

/* ── Forms ─────────────────────────────────────────────────────────────── */

const select = (id: string, label: string, options: string, extra = '') => `<div className="baps-modal-field">
  <label id="${id}-label">${label}</label>
  <BapsSelect ariaLabelledBy="${id}-label"${extra} options={${options}.map((v) => ({ label: v, value: v }))} />
</div>`;

const NEW_MESSAGE = (filled: boolean) =>
  snippet({
    trigger: 'New message',
    uses: ['BapsChipsInput', 'BapsFileUploadItem', 'BapsInputText', 'BapsSectionFooter', 'BapsTextarea'],
    state: filled
      ? `const [to, setTo] = useState(['priya.shah@example.org', 'kiran.desai@example.org']);
const [cc, setCc] = useState(['amit.joshi@example.org']);`
      : `const [to, setTo] = useState<string[]>([]);
const [cc, setCc] = useState<string[]>([]);`,
    props: ' baps-modal-panel--divider baps-modal-panel--actions-end"\n  width="40rem"\n  align="start"\n  closable',
    title: '<BapsModalHeader heading="New message" />',
    body: `<div className="baps-modal-body">
  <div className="baps-modal-field">
    <span className="baps-modal-label" id="msg-to-label">To</span>
    <BapsChipsInput aria-labelledby="msg-to-label" placeholder="Add a name or email" value={to} onChange={setTo} />
  </div>
  <div className="baps-modal-field">
    <span className="baps-modal-label" id="msg-cc-label">Cc</span>
    <BapsChipsInput aria-labelledby="msg-cc-label" placeholder="Add a name or email" value={cc} onChange={setCc} />
  </div>
  <BapsInputText aria-label="Subject" placeholder="Subject"${filled ? ' defaultValue="Annakut parking plan"' : ''} />
  <BapsTextarea rows={6} aria-label="Message" placeholder="Write your message" />${
    filled
      ? `
  <div role="list" className="baps-file-upload-list" aria-label="Attachments">
    <BapsFileUploadItem name="Annakut parking plan.pdf" size={471040} progress={100} />
    <BapsFileUploadItem name="Site map.zip" size={11534336} progress={36} />
  </div>`
      : ''
  }
</div>`,
    footer: `<BapsSectionFooter
  divider={false}
  start={<BapsButton label="Attach" icon="paperclip" variant="ghost" severity="secondary" />}
>
  <BapsButton label="Send later" icon="clock" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="Send" icon="send" onClick={() => setOpen(false)} />
</BapsSectionFooter>`,
  });

export const formsModalSnippets: Record<string, SnippetSet> = {
  FileUpload: snippet({
    trigger: 'Attach files',
    uses: ['BapsFeaturedIcon', 'BapsFileUpload', 'BapsFileUploadItem'],
    props: MD,
    title: header('Upload and attach files', 'Attach the seva plan and site map to this event.', icon('cloud-upload', 'grey')),
    body: `<div className="baps-modal-body">
  <BapsFileUpload multiple hint="PDF, PNG or JPG, up to 10 MB" />
  <div role="list" className="baps-file-upload-list" aria-label="Uploads">
    <BapsFileUploadItem name="Annakut seva plan.pdf" size={209920} progress={100} />
    <BapsFileUploadItem name="Parking site map.png" size={1153434} progress={40} />
  </div>
</div>`,
    footer: pair('Cancel', 'Attach files'),
  }),
  ProfileSettings: snippet({
    trigger: 'Complete profile',
    uses: ['BapsCheckbox', 'BapsFeaturedIcon', 'BapsImagePicker', 'BapsInputGroup', 'BapsInputText', 'BapsSectionFooter', 'BapsTextarea'],
    state: 'const [terms, setTerms] = useState(false);',
    props: ' baps-modal-panel--divider baps-modal-panel--actions-end"\n  width="30rem"\n  align="start"\n  closable',
    title: header('Complete your volunteer profile', 'Add a photo and a short introduction for your coordinators.', icon('user-id', 'grey')),
    body: `<div className="baps-modal-body">
  <BapsImagePicker label="Profile photo" hint="PNG or JPG, at least 400 by 400 pixels" />
  <div className="baps-modal-field">
    <label htmlFor="profile-username">Username</label>
    <BapsInputGroup prefix="seva.baps.org/">
      <BapsInputText id="profile-username" autoComplete="username" defaultValue="nileshpatel" />
    </BapsInputGroup>
  </div>
  <div className="baps-modal-field">
    <label htmlFor="profile-intro">Introduction</label>
    <BapsTextarea id="profile-intro" rows={4} placeholder="The seva you enjoy, and the days you can usually help" />
  </div>
  <BapsCheckbox id="profile-terms" label="I agree to the volunteer guidelines" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
</div>`,
    footer: opposite('<BapsButton label="Copy link" icon="link" variant="ghost" severity="secondary" />', 'Cancel', 'Save profile', ' disabled={!terms}'),
  }),
  Form01: snippet({
    trigger: 'Add seva experience',
    uses: ['BapsFeaturedIcon', 'BapsInputText', 'BapsSectionFooter', 'BapsSelect', 'BapsTextarea'],
    props: ' baps-modal-panel--divider baps-modal-panel--actions-end"\n  width="40rem"\n  align="start"\n  closable',
    title: header('Add seva experience', 'Coordinators see this when they plan teams.', icon('clipboard-heart', 'grey')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-row">
    ${indent(field('exp-role', 'Role', '<BapsInputText id="exp-role" placeholder="What did you do?" />'), 4).trim()}
    ${indent(select('exp-mandir', 'Mandir', "['Shahibaug, Ahmedabad', 'Neasden, London', 'Robbinsville, New Jersey', 'Akshardham, New Delhi']", ' placeholder="Search for a mandir" filter'), 4).trim()}
  </div>
  <div className="baps-modal-row">
    ${indent(select('exp-team', 'Team', "['Kitchen', 'Parking', 'Security', 'Decoration', 'Audio and video']"), 4).trim()}
    ${indent(select('exp-commitment', 'Commitment', "['Every week', 'Festivals only', 'Once a month']"), 4).trim()}
  </div>
  ${indent(field('exp-description', 'What you did', '<BapsTextarea id="exp-description" rows={4} placeholder="e.g. Led the parking team for Annakut, about 40 volunteers across two shifts." />'), 2).trim()}
</div>`,
    footer: opposite('<BapsButton label="Save as draft" variant="ghost" severity="secondary" onClick={() => setOpen(false)} />', 'Cancel', 'Add experience'),
  }),
  Form02: snippet({
    trigger: 'Add centre',
    uses: ['BapsChipsInput', 'BapsFeaturedIcon', 'BapsImagePicker', 'BapsInputGroup', 'BapsInputText', 'BapsTextarea'],
    state: "const [keywords, setKeywords] = useState(['bal sabha', 'yuva sabha']);",
    props: ' baps-modal-panel--divider"\n  width="43rem"\n  align="start"\n  closable',
    title: header('Add your centre', 'Create a profile so families nearby can find your sabha.', icon('home', 'grey')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-row">
    ${indent(field('centre-name', 'Centre name', '<BapsInputText id="centre-name" placeholder="e.g. BAPS Leicester" />'), 4).trim()}
    <div className="baps-modal-field">
      <label htmlFor="centre-site">Website</label>
      <BapsInputGroup prefix="https://">
        <BapsInputText id="centre-site" type="url" autoComplete="url" placeholder="www.example.org" />
      </BapsInputGroup>
    </div>
  </div>
  <BapsImagePicker label="Centre logo" shape="square" hint="SVG, PNG or JPG, at least 200 by 200 pixels" />
  <div className="baps-modal-field">
    <label id="centre-keywords-label">Keywords</label>
    <BapsChipsInput aria-labelledby="centre-keywords-label" placeholder="Add up to 10, e.g. bal sabha, Gujarati classes" value={keywords} onChange={setKeywords} />
  </div>
  ${indent(field('centre-about', 'About', '<BapsTextarea id="centre-about" rows={3} placeholder="A few sentences about your centre and when sabha meets" />'), 2).trim()}
</div>`,
    footer: pair('Cancel', 'Add centre'),
  }),
  NewProject: snippet({
    trigger: 'New campaign',
    uses: ['BapsFeaturedIcon', 'BapsFileUpload', 'BapsInputText', 'BapsSectionFooter', 'BapsSelect', 'BapsTag', 'BapsTagGroup'],
    state: "const [tags, setTags] = useState(['Festival', 'Kitchen', 'Donations']);",
    props: ' baps-modal-panel--divider baps-modal-panel--actions-end"\n  width="30rem"\n  align="start"\n  closable',
    title: header('Create a campaign', 'Add a cover image, then name the campaign and its team.', icon('layers', 'grey')),
    body: `<div className="baps-modal-body">
  <BapsFileUpload accept="image/*" hint="PNG or JPG, 1600 by 480 pixels" />
  ${indent(field('campaign-name', 'Campaign name', '<BapsInputText id="campaign-name" defaultValue="Annakut food drive" />'), 2).trim()}
  ${indent(select('campaign-team', 'Team', "['Annadan seva', 'Yuvak mandal', 'Mahila mandal']", ' defaultValue="Annadan seva"'), 2).trim()}
  <div className="baps-modal-field">
    <span className="baps-modal-label">Tags (optional)</span>
    <BapsTagGroup ariaLabel="Campaign tags" onRemove={(key) => setTags(tags.filter((t) => t !== key))}>
      {tags.map((tag) => (
        <BapsTag key={tag} value={tag} />
      ))}
    </BapsTagGroup>
  </div>
</div>`,
    footer: `<BapsSectionFooter
  divider={false}
  start={<BapsButton label="Save as draft" variant="ghost" severity="secondary" onClick={() => setOpen(false)} />}
>
  <BapsButton label="Schedule" icon="calendar" severity="secondary" outlined onClick={() => setOpen(false)} />
  <BapsButton label="Create campaign" onClick={() => setOpen(false)} />
</BapsSectionFooter>`,
  }),
  TextEditor: snippet({
    trigger: 'Edit announcement',
    uses: ['BapsEditor', 'BapsFeaturedIcon'],
    props: ' baps-modal-panel--divider"\n  width="45rem"\n  align="start"\n  closable',
    title: header('Edit announcement', 'Shown on the mandir page and sent to the sabha list.', icon('edit', 'grey')),
    body: `<BapsEditor
  ariaLabel="Announcement"
  toolbar="advanced"
  defaultValue="<p>Annakut darshan is on Sunday 8 November 2026 from 4:00 PM to 9:00 PM.</p>"
/>`,
    footer: pair('Cancel', 'Save changes'),
  }),
  NewMessageEmpty: NEW_MESSAGE(false),
  NewMessageFilled: NEW_MESSAGE(true),
};

/* ── Settings ──────────────────────────────────────────────────────────── */

export const settingsModalSnippets: Record<string, SnippetSet> = {
  DatePicker: snippet({
    trigger: 'Choose dates',
    uses: ['BapsCalendarCard'],
    props: '"\n  width="auto"\n  align="start"\n  closable',
    title: '<BapsModalHeader heading="Attendance report dates" />',
    body: `<BapsCalendarCard
  selectionMode="range"
  showPresets
  ariaLabel="Report dates"
  onApply={() => setOpen(false)}
  onCancel={() => setOpen(false)}
/>`,
  }),
  CreateEvent: snippet({
    trigger: 'Create event',
    uses: ['BapsDatepicker', 'BapsFeaturedIcon', 'BapsInputText'],
    state: 'const [date, setDate] = useState<Date | null>(new Date(2026, 10, 8));',
    props: ' baps-modal-panel--divider"\n  width="50rem"\n  align="start"\n  closable',
    title: header('Create event', 'Choose the date and time, then add the details.', icon('calendar-add', 'grey')),
    body: `<div className="baps-modal-row">
  <BapsDatepicker inline ariaLabel="Event date" value={date} onValueChange={(value) => setDate(value as Date | null)} />
  <div className="baps-modal-body">
    ${indent(field('event-title', 'Title', '<BapsInputText id="event-title" placeholder="Event name" defaultValue="Yuva shibir" />'), 4).trim()}
    {/* The React datepicker has no time picker; a native time input sits beside the calendar instead. */}
    <div className="baps-modal-row">
      ${indent(field('event-start', 'Starts', '<BapsInputText id="event-start" type="time" defaultValue="10:00" />'), 6).trim()}
      ${indent(field('event-end', 'Ends', '<BapsInputText id="event-end" type="time" defaultValue="12:00" />'), 6).trim()}
    </div>
  </div>
</div>`,
    footer: pair('Cancel', 'Create event'),
  }),
  ImageCrop: snippet({
    trigger: 'Change header image',
    uses: ['BapsSectionFooter'],
    state: `const images = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => \`${GALLERY}/galleria\${n}.jpg\`);
const [picked, setPicked] = useState(0);`,
    props: ' baps-modal-panel--actions-end"\n  width="35rem"\n  align="start"\n  closable',
    title: header(
      'Header image',
      'Use an image at least 1600 by 480 pixels.',
      '<img className="baps-modal-media" src={images[picked]} alt="" width={512} height={312} />',
    ),
    body: `<div className="baps-modal-thumbs" role="group" aria-label="Header images">
  {images.map((image, i) => (
    <button
      key={image}
      type="button"
      className="baps-modal-thumb"
      aria-pressed={picked === i}
      aria-label={\`Image \${i + 1}\`}
      onClick={() => setPicked(i)}
    >
      <img src={image} alt="" width={40} height={40} />
    </button>
  ))}
</div>`,
    footer: opposite('<BapsButton label="Upload" icon="upload" variant="ghost" severity="secondary" />', 'Cancel', 'Save changes'),
  }),
  BannerAppearance: snippet({
    trigger: 'Banner settings',
    uses: ['BapsCheckboxCard', 'BapsFeaturedIcon', 'BapsSectionFooter'],
    state: "const [style, setStyle] = useState('simple');",
    props: ' baps-modal-panel--actions-end"\n  width="34.25rem"\n  align="start"\n  closable',
    title: header('Announcement banner', 'Choose how the festival banner appears on the mandir page.', icon('image', 'grey')),
    body: `<fieldset className="baps-modal-body">
  <legend className="p-hidden-accessible">Banner style</legend>
${indent(radioCard('banner', 'default', 'Full colour', '', 'The brand colour behind the text.', '\n  checked={style === \'default\'}\n  onChange={() => setStyle(\'default\')}'), 2)}
${indent(radioCard('banner', 'simple', 'Simple', '', 'A thin line above the page, text only.', '\n  checked={style === \'simple\'}\n  onChange={() => setStyle(\'simple\')}'), 2)}
${indent(radioCard('banner', 'none', 'Hidden', '', 'No banner, even during festivals.', '\n  checked={style === \'none\'}\n  onChange={() => setStyle(\'none\')}'), 2)}
  <div className="baps-modal-field">
${indent(radioCard('banner', 'custom', 'Custom', '', 'Your own styles, managed in CSS.', '\n  checked={style === \'custom\'}\n  onChange={() => setStyle(\'custom\')}'), 4)}
    <span className="baps-modal-actions">
      <BapsButton label="Edit CSS" icon="edit" variant="ghost" severity="secondary" size="small" disabled={style !== 'custom'} />
    </span>
  </div>
</fieldset>`,
    footer: opposite('<BapsButton label="Get help" variant="ghost" severity="secondary" />', 'Cancel', 'Save changes'),
  }),
  AppearanceSettings: snippet({
    trigger: 'Calendar appearance',
    uses: ['BapsCheckbox', 'BapsCheckboxCard', 'BapsColorSwatches', 'BapsFeaturedIcon'],
    state: `// Token references, never raw hex. Swap the ramp for your brand.
const colours = ['blue-300', 'blue-500', 'blue-700', 'blue-900', 'info-60', 'warning-60', 'mono-500'].map(
  (step) => \`var(--color-mybky-\${step})\`,
);
const [colour, setColour] = useState(colours[1]);`,
    props: ' baps-modal-panel--divider"\n  width="43rem"\n  align="start"\n  closable',
    title: header('Calendar appearance', "Change how this mandir's events look in the calendar.", icon('color-cards', 'grey')),
    body: `<div className="baps-modal-body">
  <div className="baps-modal-field">
    <span className="baps-modal-label">Event colour</span>
    <p className="baps-modal-hint">Used for this mandir's events in every calendar view.</p>
    <BapsColorSwatches colors={colours} ariaLabel="Event colour" value={colour} onChange={setColour} />
  </div>
  <fieldset className="baps-modal-field">
    <legend className="baps-modal-label">Display</legend>
    <div className="baps-modal-row">
${indent(radioCard('display', 'system', 'Match device', '', '', '\n  defaultChecked'), 6)}
${indent(radioCard('display', 'light', 'Light', '', ''), 6)}
${indent(radioCard('display', 'dark', 'Dark', '', ''), 6)}
    </div>
  </fieldset>
  <BapsCheckbox id="apply-all" label="Apply to all mandirs in the region" />
</div>`,
    footer: pair('Cancel', 'Save changes'),
  }),
  UserSettings: snippet({
    trigger: 'Edit profile',
    uses: ['BapsAvatar', 'BapsInputGroup', 'BapsInputText', 'BapsSelect'],
    props: ' baps-modal-panel--divider"\n  width="40rem"\n  align="start"\n  closable',
    title: header(
      'Nilesh Patel',
      '@nileshpatel · Shahibaug mandir',
      `(\n    <span className="baps-modal-cover">\n      <img className="baps-modal-media" src="${GALLERY}/galleria6.jpg" alt="" width={592} height={128} />\n      <BapsAvatar image="${IONI}" imageAlt="" shape="circle" size="xl" />\n    </span>\n  )`,
    ),
    body: `<div className="baps-modal-body">
  <dl className="baps-modal-summary">
    <dt>Seva hours this year</dt>
    <dd>312</dd>
    <dt>Events</dt>
    <dd>48</dd>
    <dt>Teams</dt>
    <dd>3</dd>
  </dl>
  <div className="baps-modal-row">
    ${indent(field('user-first', 'First name', '<BapsInputText id="user-first" autoComplete="given-name" defaultValue="Nilesh" />'), 4).trim()}
    ${indent(field('user-last', 'Last name', '<BapsInputText id="user-last" autoComplete="family-name" defaultValue="Patel" />'), 4).trim()}
  </div>
  <div className="baps-modal-field">
    <label htmlFor="user-email">Email</label>
    <BapsInputText id="user-email" type="email" autoComplete="email" aria-describedby="user-email-hint" defaultValue="nilesh.patel@example.org" />
    <p id="user-email-hint" className="baps-modal-hint">Verified on 2 January 2026</p>
  </div>
  <div className="baps-modal-field">
    <label htmlFor="user-name">Username</label>
    <BapsInputGroup prefix="seva.baps.org/@">
      <BapsInputText id="user-name" autoComplete="username" defaultValue="nileshpatel" />
    </BapsInputGroup>
  </div>
  ${indent(select('user-country', 'Country', "['India', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Kenya']", ' filter defaultValue="India"'), 2).trim()}
</div>`,
    footer: pair('Cancel', 'Save changes'),
  }),
};
