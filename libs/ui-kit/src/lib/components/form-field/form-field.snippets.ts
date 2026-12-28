/*
 * Route B: no Custom tab.
 *
 * Measured: 36 rule blocks, 35 of them touching PrimeNG selectors. The
 * float label, icon field and input states are all PrimeNG's DOM.
 *
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets the full look.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('input', false, '@org/ui-kit-react/styles')}

import {
  BapsFloatLabel,
  BapsIconField,
  BapsInputIcon,
  BapsInputText,
  BapsMessage,
  BapsTextarea,
} from '@org/ui-kit-react';`;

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

export const formFieldSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<label for="name">Full name</label>
<input id="name" bapsInputText [(ngModel)]="name" autocomplete="name" />

<label for="phone">Mobile number</label>
<input id="phone" bapsInputText type="tel" [(ngModel)]="phone" autocomplete="tel" aria-describedby="phone-help" />
<baps-message id="phone-help" severity="info" variant="simple" size="small">We text shift reminders to this number.</baps-message>`,
    ...examples(
      'VolunteerContact',
      `<>
      <label htmlFor="name">Full name</label>
      <BapsInputText id="name" autoComplete="name" />

      <label htmlFor="phone">Mobile number</label>
      <BapsInputText id="phone" type="tel" autoComplete="tel" aria-describedby="phone-help" />
      <BapsMessage id="phone-help" severity="info" variant="simple" size="small">
        We text shift reminders to this number.
      </BapsMessage>
    </>`,
    ),
  },
  Playground: {
    primeng: `<label for="email">Email</label>
<input id="email" bapsInputText placeholder="you@baps.dev" aria-describedby="email-help" />
<baps-message id="email-help" severity="info" variant="simple" size="small">We'll never share your address.</baps-message>`,
    ...examples(
      'InputPlayground',
      `<>
      <label htmlFor="email">Email</label>
      <BapsInputText id="email" placeholder="you@baps.dev" aria-describedby="email-help" />
      <BapsMessage id="email-help" severity="info" variant="simple" size="small">
        We'll never share your address.
      </BapsMessage>
    </>`,
    ),
  },
  States: {
    primeng: `<input bapsInputText placeholder="Default" />
<input bapsInputText variant="filled" value="Filled" />
<input bapsInputText [invalid]="true" aria-describedby="error-help" />
<baps-message id="error-help" severity="error" variant="simple">This field is required.</baps-message>`,
    ...examples(
      'InputStates',
      `<>
      <BapsInputText aria-label="Default input" placeholder="Default" />
      <BapsInputText aria-label="Filled input" variant="filled" defaultValue="Filled" />
      <BapsInputText aria-label="Ghost input" variant="ghost" placeholder="Ghost" />
      <BapsInputText aria-label="Invalid input" invalid aria-describedby="input-error" />
      <BapsMessage id="input-error" severity="error" variant="simple">This field is required.</BapsMessage>
      <BapsInputText aria-label="Disabled input" disabled placeholder="Disabled" />
    </>`,
    ),
  },
  Sizes: {
    primeng: `<input bapsInputText pSize="small" aria-label="Small input" />
<input bapsInputText aria-label="Default input" />
<input bapsInputText pSize="large" aria-label="Large input" />`,
    ...examples(
      'InputSizes',
      `<>
      <BapsInputText pSize="small" aria-label="Small input" />
      <BapsInputText aria-label="Default input" />
      <BapsInputText pSize="large" aria-label="Large input" />
    </>`,
    ),
  },
  FloatLabelExample: {
    primeng: `<baps-floatlabel>
  <input id="member-name" bapsInputText />
  <label for="member-name">Member name</label>
</baps-floatlabel>`,
    ...examples(
      'FloatLabelExample',
      `<BapsFloatLabel>
      <BapsInputText id="member-name" />
      <label htmlFor="member-name">Member name</label>
    </BapsFloatLabel>`,
    ),
  },
  WithIcon: {
    primeng: `<baps-iconfield>
  <baps-inputicon icon="search-2" />
  <input bapsInputText aria-label="Search members" />
</baps-iconfield>`,
    ...examples(
      'InputWithIcon',
      `<BapsIconField>
      <BapsInputIcon icon="search-2" />
      <BapsInputText aria-label="Search members" />
    </BapsIconField>`,
    ),
  },
  SamparkStates: {
    primeng: `<baps-floatlabel brand="sampark">
  <input id="sampark-email" bapsInputText [invalid]="true" aria-describedby="sampark-error" />
  <label for="sampark-email">Email</label>
</baps-floatlabel>
<baps-message id="sampark-error" brand="sampark" severity="error" variant="simple">Email is required.</baps-message>`,
    ...examples(
      'SamparkInputStates',
      `<>
      <BapsFloatLabel brand="sampark">
        <BapsInputText id="sampark-email" invalid aria-describedby="sampark-error" />
        <label htmlFor="sampark-email">Email</label>
      </BapsFloatLabel>
      <BapsMessage id="sampark-error" brand="sampark" severity="error" variant="simple">Email is required.</BapsMessage>
    </>`,
    ),
  },
  SamparkSizes: {
    primeng: `<baps-floatlabel brand="sampark"><input id="sampark-small" bapsInputText pSize="small" /><label for="sampark-small">Small</label></baps-floatlabel>`,
    ...examples(
      'SamparkInputSizes',
      `<>
      <BapsFloatLabel brand="sampark"><BapsInputText id="sampark-small" pSize="small" /><label htmlFor="sampark-small">Small</label></BapsFloatLabel>
      <BapsFloatLabel brand="sampark"><BapsInputText id="sampark-default" /><label htmlFor="sampark-default">Default</label></BapsFloatLabel>
      <BapsFloatLabel brand="sampark"><BapsInputText id="sampark-large" pSize="large" /><label htmlFor="sampark-large">Large</label></BapsFloatLabel>
    </>`,
    ),
  },
  SamparkFloatLabel: {
    primeng: `<baps-floatlabel brand="sampark">
  <input id="sampark-member" bapsInputText />
  <label for="sampark-member">Member name</label>
</baps-floatlabel>`,
    ...examples(
      'SamparkFloatLabel',
      `<BapsFloatLabel brand="sampark">
      <BapsInputText id="sampark-member" />
      <label htmlFor="sampark-member">Member name</label>
    </BapsFloatLabel>`,
    ),
  },
  SamparkWithIcon: {
    primeng: `<baps-iconfield brand="sampark">
  <baps-inputicon icon="search-2" />
  <input bapsInputText aria-label="Search Sampark members" />
</baps-iconfield>`,
    ...examples(
      'SamparkInputWithIcon',
      `<BapsIconField brand="sampark">
      <BapsInputIcon icon="search-2" />
      <BapsInputText aria-label="Search Sampark members" />
    </BapsIconField>`,
    ),
  },
  SamparkHorizontal: {
    primeng: `<div class="field field--horizontal">
  <label for="name">User name <span class="p-error">*</span></label>
  <div class="field__control">
    <baps-icon class="field__icon" name="user" size="sm" />
    <input id="name" bapsInputText [(ngModel)]="name" maxlength="200" />
    <span class="field__actions">
      <baps-link href="#">Edit</baps-link>
      <span class="field__divider" aria-hidden="true"></span>
      <baps-link href="#">Reset</baps-link>
    </span>
    <span class="input-char-count">{{ name.length }} / 200</span>
  </div>
  <small class="input-hint">Shown on your profile.</small>
</div>`,
    react: `${setupFor('input', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsIcon, BapsInputText, BapsLink } from '@org/ui-kit-react';

export function SamparkHorizontal() {
  const [name, setName] = useState('');

  return (
    <div className="baps-ds-sampark">
      <div className="field field--horizontal">
        <label htmlFor="name">
          User name <span className="p-error">*</span>
        </label>
        <div className="field__control">
          <BapsIcon className="field__icon" name="user" size="sm" />
          <BapsInputText id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={200} />
          <span className="field__actions">
            <BapsLink href="#">Edit</BapsLink>
            <span className="field__divider" aria-hidden="true" />
            <BapsLink href="#">Reset</BapsLink>
          </span>
          <span className="input-char-count">{name.length} / 200</span>
        </div>
        <small className="input-hint">Shown on your profile.</small>
      </div>
    </div>
  );
}`,
    next: `'use client';

${setupFor('input', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsIcon, BapsInputText, BapsLink } from '@org/ui-kit-react';

export default function SamparkHorizontal() {
  const [name, setName] = useState('');

  return (
    <div className="baps-ds-sampark">
      <div className="field field--horizontal">
        <label htmlFor="name">
          User name <span className="p-error">*</span>
        </label>
        <div className="field__control">
          <BapsIcon className="field__icon" name="user" size="sm" />
          <BapsInputText id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={200} />
          <span className="field__actions">
            <BapsLink href="#">Edit</BapsLink>
            <span className="field__divider" aria-hidden="true" />
            <BapsLink href="#">Reset</BapsLink>
          </span>
          <span className="input-char-count">{name.length} / 200</span>
        </div>
        <small className="input-hint">Shown on your profile.</small>
      </div>
    </div>
  );
}`,
  },
  SamparkInputShell: {
    primeng: `<div class="baps-input-shell">
  <baps-avatar class="baps-input-shell__avatar" label="GP" size="xs" shape="square" />
  <input bapsInputText [(ngModel)]="owner" aria-label="Owner" />
  <baps-icon class="baps-input-shell__chevron" name="down" [size]="10" />
  <span class="baps-input-shell__segment"><baps-toggleswitch size="xs" inputId="notify" /></span>
</div>`,
    react: `${setupFor('input', false, '@org/ui-kit-react/styles')}

import { BapsAvatar, BapsIcon, BapsInputText, BapsToggleSwitch } from '@org/ui-kit-react';

export function SamparkInputShell() {
  return (
    <div className="baps-ds-sampark">
      <div className="baps-input-shell">
        <BapsAvatar className="baps-input-shell__avatar" label="GP" size="xs" shape="square" brand="sampark" />
        <BapsInputText aria-label="Owner" />
        <BapsIcon className="baps-input-shell__chevron" name="down" size={10} />
        <span className="baps-input-shell__segment">
          <BapsToggleSwitch id="notify" toggleSize="xs" brand="sampark" aria-label="Notify owner" />
        </span>
      </div>
    </div>
  );
}`,
    next: `${setupFor('input', false, '@org/ui-kit-react/styles')}

import { BapsAvatar, BapsIcon, BapsInputText, BapsToggleSwitch } from '@org/ui-kit-react';

export default function SamparkInputShell() {
  return (
    <div className="baps-ds-sampark">
      <div className="baps-input-shell">
        <BapsAvatar className="baps-input-shell__avatar" label="GP" size="xs" shape="square" brand="sampark" />
        <BapsInputText aria-label="Owner" />
        <BapsIcon className="baps-input-shell__chevron" name="down" size={10} />
        <span className="baps-input-shell__segment">
          <BapsToggleSwitch id="notify" toggleSize="xs" brand="sampark" aria-label="Notify owner" />
        </span>
      </div>
    </div>
  );
}`,
  },
  TextareaExample: {
    primeng: `<textarea bapsTextarea autoResize aria-label="Notes"></textarea>`,
    ...examples(
      'TextareaExample',
      '<BapsTextarea aria-label="Notes" autoResize rows={4} placeholder="Add notes" />',
    ),
  },
  TextareaSizes: {
    primeng: `<label for="ta-sm">Small</label>
<textarea id="ta-sm" bapsTextarea pSize="small" rows="4" placeholder="A note for the sabha coordinator"></textarea>
<label for="ta-md">Medium</label>
<textarea id="ta-md" bapsTextarea rows="4" placeholder="A note for the sabha coordinator"></textarea>`,
    ...examples(
      'TextareaSizes',
      `<>
      <label htmlFor="ta-sm">Small</label>
      <BapsTextarea id="ta-sm" pSize="small" rows={4} placeholder="A note for the sabha coordinator" />
      <label htmlFor="ta-md">Medium</label>
      <BapsTextarea id="ta-md" rows={4} placeholder="A note for the sabha coordinator" />
    </>`,
    ),
  },
  TextareaInvalid: {
    primeng: `<label for="ta-invalid">Reason for leave</label>
<textarea id="ta-invalid" bapsTextarea rows="4" [invalid]="true" aria-invalid="true" aria-describedby="ta-invalid-error"></textarea>
<small id="ta-invalid-error" class="input-hint p-error">Add a reason so your sanchalak can plan the seva.</small>`,
    ...examples(
      'TextareaInvalid',
      `<>
      <label htmlFor="ta-invalid">Reason for leave</label>
      <BapsTextarea id="ta-invalid" rows={4} invalid aria-describedby="ta-invalid-error" />
      <small id="ta-invalid-error" className="input-hint p-error">Add a reason so your sanchalak can plan the seva.</small>
    </>`,
    ),
  },
  TextareaDisabled: {
    primeng: `<label for="ta-disabled">Shibir feedback</label>
<textarea id="ta-disabled" bapsTextarea rows="4" [disabled]="true">Submitted on 12 January. Edits are closed.</textarea>`,
    ...examples(
      'TextareaDisabled',
      `<>
      <label htmlFor="ta-disabled">Shibir feedback</label>
      <BapsTextarea id="ta-disabled" rows={4} disabled defaultValue="Submitted on 12 January. Edits are closed." />
    </>`,
    ),
  },
  TextareaResizable: {
    primeng: `<label for="ta-resizable">Your prasang</label>
<textarea id="ta-resizable" bapsTextarea [resizable]="true" rows="4" placeholder="Share a moment from the mandir"></textarea>`,
    ...examples(
      'TextareaResizable',
      `<>
      <label htmlFor="ta-resizable">Your prasang</label>
      <BapsTextarea id="ta-resizable" resizable rows={4} placeholder="Share a moment from the mandir" />
    </>`,
    ),
  },
  SamparkTextarea: {
    primeng: `<baps-floatlabel brand="sampark"><textarea id="sampark-notes" bapsTextarea></textarea><label for="sampark-notes">Notes</label></baps-floatlabel>`,
    ...examples(
      'SamparkTextarea',
      `<BapsFloatLabel brand="sampark">
      <BapsTextarea id="sampark-notes" rows={4} />
      <label htmlFor="sampark-notes">Notes</label>
    </BapsFloatLabel>`,
    ),
  },
  Dropdowns: {
    primeng: `<baps-select [options]="cities" optionLabel="label" optionValue="value" placeholder="Select city" [(ngModel)]="city" />
<baps-multi-select [options]="cities" optionLabel="label" optionValue="value" placeholder="Select cities" display="chip" [(ngModel)]="selectedCities" />
<baps-datepicker [showIcon]="true" placeholder="Select date" [(ngModel)]="date" />
<baps-select [options]="cities" optionLabel="label" optionValue="value" [disabled]="true" />`,
    react: `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export function Dropdowns() {
  const [city, setCity] = useState<string | null>(null);
  const [cities, setCities] = useState<readonly string[]>([]);
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 560 }}>
      <div className="field">
        <label id="city-label">Default dropdown</label>
        <BapsSelect ariaLabelledBy="city-label" options={CITIES} value={city} onValueChange={(v) => setCity(v)} placeholder="Select city" />
      </div>
      <div className="field">
        <label id="cities-label">MultiSelect</label>
        <BapsMultiSelect ariaLabelledBy="cities-label" options={CITIES} value={cities} onValueChange={(v) => setCities(v)} placeholder="Select cities" display="chip" />
      </div>
      <div className="field">
        <label id="date-label">DatePicker</label>
        <BapsDatepicker ariaLabelledBy="date-label" value={date} onValueChange={(v) => setDate(v)} showIcon placeholder="Select date" />
      </div>
      <div className="field">
        <label id="disabled-label">Disabled dropdown</label>
        <BapsSelect ariaLabelledBy="disabled-label" options={CITIES} defaultValue="NY" disabled />
      </div>
    </div>
  );
}`,
    next: `'use client';

${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export default function Dropdowns() {
  const [city, setCity] = useState<string | null>(null);
  const [cities, setCities] = useState<readonly string[]>([]);
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 560 }}>
      <div className="field">
        <label id="city-label">Default dropdown</label>
        <BapsSelect ariaLabelledBy="city-label" options={CITIES} value={city} onValueChange={(v) => setCity(v)} placeholder="Select city" />
      </div>
      <div className="field">
        <label id="cities-label">MultiSelect</label>
        <BapsMultiSelect ariaLabelledBy="cities-label" options={CITIES} value={cities} onValueChange={(v) => setCities(v)} placeholder="Select cities" display="chip" />
      </div>
      <div className="field">
        <label id="date-label">DatePicker</label>
        <BapsDatepicker ariaLabelledBy="date-label" value={date} onValueChange={(v) => setDate(v)} showIcon placeholder="Select date" />
      </div>
      <div className="field">
        <label id="disabled-label">Disabled dropdown</label>
        <BapsSelect ariaLabelledBy="disabled-label" options={CITIES} defaultValue="NY" disabled />
      </div>
    </div>
  );
}`,
  },
  SamparkDropdowns: {
    primeng: `<div class="baps-ds-sampark">
  <baps-select brand="sampark" [options]="cities" optionLabel="label" optionValue="value" placeholder="Select city" [(ngModel)]="city" />
  <baps-multi-select brand="sampark" [options]="cities" optionLabel="label" optionValue="value" placeholder="Select cities" display="chip" [(ngModel)]="selectedCities" />
  <baps-datepicker brand="sampark" [showIcon]="true" placeholder="Select date" [(ngModel)]="date" />
  <baps-select brand="sampark" [options]="cities" optionLabel="label" optionValue="value" [disabled]="true" />
  <baps-select brand="sampark" styleClass="p-inputtext-warning" [options]="cities" optionLabel="label" optionValue="value" [(ngModel)]="warningCity" />
  <baps-select brand="sampark" [invalid]="true" [options]="cities" optionLabel="label" optionValue="value" placeholder="Required" [(ngModel)]="invalidCity" />
</div>`,
    react: `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export function SamparkDropdowns() {
  const [city, setCity] = useState<string | null>(null);
  const [cities, setCities] = useState<readonly string[]>([]);
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 560 }}>
      <div className="field">
        <label id="city-label">Default dropdown</label>
        <BapsSelect brand="sampark" ariaLabelledBy="city-label" options={CITIES} value={city} onValueChange={(v) => setCity(v)} placeholder="Select city" />
      </div>
      <div className="field">
        <label id="cities-label">MultiSelect</label>
        <BapsMultiSelect brand="sampark" ariaLabelledBy="cities-label" options={CITIES} value={cities} onValueChange={(v) => setCities(v)} placeholder="Select cities" display="chip" />
      </div>
      <div className="field">
        <label id="date-label">DatePicker</label>
        <BapsDatepicker brand="sampark" ariaLabelledBy="date-label" value={date} onValueChange={(v) => setDate(v)} showIcon placeholder="Select date" />
      </div>
      <div className="field">
        <label id="disabled-label">Disabled dropdown</label>
        <BapsSelect brand="sampark" ariaLabelledBy="disabled-label" options={CITIES} defaultValue="NY" disabled />
      </div>
    </div>
  );
}`,
    next: `'use client';

${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export default function SamparkDropdowns() {
  const [city, setCity] = useState<string | null>(null);
  const [cities, setCities] = useState<readonly string[]>([]);
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 560 }}>
      <div className="field">
        <label id="city-label">Default dropdown</label>
        <BapsSelect brand="sampark" ariaLabelledBy="city-label" options={CITIES} value={city} onValueChange={(v) => setCity(v)} placeholder="Select city" />
      </div>
      <div className="field">
        <label id="cities-label">MultiSelect</label>
        <BapsMultiSelect brand="sampark" ariaLabelledBy="cities-label" options={CITIES} value={cities} onValueChange={(v) => setCities(v)} placeholder="Select cities" display="chip" />
      </div>
      <div className="field">
        <label id="date-label">DatePicker</label>
        <BapsDatepicker brand="sampark" ariaLabelledBy="date-label" value={date} onValueChange={(v) => setDate(v)} showIcon placeholder="Select date" />
      </div>
      <div className="field">
        <label id="disabled-label">Disabled dropdown</label>
        <BapsSelect brand="sampark" ariaLabelledBy="disabled-label" options={CITIES} defaultValue="NY" disabled />
      </div>
    </div>
  );
}`,
  },
  SamparkDropdownSizes: {
    primeng: `<div class="baps-ds-sampark">
  <baps-select brand="sampark" size="small" [options]="cities" optionLabel="label" optionValue="value" placeholder="Small (28px)" />
  <baps-select brand="sampark" [options]="cities" optionLabel="label" optionValue="value" placeholder="Default (32px)" />
  <baps-select brand="sampark" size="large" [options]="cities" optionLabel="label" optionValue="value" placeholder="Large (40px)" />
</div>`,
    react: `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export function SamparkDropdownSizes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      <BapsSelect brand="sampark" size="small" ariaLabel="City, small" options={CITIES} placeholder="Small (28px)" />
      <BapsSelect brand="sampark" ariaLabel="City, default" options={CITIES} placeholder="Default (32px)" />
      <BapsSelect brand="sampark" size="large" ariaLabel="City, large" options={CITIES} placeholder="Large (40px)" />
    </div>
  );
}`,
    next: `'use client';

${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsDatepicker, BapsMultiSelect, BapsSelect } from '@org/ui-kit-react';

const CITIES = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];

export default function SamparkDropdownSizes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      <BapsSelect brand="sampark" size="small" ariaLabel="City, small" options={CITIES} placeholder="Small (28px)" />
      <BapsSelect brand="sampark" ariaLabel="City, default" options={CITIES} placeholder="Default (32px)" />
      <BapsSelect brand="sampark" size="large" ariaLabel="City, large" options={CITIES} placeholder="Large (40px)" />
    </div>
  );
}`,
  },
};
