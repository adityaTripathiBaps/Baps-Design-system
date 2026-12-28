/**
 * Framework snippets for the Toggle switch docs page.
 *
 * ## Route A, and what that took
 *
 * This is a PrimeNG wrapper with an AUTHORED Custom tab, like Button and Tag.
 * It needed a standalone partial written first, because the one that existed —
 * `styles/components/toggle-switch/_switch.scss` — is the Angular-side skin:
 * every selector in it reads `baps-toggleswitch … .p-toggleswitch`, so it
 * styles the DOM PrimeNG renders and can never reach markup written by hand.
 * Measured, the packaged toggle-switch.css carried 33 `.p-*` selectors against
 * 28 `.baps-*` ones, none of which a consumer could use.
 *
 * `_toggle-switch-standalone.scss` is the other half, built from the published
 * tokens against values measured on the live component:
 *
 *   MyBKY    track 36 x 20 radius 99px · off rgb(141,155,165) · on
 *            rgb(95,120,184) · thumb 17 x 17 white radius 50%
 *   Sampark  track 36 x 22 radius 4px · off rgb(188,185,185) · on
 *            rgb(201,104,104) · disabled rgb(243,242,242) · thumb 18 x 18
 *            radius 2px
 *
 * Every one of those resolved to a token that already existed. Sampark
 * publishes no track-on/track-off pair of its own, so those two read the mono
 * and primary ramps the measurement landed on rather than new names invented
 * here. tools/check-toggle-switch-drift.mjs renders both sides and compares.
 *
 * ## The markup, and why it is an input
 *
 *   <span class="baps-toggle-switch">
 *     <input type="checkbox" role="switch" class="baps-toggle-switch__input">
 *     <span class="baps-toggle-switch__track" aria-hidden="true">
 *       <span class="baps-toggle-switch__thumb"></span>
 *     </span>
 *   </span>
 *
 * A native checkbox carries the state, the focus and the keyboard behaviour,
 * so this control WORKS before a line of JavaScript is written: Space and Tab
 * do the right thing because the platform does them, not because Angular does.
 * The React and Next tabs use BapsToggleSwitch from @org/ui-kit-react.
 *
 * `role="switch"` is what makes it announce as a switch rather than a
 * checkbox. The input is visually hidden rather than `display: none`, because
 * a `display: none` input is unfocusable and drops out of the tab order.
 *
 * ## Inputs to classes
 *
 *   size="small"      -> class="baps-toggle-switch--s"
 *   size="large"      -> class="baps-toggle-switch--l"
 *   [disabled]="true" -> the native disabled attribute on the input
 *   brand="sampark"   -> class="baps-sampark" on the wrapper
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('toggle-switch', false, '@org/ui-kit-react/styles')}

import { BapsToggleSwitch } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `'use client';

${SETUP}

export function ${name}() {
  return ${jsx};
}`,
  next: `'use client';

${SETUP}

export default function ${name}() {
  return ${jsx};
}`,
});

/** One switch, in the markup every block below repeats. */
const sw = (
  label: string,
  { on = false, disabled = false, sampark = false, size = '' } = {},
) => {
  const cls = ['baps-toggle-switch', sampark ? 'baps-sampark' : null, size]
    .filter(Boolean)
    .join(' ');
  const attrs = [
    'type="checkbox"',
    'role="switch"',
    'class="baps-toggle-switch__input"',
  ]
    .concat(on ? ['checked'] : [])
    .concat(disabled ? ['disabled'] : [])
    .join(' ');
  return `  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    ${label}
    <span class="${cls}">
      <input ${attrs} />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>`;
};

const ROW = 'display:flex; gap: 24px; align-items: center;';

export const toggleSwitchSnippets: Record<string, SnippetSet> = {
  // The page's opening example: notification settings. No `custom`.
  Example: {
    primeng: `<div style="display:flex; flex-direction:column; gap:12px; align-items:flex-start;">
  <baps-toggleswitch [(ngModel)]="reminders" label="Event reminders" />
  <baps-toggleswitch [(ngModel)]="shifts" label="Seva shift changes" />
  <baps-toggleswitch [(ngModel)]="newsletter" label="Weekly newsletter" />
</div>`,
    ...examples(
      'Example',
      `(
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <BapsToggleSwitch id="event-reminders" label="Event reminders" defaultChecked />
      <BapsToggleSwitch id="shift-changes" label="Seva shift changes" defaultChecked />
      <BapsToggleSwitch id="newsletter" label="Weekly newsletter" />
    </div>
  )`,
    ),
  },
  Playground: {
    custom: `  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    Notifications
    <span class="baps-toggle-switch">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>`,
    primeng: `<baps-toggleswitch inputId="notifications" ariaLabel="Notifications" />`,
    ...examples(
      'ToggleSwitchPlayground',
      '<BapsToggleSwitch id="notifications" label="Notifications" />',
    ),
  },
  States: {
    custom: `<!-- The checked state is the input's, not a class: a checked attribute on the input
     moves the thumb and repaints the track through a sibling selector, so
     nothing has to toggle a class. Disabled is the native attribute, which
     also takes the control out of the tab order for free. -->
<div style="${ROW}">
${sw('Off')}
${sw('On', { on: true })}
${sw('Off · disabled', { disabled: true })}
${sw('On · disabled', { on: true, disabled: true })}
</div>`,
    primeng: `<baps-toggleswitch inputId="enabled" [ngModel]="true" ariaLabel="Enabled" />`,
    ...examples(
      'ToggleSwitchStates',
      `<>
      <BapsToggleSwitch id="off" label="Off" />
      <BapsToggleSwitch id="on" label="On" defaultChecked />
      <BapsToggleSwitch id="readonly" label="Read only" readOnly defaultChecked />
      <BapsToggleSwitch id="disabled" label="Disabled" disabled />
    </>`,
    ),
  },
  Sizes: {
    custom: `<div style="display:flex; gap: 24px; align-items: center;">
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    sm
    <span class="baps-toggle-switch baps-toggle-switch--s">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    md
    <span class="baps-toggle-switch">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    lg
    <span class="baps-toggle-switch baps-toggle-switch--l">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    xl
    <span class="baps-toggle-switch baps-toggle-switch--xl">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
</div>`,
    primeng: `<baps-toggleswitch size="sm" label="Small" [(ngModel)]="small" />
<baps-toggleswitch size="xl" label="Extra large" [(ngModel)]="large" />`,
    ...examples(
      'ToggleSwitchSizes',
      `<>
      <BapsToggleSwitch aria-label="Extra small" toggleSize="xs" />
      <BapsToggleSwitch aria-label="Small" toggleSize="sm" />
      <BapsToggleSwitch aria-label="Medium" toggleSize="md" />
      <BapsToggleSwitch aria-label="Large" toggleSize="lg" />
      <BapsToggleSwitch aria-label="Extra large" toggleSize="xl" />
    </>`,
    ),
  },
  WithHint: {
    primeng: `<baps-toggleswitch
  label="Seva reminders"
  hint="A text message the evening before your shift."
  [(ngModel)]="reminders"
/>
<baps-toggleswitch
  size="xl"
  label="Diwali shift swaps"
  hint="Let your mandal coordinator offer you open shifts."
  [(ngModel)]="swaps"
/>`,
    ...examples(
      'SevaReminderToggles',
      `<>
      <BapsToggleSwitch
        id="seva-reminders"
        label="Seva reminders"
        hint="A text message the evening before your shift."
        defaultChecked
      />
      <BapsToggleSwitch
        id="shift-swaps"
        toggleSize="xl"
        label="Diwali shift swaps"
        hint="Let your mandal coordinator offer you open shifts."
      />
    </>`,
    ),
  },
  SamparkStates: {
    custom: `<!-- Sampark is a different SHAPE, not a recolour: the track is square
     (4px radius) with an inset shadow and the thumb is a 2px-radius square
     rather than a circle. Per instance with baps-sampark, or put
     .baps-ds-sampark on an ancestor for a whole page. -->
<div style="${ROW}">
${sw('Off', { sampark: true })}
${sw('On', { on: true, sampark: true })}
${sw('Off · disabled', { disabled: true, sampark: true })}
${sw('On · disabled', { on: true, disabled: true, sampark: true })}
</div>`,
    primeng: `<baps-toggleswitch brand="sampark" inputId="sampark-on" [ngModel]="true" />`,
    ...examples(
      'SamparkToggleSwitchStates',
      `<>
      <BapsToggleSwitch id="sampark-off" brand="sampark" label="Off" />
      <BapsToggleSwitch id="sampark-on" brand="sampark" label="On" defaultChecked />
      <BapsToggleSwitch id="sampark-disabled" brand="sampark" label="Disabled" disabled />
    </>`,
    ),
  },
  SamparkSizes: {
    custom: `<!-- sm, md and lg. xs is omitted deliberately — see the note above. -->
<div style="display:flex; gap: 24px; align-items: center;">
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    sm
    <span class="baps-toggle-switch baps-sampark baps-toggle-switch--s">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    md
    <span class="baps-toggle-switch baps-sampark">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
  <label style="display:flex; flex-direction:column; gap:8px; align-items:center">
    lg
    <span class="baps-toggle-switch baps-sampark baps-toggle-switch--l">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
  </label>
</div>`,
    primeng: `<baps-toggleswitch brand="sampark" toggleSize="lg" ariaLabel="Large" />`,
    ...examples(
      'SamparkToggleSwitchSizes',
      `<>
      <BapsToggleSwitch brand="sampark" aria-label="Extra small" toggleSize="xs" />
      <BapsToggleSwitch brand="sampark" aria-label="Small" toggleSize="sm" />
      <BapsToggleSwitch brand="sampark" aria-label="Medium" toggleSize="md" />
      <BapsToggleSwitch brand="sampark" aria-label="Large" toggleSize="lg" />
    </>`,
    ),
  },
  WithLabel: {
    custom: `<div style="display:flex; flex-direction:column; gap:12px; align-items:flex-start;">
  <label style="display:flex; align-items:center; gap:8px;">
    <span class="baps-toggle-switch">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
    Email notifications
  </label>
  <label style="display:flex; align-items:center; gap:8px;">
    <span class="baps-toggle-switch">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
    SMS notifications
  </label>
  <label style="display:flex; align-items:center; gap:8px;">
    <span class="baps-toggle-switch">
      <input type="checkbox" role="switch" class="baps-toggle-switch__input" checked disabled />
      <span class="baps-toggle-switch__track" aria-hidden="true">
        <span class="baps-toggle-switch__thumb"></span>
      </span>
    </span>
    Managed by your admin
  </label>
</div>`,
    primeng: `<baps-toggleswitch inputId="email-notifications" />
<label for="email-notifications">Email notifications</label>`,
    ...examples(
      'LabeledToggleSwitch',
      '<BapsToggleSwitch id="email-notifications" label="Email notifications" />',
    ),
  },
};
