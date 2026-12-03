import { Component, Input } from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { IftaLabel } from 'primeng/iftalabel';

/**
 * baps-iftalabel — "infield top aligned" label: the label sits inside the
 * field, above the value. Wraps PrimeNG IftaLabel (primeng.dev/iftalabel);
 * project an input (or select, datepicker, …) and its `<label for>`.
 * Layout and colours: styles/components/form-field/_ifta-label.scss.
 */
@Component({
  selector: 'baps-iftalabel',
  imports: [IftaLabel],
  template: `
    <p-iftalabel [style]="style" [class]="styleClass">
      <ng-content></ng-content>
    </p-iftalabel>
  `,
  host: { '[class.baps-sampark]': "brand === 'sampark'" },
})
export class BapsIftaLabel {
  @Input() style?: Record<string, string | number>;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
}
