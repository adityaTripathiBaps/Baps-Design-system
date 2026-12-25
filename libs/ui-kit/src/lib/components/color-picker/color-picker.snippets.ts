/**
 * Framework snippets for the ColorPicker docs page, keyed by story export name.
 *
 * React / Next: BapsColorPicker from @org/ui-kit-react, PrimeNG ColorPicker's
 * markup and behaviour, styled by color-picker.css. Controlled with
 * `value` + `onChange`; the value type follows `format`.
 *
 * Custom: the markup at rest, with the handles placed for #6466f1. The drag
 * on the square and the hue strip, and the popup, are yours to wire: the
 * handle offsets are 150px × saturation / brightness / hue, as in PrimeNG.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

/* ── React ──────────────────────────────────────────────────────────── */

const react = (body: string, state = `const [color, setColor] = useState('#6466f1');`) => `${setupFor('color-picker', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsColorPicker } from '@org/ui-kit-react';

export function Example() {
  ${state}
  return (
${body}
  );
}`;

const set = (reactSrc: string, primeng: string, custom: string): SnippetSet => ({
  react: reactSrc,
  next: `'use client';\n\n${reactSrc.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom,
  interactive: true,
});

/* ── Custom ─────────────────────────────────────────────────────────── */

/** The swatch; `attrs` adds attributes such as disabled. Your script sets its
    background-color to the value, as the panel's colours below. */
const swatch = (attrs = '', cls = '') => `<baps-color-picker>
  <div class="p-colorpicker p-component p-colorpicker-overlay">
    <input type="text" readonly${attrs} aria-label="Select a color"
           class="p-colorpicker-preview${cls}" />
  </div>
</baps-color-picker>`;

/* Placed for #6466f1, hsb(239, 59, 95): handle at 87px / 8px, hue handle at
   50px. The selector's background-color is the hue at full saturation and
   brightness, which your script writes alongside the offsets. */
const inlinePanel = `<baps-color-picker>
  <div class="p-colorpicker p-component">
    <div class="p-colorpicker-panel p-colorpicker-panel-inline">
      <div class="p-colorpicker-content">
        <div class="p-colorpicker-color-selector">
          <div class="p-colorpicker-color-background">
            <div class="p-colorpicker-color-handle" style="left: 87px; top: 8px"></div>
          </div>
        </div>
        <div class="p-colorpicker-hue">
          <div class="p-colorpicker-hue-handle" style="top: 50px"></div>
        </div>
      </div>
    </div>
  </div>
</baps-color-picker>`;

const custom = (markup: string) => markup;

/* ── Examples ───────────────────────────────────────────────────────── */

const basicReact = react(`    <>
      <label htmlFor="brand-colour">Colour</label>
      <BapsColorPicker inputId="brand-colour" value={color} onChange={setColor} />
    </>`);

const exampleReact = react(`    <div style={{ display: 'grid', gap: 'var(--space-1)', justifyItems: 'start' }}>
      <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
        <label htmlFor="calendar-colour">Calendar colour</label>
        <BapsColorPicker inputId="calendar-colour" value={color} onChange={setColor} />
      </div>
      <span>Used for every Yuva Sabha event on the calendar.</span>
    </div>`);

export const colorPickerSnippets: Record<string, SnippetSet> = {
  // The page's opening example: one event category's calendar colour.
  Example: {
    react: exampleReact,
    next: `'use client';\n\n${exampleReact.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<div style="display:grid; gap:var(--space-1); justify-items:start">
  <div style="display:flex; gap:var(--space-4); align-items:center">
    <label for="calendar-colour">Calendar colour</label>
    <baps-color-picker inputId="calendar-colour" [(ngModel)]="color" />
  </div>
  <span>Used for every Yuva Sabha event on the calendar.</span>
</div>`,
    interactive: true,
  },
  Playground: set(
    basicReact,
    `<label for="brand-colour">Colour</label>
<baps-color-picker inputId="brand-colour" format="hex" [(ngModel)]="color" />`,
    custom(`<label for="brand-colour">Colour</label>
${swatch(' id="brand-colour"')}`),
  ),
  Basic: set(
    basicReact,
    `<label for="brand-colour">Colour</label>
<baps-color-picker inputId="brand-colour" [(ngModel)]="color" />`,
    custom(`<label for="brand-colour">Colour</label>
${swatch(' id="brand-colour"')}`),
  ),
  Inline: set(
    react(`    <BapsColorPicker inline value={color} onChange={setColor} />`),
    `<baps-color-picker [inline]="true" [(ngModel)]="color" />`,
    custom(inlinePanel),
  ),
  Format: set(
    react(
      `    <>
      <BapsColorPicker format="hex" value={hex} onChange={setHex} />
      <BapsColorPicker format="rgb" value={rgb} onChange={setRgb} />
      <BapsColorPicker format="hsb" value={hsb} onChange={setHsb} />
    </>`,
      `const [hex, setHex] = useState('#6466f1');
  const [rgb, setRgb] = useState({ r: 100, g: 102, b: 241 });
  const [hsb, setHsb] = useState({ h: 239, s: 59, b: 95 });`,
    ),
    `<!-- hex = '#6466f1'; rgb = { r: 100, g: 102, b: 241 }; hsb = { h: 239, s: 59, b: 95 } -->
<baps-color-picker format="hex" [(ngModel)]="hex" />
<baps-color-picker format="rgb" [(ngModel)]="rgb" />
<baps-color-picker format="hsb" [(ngModel)]="hsb" />`,
    custom(`<!-- The format is the value your script stores; the markup is the same. -->
${swatch()}`),
  ),
  Disabled: set(
    react(`    <BapsColorPicker value={color} onChange={setColor} disabled />`),
    `<baps-color-picker [(ngModel)]="color" [disabled]="true" />`,
    custom(swatch(' disabled', ' p-disabled')),
  ),
  ReactiveForm: set(
    react(
      `    <>
      <BapsColorPicker value={color} onChange={setColor} defaultColor="ff0000" />
      <code>{color ?? 'null'}</code>
    </>`,
      `const [color, setColor] = useState<string | null>(null);`,
    ),
    `<!-- color = new FormControl<string | null>(null, Validators.required) -->
<baps-color-picker [formControl]="color" defaultColor="ff0000" />`,
    custom(`<!-- No value yet: your script paints the swatch with defaultColor. -->
${swatch()}`),
  ),
};
