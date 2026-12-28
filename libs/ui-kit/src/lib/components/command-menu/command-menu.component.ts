import {
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsDialog } from '../dialog/dialog.component';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.component';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';

/** Colour of a `dot` row's leading status dot. */
export type BapsCommandMenuDot = 'success' | 'grey' | 'warning' | 'error';

/**
 * One command. The leading part follows the fields that are set: `icon`
 * (a kit icon), `imageUrl` (a square 24px logo), `avatarUrl` / `avatarLabel`
 * (a 24px avatar) or `dot`.
 */
export interface BapsCommandMenuItem {
  id: string;
  label: string;
  /** Muted text after the label, or under it when stacked. */
  description?: string;
  /** Keys shown at the end, each in its own box, e.g. ['⌘', 'K']. Display only. */
  shortcutKeys?: string[];
  /** Two-line row: description under the label. Overrides the menu's `stacked`. */
  stacked?: boolean;
  icon?: BapsIconName;
  /** A square 24px picture, e.g. an app logo (Untitled integrations menu). */
  imageUrl?: string;
  avatarUrl?: string;
  /** Initials when there is no picture. */
  avatarLabel?: string;
  dot?: BapsCommandMenuDot;
  disabled?: boolean;
}

/** A titled group of commands. Groups with no match are hidden while filtering. */
export interface BapsCommandMenuSection {
  id: string;
  title?: string;
  items: BapsCommandMenuItem[];
}

/** Rows whose label contains `query`, case-insensitive; empty sections dropped. */
export function filterCommandSections(
  sections: readonly BapsCommandMenuSection[],
  query: string,
): BapsCommandMenuSection[] {
  const q = query.trim().toLowerCase();
  if (!q) return sections.filter((s) => s.items.length);
  return sections
    .map((s) => ({ ...s, items: s.items.filter((i) => i.label.toLowerCase().includes(q)) }))
    .filter((s) => s.items.length);
}

let nextCommandMenuId = 0;

/**
 * baps-command-menu — a ⌘K / Ctrl+K command palette: a search field over
 * grouped commands, filtered as you type.
 *
 * Untitled UI "Command menu" (examples Actions, Users, Users stacked,
 * Actions stacked, Empty state, Users menu, Integrations menu). Geometry and
 * type follow Untitled; colours are BAPS tokens
 * (../../styles/components/command-menu/_command-menu.scss).
 *
 * Opens in a baps-dialog (focus trap, Escape, focus return). With
 * `inline` it renders the panel in place, for a page that hosts it itself.
 *
 * The list is the WAI-ARIA combobox pattern: focus stays in the search field
 * and arrow keys move `aria-activedescendant` through `role="option"` rows,
 * grouped by `role="group"` sections. PrimeNG Listbox was measured first and
 * not used: it renders group headings as role="option" and always sets
 * aria-multiselectable="true", and the React port needs the same DOM.
 *
 * ## Usage
 *   <baps-command-menu [(visible)]="open" [sections]="sections"
 *     (selectionChange)="run($event)" />
 */
@Component({
  selector: 'baps-command-menu',
  imports: [NgTemplateOutlet, BapsDialog, BapsAvatar, BapsIcon, BapsFeaturedIcon],
  template: `
    @if (inline) {
      <ng-container *ngTemplateOutlet="panel" />
    } @else {
      <baps-dialog
        [visible]="visible"
        (visibleChange)="setVisible($event)"
        [ariaLabel]="ariaLabel"
        [width]="width"
        position="top"
        [dismissableMask]="true"
        [brand]="brand"
        styleClass="baps-command-menu-dialog"
        (shown)="focusInput()"
      >
        <ng-container *ngTemplateOutlet="panel" />
      </baps-dialog>
    }

    <ng-template #panel>
      <div
        class="baps-command-menu__panel"
        [class.baps-command-menu__panel--inline]="inline"
        [class.baps-command-menu__panel--preview]="!!previewTemplate"
      >
        <div class="baps-command-menu__search">
          <baps-icon class="baps-command-menu__search-icon" name="search-2" size="md" />
          <input
            #input
            class="baps-command-menu__input"
            type="text"
            role="combobox"
            autocomplete="off"
            aria-autocomplete="list"
            aria-expanded="true"
            [attr.aria-controls]="listId"
            [attr.aria-activedescendant]="activeItem ? optionId(activeItem) : null"
            [attr.aria-label]="placeholder"
            [placeholder]="placeholder"
            [value]="query"
            (input)="onQuery($any($event.target).value)"
            (keydown)="onKeydown($event)"
          />
        </div>
        <div class="baps-command-menu__body">
          <div class="baps-command-menu__list" role="listbox" [id]="listId" [attr.aria-label]="ariaLabel">
            @for (section of visibleSections; track section.id) {
              <div class="baps-command-menu__section" role="group" [attr.aria-labelledby]="section.title ? listId + '-' + section.id : null">
                @if (section.title) {
                  <div class="baps-command-menu__section-title" role="presentation" [id]="listId + '-' + section.id">{{ section.title }}</div>
                }
                @for (item of section.items; track item.id) {
                  <div
                    class="baps-command-menu__item"
                    role="option"
                    [id]="optionId(item)"
                    [class.is-active]="item === activeItem"
                    [class.baps-command-menu__item--stacked]="item.stacked ?? stacked"
                    [attr.aria-selected]="item === activeItem"
                    [attr.aria-disabled]="item.disabled ? true : null"
                    (mousemove)="hover(item)"
                    tabindex="-1"
                    (mousedown)="$event.preventDefault()"
                    (click)="select(item)"
                    (keydown.enter)="select(item)"
                  >
                    @if (item.icon) {
                      <baps-icon class="baps-command-menu__icon" [name]="item.icon" size="md" />
                    } @else if (item.imageUrl) {
                      <img class="baps-command-menu__image" [src]="item.imageUrl" alt="" />
                    } @else if (item.avatarUrl || item.avatarLabel) {
                      <baps-avatar class="baps-command-menu__avatar" size="xs" shape="circle" [brand]="brand" [image]="item.avatarUrl" [label]="item.avatarLabel" aria-hidden="true" />
                    } @else if (item.dot) {
                      <span class="baps-command-menu__dot baps-command-menu__dot--{{ item.dot }}" aria-hidden="true"></span>
                    }
                    <span class="baps-command-menu__text">
                      <span class="baps-command-menu__label">{{ item.label }}</span>
                      @if (item.description) {
                        <span class="baps-command-menu__description">{{ item.description }}</span>
                      }
                    </span>
                    @if (item.shortcutKeys?.length) {
                      <span class="baps-command-menu__keys">
                        @for (key of item.shortcutKeys; track $index) {
                          <kbd class="baps-command-menu__key">{{ key }}</kbd>
                        }
                      </span>
                    }
                  </div>
                }
              </div>
            }
          </div>
          @if (!visibleSections.length) {
            <div class="baps-command-menu__empty" role="status">
              <baps-featured-icon icon="search-2" severity="grey" size="md" [brand]="brand" />
              <span class="baps-command-menu__empty-title">{{ emptyTitle }}</span>
              <span class="baps-command-menu__empty-text">{{ emptyDescription }}</span>
            </div>
          }
          @if (previewTemplate && activeItem) {
            <div class="baps-command-menu__preview">
              <ng-container *ngTemplateOutlet="previewTemplate; context: { $implicit: activeItem }" />
            </div>
          }
        </div>
        @if (footer) {
          <div class="baps-command-menu__footer" aria-hidden="true">
            <span class="baps-command-menu__hint"><kbd class="baps-command-menu__key">↑</kbd><kbd class="baps-command-menu__key">↓</kbd> Navigate</span>
            <span class="baps-command-menu__hint"><kbd class="baps-command-menu__key">↵</kbd> Select</span>
            <span class="baps-command-menu__hint"><kbd class="baps-command-menu__key">Esc</kbd> Close</span>
          </div>
        }
      </div>
    </ng-template>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/command-menu/_command-menu.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsCommandMenu {
  @ViewChild('input') private readonly input?: ElementRef<HTMLInputElement>;
  /** `<ng-template #preview let-item>`: a pane beside the list for the active row. */
  @ContentChild('preview') protected previewTemplate?: TemplateRef<{ $implicit: BapsCommandMenuItem }>;

  @Input()
  set sections(value: BapsCommandMenuSection[]) {
    this._sections = value ?? [];
    this.refresh();
  }
  get sections(): BapsCommandMenuSection[] {
    return this._sections;
  }
  private _sections: BapsCommandMenuSection[] = [];

  /** Whether the dialog is open. Two-way bindable: `[(visible)]`. Opening clears the search. */
  @Input()
  set visible(value: boolean) {
    if (value && !this._visible) this.onQuery('');
    this._visible = value;
  }
  get visible(): boolean {
    return this._visible;
  }
  private _visible = false;
  @Output() readonly visibleChange = new EventEmitter<boolean>();
  /** The command picked with Enter or a click. The dialog closes after it. */
  @Output() readonly selectionChange = new EventEmitter<BapsCommandMenuItem>();

  /** Placeholder and accessible name of the search field. */
  @Input() placeholder = 'Search';
  /** Accessible name of the dialog and the list. */
  @Input() ariaLabel = 'Command menu';
  /** Two-line rows for every item that does not set `stacked`. */
  @Input() stacked = false;
  /** Keyboard hints under the list. */
  @Input() footer = true;
  @Input() emptyTitle = 'No results found';
  @Input() emptyDescription = 'Nothing matches your search. Try another word.';
  /** Render the panel in place instead of in a dialog. */
  @Input() inline = false;
  /** ⌘K (Mac) / Ctrl+K opens and closes the dialog. */
  @Input() shortcut = true;
  /** Dialog width. 640px (Untitled) is 40rem; no width token exists. */
  @Input() width = 'calc(var(--space-16) * 10)';
  @Input() brand: BapsBrand = injectBapsBrand();

  protected readonly listId = `baps-command-menu-${nextCommandMenuId++}`;
  protected query = '';
  protected visibleSections: BapsCommandMenuSection[] = [];
  protected activeItem?: BapsCommandMenuItem;

  protected optionId(item: BapsCommandMenuItem): string {
    return `${this.listId}-option-${item.id}`;
  }

  private get enabledItems(): BapsCommandMenuItem[] {
    return this.visibleSections.flatMap((s) => s.items).filter((i) => !i.disabled);
  }

  private refresh(): void {
    this.visibleSections = filterCommandSections(this._sections, this.query);
    this.activeItem = this.enabledItems[0];
  }

  protected onQuery(value: string): void {
    this.query = value;
    this.refresh();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const items = this.enabledItems;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!items.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const at = this.activeItem ? items.indexOf(this.activeItem) : -1;
      this.activeItem = items[(at + step + items.length) % items.length];
      const id = this.optionId(this.activeItem);
      this.input?.nativeElement.ownerDocument.getElementById(id)?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && this.activeItem) {
      event.preventDefault();
      this.select(this.activeItem);
    }
  }

  protected hover(item: BapsCommandMenuItem): void {
    if (!item.disabled) this.activeItem = item;
  }

  protected select(item: BapsCommandMenuItem): void {
    if (item.disabled) return;
    this.selectionChange.emit(item);
    if (!this.inline) this.setVisible(false);
  }

  protected setVisible(value: boolean): void {
    if (value === this.visible) return;
    this.visible = value;
    this.visibleChange.emit(value);
  }

  protected focusInput(): void {
    this.input?.nativeElement.focus();
  }

  @HostListener('document:keydown', ['$event'])
  protected onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.shortcut || this.inline) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.setVisible(!this.visible);
    }
  }
}
