import { AfterViewInit, Component, ElementRef, Input, OnChanges, inject } from '@angular/core';
import { ButtonGroup } from 'primeng/buttongroup';

/**
 * baps-button-group — joins `baps-button`s into one bar (shared edges, outer
 * corners only). Wraps PrimeNG ButtonGroup (primeng.dev/button#buttongroup),
 * which renders `role="group"`.
 *
 * PrimeNG squares the inner corners by counting `p-button` siblings; here the
 * siblings are `baps-button` hosts, so the kit's button-group partial repeats
 * those rules for them. Each button keeps its own brand, size and severity.
 *
 * A selected segment (Untitled "Current=True") is [pressed]="true" on its
 * baps-button: aria-pressed on the native button, styled by the partial.
 */
@Component({
  selector: 'baps-button-group, baps-buttongroup',
  imports: [ButtonGroup],
  template: `<p-buttongroup><ng-content /></p-buttongroup>`,
})
export class BapsButtonGroup implements AfterViewInit, OnChanges {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /**
   * Names the group, e.g. "Calendar view". Give one when the buttons are a
   * set of options. Written onto PrimeNG's inner role="group" span, which
   * has no input or pass-through of its own; on the host it would name an
   * element with no role.
   */
  @Input() ariaLabel?: string;

  ngAfterViewInit(): void {
    this.syncLabel();
  }

  ngOnChanges(): void {
    this.syncLabel();
  }

  private syncLabel(): void {
    const group = this.host.nativeElement.querySelector('.p-buttongroup');
    if (!group) return;
    if (this.ariaLabel) group.setAttribute('aria-label', this.ariaLabel);
    else group.removeAttribute('aria-label');
  }
}
