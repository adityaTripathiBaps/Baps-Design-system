/**
 * Framework snippets for the ColorPicker docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-color-picker yet.
 *
 * Route B: no Custom tab. PrimeNG builds the hue and saturation panes and
 * drives them with pointer handlers at runtime; static markup would be two
 * empty boxes.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const colorPickerSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<label for="brand-colour">Colour</label>
<baps-color-picker inputId="brand-colour" format="hex" [(ngModel)]="color" />`,
  },
  Basic: {
    primeng: `<label for="brand-colour">Colour</label>
<baps-color-picker inputId="brand-colour" [(ngModel)]="color" />`,
  },
  Inline: {
    primeng: `<baps-color-picker [inline]="true" [(ngModel)]="color" />`,
  },
  Format: {
    primeng: `<!-- hex = '#6466f1'; rgb = { r: 100, g: 102, b: 241 }; hsb = { h: 239, s: 59, b: 95 } -->
<baps-color-picker format="hex" [(ngModel)]="hex" />
<baps-color-picker format="rgb" [(ngModel)]="rgb" />
<baps-color-picker format="hsb" [(ngModel)]="hsb" />`,
  },
  Disabled: {
    primeng: `<baps-color-picker [(ngModel)]="color" [disabled]="true" />`,
  },
  ReactiveForm: {
    primeng: `<!-- color = new FormControl<string | null>(null, Validators.required) -->
<baps-color-picker [formControl]="color" defaultColor="ff0000" />`,
  },
};
