/**
 * Framework snippets for the Drawer docs page.
 *
 * ## How it maps
 *
 * The Angular `baps-drawer` component wraps PrimeNG's `p-drawer`.
 *
 * In React, you build the raw DOM structure that the design system CSS expects.
 * No PrimeReact is used. You conditionally render the drawer and mask, and
 * apply the `.p-drawer` classes.
 */
/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };
const SETUP = setupFor('drawer', true);

const EXAMPLE_REACT = `import { useState } from 'react';
import { BapsButton, BapsDrawer } from '@org/ui-kit-react';

export function VolunteerDetails() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={() => setOpen(true)}>
        View Nilesh Patel
      </BapsButton>
      <BapsDrawer
        visible={open}
        onVisibleChange={setOpen}
        header="Volunteer details"
        position="right"
        footer={
          <>
            <BapsButton severity="secondary" outlined size="small" onClick={() => setOpen(false)}>
              Remove
            </BapsButton>
            <BapsButton size="small" onClick={() => setOpen(false)}>
              Change shift
            </BapsButton>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>
          <strong>Nilesh Patel</strong>
          <span>Parking seva · Diwali, 8 November</span>
          <span>Shift starts 4:00 PM at Gate 2.</span>
        </div>
      </BapsDrawer>
    </>
  );
}`;

export const drawerSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<baps-button label="View Nilesh Patel" severity="secondary" [outlined]="true" (click)="visible = true" />

<baps-drawer [(visible)]="visible" header="Volunteer details" position="right" appendTo="body">
  <div style="display: flex; flex-direction: column; gap: var(--space-3); font-size: var(--font-size-sm); line-height: var(--font-line-height-normal)">
    <strong>Nilesh Patel</strong>
    <span>Parking seva · Diwali, 8 November</span>
    <span>Shift starts 4:00 PM at Gate 2.</span>
  </div>

  <div drawer-footer style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--space-2)">
    <baps-button label="Remove" severity="secondary" [outlined]="true" size="small" (click)="visible = false" />
    <baps-button label="Change shift" size="small" (click)="visible = false" />
  </div>
</baps-drawer>`,
    react: `${SETUP}

${EXAMPLE_REACT}`,
    next: `'use client';

${SETUP}

${EXAMPLE_REACT.replace('export function', 'export default function')}`,
  },
  Playground: {
    primeng: `<baps-button label="Open drawer" (click)="visible = true" />

<baps-drawer [(visible)]="visible" header="Filters" appendTo="body">
  <p style="margin: 0">A slide-in panel from the edge of the screen for contextual content.</p>
</baps-drawer>`,
    react: `${SETUP}

import { useState } from 'react';

export function Playground() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button className="baps-button baps-button--primary" onClick={() => setVisible(true)}>
        Open filters
      </button>

      {visible && (
        <div className="p-drawer-mask p-component-overlay p-component-overlay-enter" style={{ zIndex: 1100 }}>
          <div className="p-drawer p-component p-drawer-right p-drawer-enter baps-ds-sampark" role="complementary" style={{ width: '400px' }}>
            <div className="p-drawer-header">
              <span className="p-drawer-title">Filters</span>
              <div className="baps-drawer__actions">
                <button className="baps-button baps-button--ghost-secondary baps-button--s" onClick={() => setVisible(false)}>Clear all</button>
                <button className="baps-button baps-button--primary baps-button--s" onClick={() => setVisible(false)}>Apply</button>
              </div>
              <button className="p-drawer-close p-link" type="button" onClick={() => setVisible(false)}>
                <span className="p-drawer-close-icon pi pi-times"></span>
              </button>
            </div>
            <div className="p-drawer-content">
              {/* Drawer content goes here */}
              <label><input type="checkbox" /> Family</label>
            </div>
            <div className="p-drawer-footer">
              Showing 24 of 180 results
            </div>
          </div>
        </div>
      )}
    </>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': the drawer's open state, the Escape handler and the focus
   trap are all browser-side, so whichever component owns the visible flag
   cannot be a server component. */
import { useState } from 'react';

export default function Playground() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button className="baps-button baps-button--primary" onClick={() => setVisible(true)}>
        Open filters
      </button>

      {visible && (
        <div className="p-drawer-mask p-component-overlay p-component-overlay-enter" style={{ zIndex: 1100 }}>
          <div className="p-drawer p-component p-drawer-right p-drawer-enter baps-ds-sampark" role="complementary" style={{ width: '400px' }}>
            <div className="p-drawer-header">
              <span className="p-drawer-title">Filters</span>
              <div className="baps-drawer__actions">
                <button className="baps-button baps-button--ghost-secondary baps-button--s" onClick={() => setVisible(false)}>Clear all</button>
                <button className="baps-button baps-button--primary baps-button--s" onClick={() => setVisible(false)}>Apply</button>
              </div>
              <button className="p-drawer-close p-link" type="button" onClick={() => setVisible(false)}>
                <span className="p-drawer-close-icon pi pi-times"></span>
              </button>
            </div>
            <div className="p-drawer-content">
              {/* Drawer content goes here */}
              <label><input type="checkbox" /> Family</label>
            </div>
            <div className="p-drawer-footer">
              Showing 24 of 180 results
            </div>
          </div>
        </div>
      )}
    </>
  );
}`,
  },
  Open: {
    primeng: `<baps-button label="Open drawer" (click)="visible = true" />

<baps-drawer [(visible)]="visible" header="Filters" appendTo="body">
  <p style="margin: 0">A slide-in panel from the edge of the screen for contextual content.</p>
</baps-drawer>`,
    react: `${SETUP}

export function Open() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '400px', height: '400px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Header</span>
      </div>
      <div className="p-drawer-content">Content</div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function Open() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '400px', height: '400px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Header</span>
      </div>
      <div className="p-drawer-content">Content</div>
    </div>
  );
}`,
  },
  FilterPanel: {
    primeng: `<!-- In the component: visible = false; open = ['location', 'duration', 'progress'];
     locations = [{ name: 'Robbinsvile' }, { name: 'Edison' }, { name: 'Parsippany' }];
     location = [{ name: 'Robbinsvile' }]; period = 'custom';
     from = new Date(2025, 5, 5); to = new Date(2025, 10, 30); progress = [25, 75]; -->
<baps-button label="Open filters" (click)="visible = true">
  <baps-icon name="filter" size="sm" />
</baps-button>

<baps-drawer [(visible)]="visible" header="Filters" width="max(31.25rem, 26.05vw)" appendTo="body">
  <div drawer-actions>
    <baps-button label="Clear all" severity="secondary" [outlined]="true" />
    <baps-button label="Apply" />
  </div>

  <baps-accordion [multiple]="true" [value]="open">
    <baps-accordion-panel value="location" label="Location" [count]="location.length" [clearable]="true" (clear)="location = []" [divider]="false">
      <baps-multi-select
        display="chip" optionLabel="name"
        placeholder="Select location" [options]="locations" [(ngModel)]="location"
      ></baps-multi-select>
    </baps-accordion-panel>

    <baps-accordion-panel value="duration" label="Duration" [count]="1">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="duration" radioValue="week" label="Last week" [(ngModel)]="period" /></div>
        <div class="baps-accordion-cell"><baps-radio name="duration" radioValue="month" label="Last month" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="duration" radioValue="quarter" label="Last quarter" [(ngModel)]="period" /></div>
        <div class="baps-accordion-cell"><baps-radio name="duration" radioValue="6month" label="Last 6 months" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="duration" radioValue="custom" label="Custom date range" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-daterange">
        <baps-datepicker dateFormat="dd M, yy" [showIcon]="true" iconDisplay="input" ariaLabel="From date" [(ngModel)]="from"></baps-datepicker>
        <span aria-hidden="true">-</span>
        <baps-datepicker dateFormat="dd M, yy" [showIcon]="true" iconDisplay="input" ariaLabel="To date" [(ngModel)]="to"></baps-datepicker>
      </div>
    </baps-accordion-panel>

    <baps-accordion-panel value="progress" label="Sampark progress" [count]="1">
      <div class="baps-accordion-slider">
        <baps-slider [range]="true" [(ngModel)]="progress" ariaLabel="Sampark progress range" />
      </div>
      <div class="baps-accordion-range">
        <baps-input-group suffix="%">
          <input pInputText type="number" aria-label="Minimum progress" [(ngModel)]="progress[0]" />
        </baps-input-group>
        <span>To</span>
        <baps-input-group suffix="%">
          <input pInputText type="number" aria-label="Maximum progress" [(ngModel)]="progress[1]" />
        </baps-input-group>
      </div>
    </baps-accordion-panel>
  </baps-accordion>
</baps-drawer>`,
    react: `${SETUP}

export function FilterPanel() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '450px', height: '400px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Filters</span>
      </div>
      <div className="p-drawer-content">
        <label><input type="checkbox" /> Filter option</label>
      </div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function FilterPanel() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '450px', height: '400px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Filters</span>
      </div>
      <div className="p-drawer-content">
        <label><input type="checkbox" /> Filter option</label>
      </div>
    </div>
  );
}`,
  },
  // MyBKY filter panel, Figma node 25317:119681.
  MyBkyFilters: {
    primeng: `<!-- In the component: visible = false; open = ['scope', 'status'];
     scope = { global: false, event: false };
     status = { active: false, inactive: false, deprecated: false };
     count = (g: Record<string, boolean>) => Object.values(g).filter(Boolean).length; -->
<baps-drawer [(visible)]="visible" header="Filters" position="right" width="31.25rem" appendTo="body">
  <div drawer-actions>
    <baps-button label="Clear all" severity="secondary" [outlined]="true" (click)="clearAll()" />
    <baps-button label="Apply" [disabled]="count(scope) + count(status) === 0" (click)="apply()" />
  </div>

  <baps-accordion [multiple]="true" [value]="open">
    <baps-accordion-panel value="scope" label="Scope" [count]="count(scope)">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-checkbox label="Global" [(ngModel)]="scope.global" /></div>
        <div class="baps-accordion-cell"><baps-checkbox label="Event" [(ngModel)]="scope.event" /></div>
      </div>
    </baps-accordion-panel>

    <baps-accordion-panel value="status" label="Status" [count]="count(status)">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-checkbox label="Active" [(ngModel)]="status.active" /></div>
        <div class="baps-accordion-cell"><baps-checkbox label="Inactive" [(ngModel)]="status.inactive" /></div>
      </div>
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-checkbox label="Deprecated" [(ngModel)]="status.deprecated" /></div>
      </div>
    </baps-accordion-panel>
  </baps-accordion>
</baps-drawer>`,
  },

  Positions: {
    primeng: `<!-- In the component: open: '' | 'left' | 'right' | 'top' | 'bottom' = ''; -->
<div style="display: flex; gap: 0.5rem; flex-wrap: wrap">
  <baps-button label="Left" severity="secondary" [outlined]="true" (click)="open = 'left'" />
  <baps-button label="Right" severity="secondary" [outlined]="true" (click)="open = 'right'" />
  <baps-button label="Top" severity="secondary" [outlined]="true" (click)="open = 'top'" />
  <baps-button label="Bottom" severity="secondary" [outlined]="true" (click)="open = 'bottom'" />
</div>

<baps-drawer
  [visible]="open === 'left'"
  (visibleChange)="open = $event ? 'left' : ''"
  header="left drawer"
  position="left"
  appendTo="body"
>
  <p style="margin: 0">Position <code>left</code>.</p>
</baps-drawer>

<baps-drawer
  [visible]="open === 'right'"
  (visibleChange)="open = $event ? 'right' : ''"
  header="right drawer"
  position="right"
  appendTo="body"
>
  <p style="margin: 0">Position <code>right</code>.</p>
</baps-drawer>

<baps-drawer
  [visible]="open === 'top'"
  (visibleChange)="open = $event ? 'top' : ''"
  header="top drawer"
  position="top"
  appendTo="body"
>
  <p style="margin: 0">Position <code>top</code>.</p>
</baps-drawer>

<baps-drawer
  [visible]="open === 'bottom'"
  (visibleChange)="open = $event ? 'bottom' : ''"
  header="bottom drawer"
  position="bottom"
  appendTo="body"
>
  <p style="margin: 0">Position <code>bottom</code>.</p>
</baps-drawer>`,
    react: `${SETUP}

export function Positions() {
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <div className="p-drawer p-component p-drawer-left" style={{ position: 'relative', transform: 'none', width: '200px', height: '200px' }}>
        <div className="p-drawer-header"><span className="p-drawer-title">Left</span></div>
      </div>
      <div className="p-drawer p-component p-drawer-top" style={{ position: 'relative', transform: 'none', width: '200px', height: '200px' }}>
        <div className="p-drawer-header"><span className="p-drawer-title">Top</span></div>
      </div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function Positions() {
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <div className="p-drawer p-component p-drawer-left" style={{ position: 'relative', transform: 'none', width: '200px', height: '200px' }}>
        <div className="p-drawer-header"><span className="p-drawer-title">Left</span></div>
      </div>
      <div className="p-drawer p-component p-drawer-top" style={{ position: 'relative', transform: 'none', width: '200px', height: '200px' }}>
        <div className="p-drawer-header"><span className="p-drawer-title">Top</span></div>
      </div>
    </div>
  );
}`,
  },
  NonDismissible: {
    primeng: `<baps-button label="Open" (click)="visible = true" />

<baps-drawer
  [(visible)]="visible"
  header="Confirm selection"
  [closable]="false"
  [dismissible]="false"
  [closeOnEscape]="false"
  appendTo="body"
>
  <p style="margin: 0">The mask and the Escape key will not close this panel.</p>

  <div drawer-footer style="display: flex; justify-content: flex-end; gap: 0.5rem">
    <baps-button label="Cancel" severity="secondary" [text]="true" size="small" (click)="visible = false" />
    <baps-button label="Save" size="small" (click)="visible = false" />
  </div>
</baps-drawer>`,
    react: `${SETUP}

export function NonDismissible() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '400px', height: '200px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Required action</span>
        {/* No close button rendered */}
      </div>
      <div className="p-drawer-content">You must click accept or decline.</div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function NonDismissible() {
  return (
    <div className="p-drawer p-component p-drawer-right baps-ds-sampark" style={{ position: 'relative', transform: 'none', width: '400px', height: '200px' }}>
      <div className="p-drawer-header">
        <span className="p-drawer-title">Required action</span>
        {/* No close button rendered */}
      </div>
      <div className="p-drawer-content">You must click accept or decline.</div>
    </div>
  );
}`,
  },
  // Angular only: the sheet is a styleClass on the Angular drawer.
  SamparkBottomSheet: {
    primeng: `<baps-drawer [(visible)]="open" header="Tags" position="bottom" styleClass="baps-drawer-sheet" brand="sampark">
  …list…
  <div drawer-footer>
    <baps-button label="Clear all" severity="secondary" [outlined]="true" size="xlarge" />
    <baps-button label="Apply" size="xlarge" />
  </div>
</baps-drawer>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDrawer, BapsInputText, BapsToggleSwitch } from '@org/ui-kit-react';

const TAGS = [
  { label: 'Satsang', count: 8 },
  { label: 'Seva', count: 3 },
  { label: 'Shibir', count: 12 },
  { label: 'Sabha', count: 5 },
  { label: 'Utsav', count: 1 },
];

/* className="baps-drawer-sheet" on a bottom Sampark drawer: rounded top,
   drag handle, actions sharing the width. The handle is decoration; the sheet
   closes by scrim, Escape or the close button. */
export function TagSheet() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(['Seva']);

  return (
    <>
      <BapsButton brand="sampark" onClick={() => setOpen(true)}>Open sheet</BapsButton>
      <BapsDrawer
        visible={open}
        onVisibleChange={setOpen}
        header="Tags"
        position="bottom"
        className="baps-drawer-sheet"
        brand="sampark"
        footer={
          <>
            <BapsButton brand="sampark" severity="secondary" outlined size="xlarge" onClick={() => setOn([])}>
              Clear all
            </BapsButton>
            <BapsButton brand="sampark" size="xlarge" onClick={() => setOpen(false)}>
              Apply
            </BapsButton>
          </>
        }
      >
        <BapsInputText placeholder="Search" aria-label="Search tags" style={{ width: '100%' }} />
        {TAGS.map((tag) => (
          <label key={tag.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minHeight: '3.25rem' }}>
            <span style={{ flex: 1 }}>{tag.label}</span>
            <BapsToggleSwitch
              brand="sampark"
              toggleSize="sm"
              checked={on.includes(tag.label)}
              onChange={(e) =>
                setOn((prev) => (e.target.checked ? [...prev, tag.label] : prev.filter((t) => t !== tag.label)))
              }
            />
            <span>{tag.count}</span>
          </label>
        ))}
      </BapsDrawer>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsDrawer, BapsInputText, BapsToggleSwitch } from '@org/ui-kit-react';

const TAGS = [
  { label: 'Satsang', count: 8 },
  { label: 'Seva', count: 3 },
  { label: 'Shibir', count: 12 },
  { label: 'Sabha', count: 5 },
  { label: 'Utsav', count: 1 },
];

/* className="baps-drawer-sheet" on a bottom Sampark drawer: rounded top,
   drag handle, actions sharing the width. The handle is decoration; the sheet
   closes by scrim, Escape or the close button. */
export default function TagSheet() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(['Seva']);

  return (
    <>
      <BapsButton brand="sampark" onClick={() => setOpen(true)}>Open sheet</BapsButton>
      <BapsDrawer
        visible={open}
        onVisibleChange={setOpen}
        header="Tags"
        position="bottom"
        className="baps-drawer-sheet"
        brand="sampark"
        footer={
          <>
            <BapsButton brand="sampark" severity="secondary" outlined size="xlarge" onClick={() => setOn([])}>
              Clear all
            </BapsButton>
            <BapsButton brand="sampark" size="xlarge" onClick={() => setOpen(false)}>
              Apply
            </BapsButton>
          </>
        }
      >
        <BapsInputText placeholder="Search" aria-label="Search tags" style={{ width: '100%' }} />
        {TAGS.map((tag) => (
          <label key={tag.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minHeight: '3.25rem' }}>
            <span style={{ flex: 1 }}>{tag.label}</span>
            <BapsToggleSwitch
              brand="sampark"
              toggleSize="sm"
              checked={on.includes(tag.label)}
              onChange={(e) =>
                setOn((prev) => (e.target.checked ? [...prev, tag.label] : prev.filter((t) => t !== tag.label)))
              }
            />
            <span>{tag.count}</span>
          </label>
        ))}
      </BapsDrawer>
    </>
  );
}`,
  },
};
