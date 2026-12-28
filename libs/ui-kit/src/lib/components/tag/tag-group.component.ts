import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** none: plain tags · single: one chosen (radios) · multiple: any number (checkboxes). */
export type BapsTagSelectionMode = 'none' | 'single' | 'multiple';
export type BapsTagGroupSize = 'xs' | 's' | 'm' | 'l';

let nextTagGroupId = 0;

/**
 * baps-tag-group — a labelled row of baps-tag, after Untitled UI TagGroup.
 *
 *   <baps-tag-group label="Seva areas" selectionMode="multiple" [(selectedKeys)]="areas">
 *     <baps-tag tagKey="kitchen" value="Kitchen" [count]="12" />
 *     <baps-tag tagKey="parking" value="Parking" [count]="8" />
 *   </baps-tag-group>
 *
 * With a selectionMode each tag draws a checkbox and holds a real native
 * input under it: checkboxes for multiple, radios sharing one name for
 * single, so Space, Tab and arrow keys come from the browser. The row is a
 * group (radiogroup for single) named by the label. `removable` gives every
 * tag an X button that emits `tagRemove` with the tag's key; the group never
 * removes anything itself.
 */
@Component({
  selector: 'baps-tag-group',
  template: `
    @if (label) {
      <span class="baps-tag-group__label" [id]="labelId">{{ label }}</span>
    }
    <div
      class="baps-tag-group__list"
      [attr.role]="selectionMode === 'single' ? 'radiogroup' : 'group'"
      [attr.aria-labelledby]="label ? labelId : null"
      [attr.aria-label]="label ? null : (ariaLabel ?? null)"
    >
      <ng-content></ng-content>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/tag/_tag-select.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsTagGroup {
  /** Visible label above the row; also the row's accessible name. */
  @Input() label?: string;
  /** Accessible name when there is no visible label. */
  @Input() ariaLabel?: string;
  /** Size for every tag in the group. Unset: each tag keeps its own. */
  @Input() size?: BapsTagGroupSize;
  @Input() selectionMode: BapsTagSelectionMode = 'none';
  /** Keys (each tag's `tagKey`, else its `value`) that are selected. */
  @Input() selectedKeys: readonly string[] = [];
  /** An X on every tag that emits `tagRemove`. */
  @Input() removable = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() selectedKeysChange = new EventEmitter<string[]>();
  /** The key of the tag whose X was pressed. */
  @Output() tagRemove = new EventEmitter<string>();

  readonly labelId = `baps-tag-group-${nextTagGroupId++}`;
  /** Shared by the radios in single mode. */
  readonly name = `${this.labelId}-option`;

  isSelected(key: string): boolean {
    return this.selectedKeys.includes(key);
  }

  /** A tag's input changed: single replaces, multiple adds or removes. */
  setSelected(key: string, selected: boolean): void {
    const next =
      this.selectionMode === 'single'
        ? selected
          ? [key]
          : []
        : selected
          ? [...this.selectedKeys.filter((k) => k !== key), key]
          : this.selectedKeys.filter((k) => k !== key);
    this.selectedKeys = next;
    this.selectedKeysChange.emit(next);
  }
}
