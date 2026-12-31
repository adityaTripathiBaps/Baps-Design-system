import { Component, ContentChildren, ElementRef, EventEmitter, Input, Output, QueryList, afterEveryRender, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule, TreeDragDropService, TreeNode } from 'primeng/api';
import { Tree } from 'primeng/tree';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-tree — a nested list that expands, selects (single, multiple,
 * checkbox), filters and drags. Wraps PrimeNG Tree (primeng.dev/tree).
 *
 * Node templates are chosen by each node's `type`: write
 * `<ng-template pTemplate="centre" let-node>` (any name, plus `default`),
 * and `header` / `footer` / `empty` / icon templates, inside the tag; each is
 * handed to PrimeNG under the same type. The inner p-tree keeps the
 * `bapsTree` attribute `_tree.scss` keys on, so TreeSelect's overlay tree is
 * never touched.
 *
 * Defaults are PrimeNG's own (primeng-tree.mjs).
 */
@Component({
  selector: 'baps-tree',
  imports: [Tree, SharedModule, NgTemplateOutlet],
  // p-tree reads TreeDragDropService.dragStart$ as soon as draggableNodes or
  // droppableNodes is on, and PrimeNG does not provide it in root.
  providers: [TreeDragDropService],
  template: `
    <p-tree
      bapsTree
      [class.baps-sampark]="brand === 'sampark'"
      [value]="value"
      [selectionMode]="selectionMode"
      [selection]="selection"
      [metaKeySelection]="metaKeySelection"
      [propagateSelectionUp]="propagateSelectionUp"
      [propagateSelectionDown]="propagateSelectionDown"
      [filter]="filter!"
      [filterBy]="filterBy"
      [filterMode]="filterMode"
      [filterPlaceholder]="filterPlaceholder!"
      [filterLocale]="filterLocale!"
      [filterInputAutoFocus]="filterInputAutoFocus"
      [draggableNodes]="draggableNodes!"
      [droppableNodes]="droppableNodes!"
      [draggableScope]="draggableScope"
      [droppableScope]="droppableScope"
      [validateDrop]="validateDrop!"
      [loading]="loading!"
      [loadingIcon]="loadingIcon!"
      [loadingMode]="loadingMode"
      [lazy]="lazy"
      [scrollHeight]="scrollHeight!"
      [virtualScroll]="virtualScroll!"
      [virtualScrollItemSize]="virtualScrollItemSize!"
      [indentation]="indentation"
      [emptyMessage]="emptyMessage"
      [highlightOnSelect]="highlightOnSelect"
      [ariaLabel]="ariaLabel!"
      [ariaLabelledBy]="ariaLabelledBy!"
      [togglerAriaLabel]="togglerAriaLabel!"
      [styleClass]="styleClass!"
      (selectionChange)="onSelection($event)"
      (onNodeSelect)="nodeSelect.emit($event)"
      (onNodeUnselect)="nodeUnselect.emit($event)"
      (onNodeExpand)="nodeExpand.emit($event)"
      (onNodeCollapse)="nodeCollapse.emit($event)"
      (onNodeDoubleClick)="nodeDoubleClick.emit($event)"
      (onNodeDrop)="nodeDrop.emit($event)"
      (onLazyLoad)="lazyLoad.emit($event)"
      (onFilter)="filtered.emit($event)"
    >
      @for (t of templates?.toArray() ?? []; track t) {
        <ng-template [pTemplate]="t.getType()" let-implicit let-partialSelected="partialSelected" let-class="class">
          <ng-container *ngTemplateOutlet="t.template; context: { $implicit: implicit, partialSelected: partialSelected, class: class }" />
        </ng-template>
      }
    </p-tree>
  `,
  host: { style: 'display: block' },
})
export class BapsTree {
  /**
   * PrimeNG draws two mouse-only controls in every node, both tabindex -1 and
   * unnamed: the expand toggle button and, in checkbox mode, a p-checkbox.
   * The treeitem around them already carries the label, aria-expanded and
   * aria-checked, and owns the keyboard. axe flagged them (`button-name`,
   * `label`, both critical), so they are hidden from assistive technology.
   * Pass Through cannot do it: p-treeNode hands `[pt]="pt"` (the signal, not
   * its value) to child nodes, so from the second level down the pt resolves
   * to a function and is dropped (primeng 21.1.3, primeng-tree.mjs). Nodes
   * render as they expand, hence after every render.
   * ponytail: DOM patch; swap for nodeToggleButton / pcNodeCheckbox pt once PrimeNG forwards pt() to child nodes.
   */
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  constructor() {
    afterEveryRender(() => {
      this.host.nativeElement
        .querySelectorAll('.p-tree-node-toggle-button:not([aria-hidden]), .p-tree-node-checkbox input:not([aria-hidden])')
        .forEach((el) => el.setAttribute('aria-hidden', 'true'));
    });
  }
  /** TreeNode[]: key, label, icon, children, expanded, type, data, leaf. */
  @Input() value: TreeNode[] = [];
  @Input() selectionMode?: 'single' | 'multiple' | 'checkbox' | null;
  /** Two-way bindable: `[(selection)]`. */
  @Input() selection: any = null;
  @Input() metaKeySelection = false;
  @Input() propagateSelectionUp = true;
  @Input() propagateSelectionDown = true;
  /** Adds a search box. */
  @Input() filter?: boolean;
  @Input() filterBy = 'label';
  /** lenient keeps a matching node's parents and children; strict only the path. */
  @Input() filterMode: 'lenient' | 'strict' = 'lenient';
  @Input() filterPlaceholder?: string;
  @Input() filterLocale?: string;
  @Input() filterInputAutoFocus = false;
  @Input() draggableNodes?: boolean;
  @Input() droppableNodes?: boolean;
  @Input() draggableScope: any;
  @Input() droppableScope: any;
  @Input() validateDrop?: boolean;
  @Input() loading?: boolean;
  @Input() loadingIcon?: string;
  @Input() loadingMode: 'mask' | 'icon' = 'mask';
  @Input() lazy = false;
  @Input() scrollHeight?: string;
  @Input() virtualScroll?: boolean;
  @Input() virtualScrollItemSize?: number;
  /** Indent per level, rem. */
  @Input() indentation = 1.5;
  @Input() emptyMessage = '';
  @Input() highlightOnSelect = false;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() togglerAriaLabel?: string;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly selectionChange = new EventEmitter<any>();
  @Output() readonly nodeSelect = new EventEmitter<any>();
  @Output() readonly nodeUnselect = new EventEmitter<any>();
  @Output() readonly nodeExpand = new EventEmitter<any>();
  @Output() readonly nodeCollapse = new EventEmitter<any>();
  @Output() readonly nodeDoubleClick = new EventEmitter<any>();
  @Output() readonly nodeDrop = new EventEmitter<any>();
  @Output() readonly lazyLoad = new EventEmitter<any>();
  @Output() readonly filtered = new EventEmitter<any>();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  protected onSelection(v: any): void {
    this.selection = v;
    this.selectionChange.emit(v);
  }
}
