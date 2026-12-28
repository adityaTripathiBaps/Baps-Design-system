import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewEncapsulation,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primeng/tabs';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';

/** One tab of a multi-file snippet. */
export interface BapsCodeSnippetFile {
  /** Tab label, e.g. "sabha.service.ts" or "React". */
  name: string;
  code: string;
}

/** light follows the page scheme; dark is always the dark scheme. */
export type BapsCodeSnippetTheme = 'light' | 'dark';

let nextId = 0;

/**
 * baps-code-snippet — a block of code to read and copy, after Untitled UI
 * "Code snippets": line numbers, a copy button, show more / less, tabs for
 * several files, light and dark. Plain monospace text: no syntax colouring
 * and no highlighter dependency.
 *
 *   <baps-code-snippet [code]="snippet" [maxLines]="8" />
 *   <baps-code-snippet [files]="[{ name: 'app.ts', code: a }, { name: 'app.html', code: b }]" />
 *
 * Copy writes the active file to the clipboard, swaps the icon to a tick and
 * says "Copied" through a polite live region. The code region is focusable so
 * a keyboard can scroll long lines. theme="dark" puts .baps-dark on the host,
 * so the kit's dark scheme (tokens, the copy button, the tabs) applies inside.
 * Styles: ../../styles/components/code-snippet/_code-snippet.scss.
 */
@Component({
  selector: 'baps-code-snippet',
  imports: [BapsButton, NgTemplateOutlet, Tabs, TabList, Tab, TabPanels, TabPanel],
  template: `
    @if (files && files.length > 1) {
      <p-tabs [value]="active()" (valueChange)="select($event)">
        <p-tablist>
          @for (file of files; track $index) {
            <p-tab [value]="$index">{{ file.name }}</p-tab>
          }
        </p-tablist>
        <p-tabpanels>
          @for (file of files; track $index) {
            <p-tabpanel [value]="$index">
              <ng-container *ngTemplateOutlet="body; context: { $implicit: file.code, label: file.name, index: $index }" />
            </p-tabpanel>
          }
        </p-tabpanels>
      </p-tabs>
    } @else {
      <ng-container *ngTemplateOutlet="body; context: { $implicit: currentCode, label: files?.[0]?.name, index: 0 }" />
    }

    <ng-template #body let-code let-label="label" let-index="index">
      <div class="baps-code-snippet__body">
        <pre
          class="baps-code-snippet__pre"
          role="region"
          tabindex="0"
          [id]="baseId + '-' + index"
          [attr.aria-label]="ariaLabel || label || 'Code'"
        ><code class="baps-code-snippet__code">@for (line of linesOf(code); track $index) {<span class="baps-code-snippet__line">{{ line }}</span>}</code></pre>
        @if (copyable) {
          <baps-button
            class="baps-code-snippet__copy"
            [icon]="justCopied() ? 'check' : 'copy'"
            severity="secondary"
            size="small"
            [text]="true"
            [ariaLabel]="justCopied() ? 'Copied' : copyLabel"
            [brand]="brand"
            (click)="copy()"
          />
        }
      </div>
      @if (collapsible(code)) {
        <div class="baps-code-snippet__toggle">
          <baps-button
            [label]="expanded() ? 'Show less' : 'Show more'"
            [icon]="expanded() ? 'angle-up' : 'angle-down'"
            iconPos="right"
            severity="secondary"
            size="small"
            [text]="true"
            [brand]="brand"
            (click)="expanded.set(!expanded())"
          />
        </div>
      }
    </ng-template>
    <span class="baps-code-snippet__status" aria-live="polite">{{ justCopied() ? 'Copied' : '' }}</span>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/code-snippet/_code-snippet.scss'],
  host: {
    '[class.baps-code-snippet--dark]': "theme === 'dark'",
    '[class.baps-dark]': "theme === 'dark'",
    '[class.baps-code-snippet--plain]': '!lineNumbers',
    '[class.baps-code-snippet--collapsed]': 'maxLines && !expanded()',
    '[style.--baps-code-snippet-max-lines]': 'maxLines ?? null',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsCodeSnippet implements OnDestroy {
  /** The code, for a single block. Ignored when files has two or more entries. */
  @Input() code = '';
  /** Several files or languages, one tab each. */
  @Input() files?: BapsCodeSnippetFile[];
  /** Numbered gutter. Numbers are CSS counters: never copied, never read out. */
  @Input() lineNumbers = true;
  /** The copy button. */
  @Input() copyable = true;
  /** Accessible name of the copy button. */
  @Input() copyLabel = 'Copy code';
  /** Collapse to this many lines behind a Show more button. Unset shows everything. */
  @Input() maxLines?: number;
  @Input() theme: BapsCodeSnippetTheme = 'light';
  /** Name of the code region; defaults to the file name, then "Code". */
  @Input() ariaLabel?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The text that reached the clipboard. */
  @Output() readonly copied = new EventEmitter<string>();

  readonly active = signal(0);
  readonly expanded = signal(false);
  readonly justCopied = signal(false);
  readonly baseId = `baps-code-snippet-${nextId++}`;
  private resetTimer?: ReturnType<typeof setTimeout>;

  get currentCode(): string {
    return this.files?.[this.active()]?.code ?? this.files?.[0]?.code ?? this.code;
  }

  linesOf(code: string | undefined): string[] {
    return (code ?? '').replace(/\n$/, '').split('\n');
  }

  collapsible(code: string | undefined): boolean {
    return !!this.maxLines && this.linesOf(code).length > this.maxLines;
  }

  select(value: string | number | undefined): void {
    this.active.set(Number(value ?? 0));
  }

  async copy(): Promise<void> {
    const text = this.currentCode;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // No clipboard (insecure context or denied): nothing to announce.
    }
    this.justCopied.set(true);
    this.copied.emit(text);
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.justCopied.set(false), 2000);
  }

  ngOnDestroy(): void {
    clearTimeout(this.resetTimer);
  }
}
