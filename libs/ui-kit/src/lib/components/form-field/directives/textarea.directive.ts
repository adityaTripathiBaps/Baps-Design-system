import { Directive, Input } from '@angular/core';
import { Textarea } from 'primeng/textarea';
import { BapsBrand, injectBapsBrand } from '../../../theme/brand';

@Directive({
  selector: '[bapsTextarea]',
  hostDirectives: [
    {
      directive: Textarea,
      inputs: ['autoResize', 'pSize', 'variant', 'invalid', 'fluid'],
    },
  ],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-textarea-resizable]': 'resizable',
  },
})
export class BapsTextarea {
  /**
   * Sampark skin on this field without a page scope. The class lands on the
   * element itself, which _input-sampark.scss also matches (spm-ui sets no
   * root class, so a bare [bapsInputText] there rendered the MyBKY pill).
   */
  @Input() brand: BapsBrand = injectBapsBrand();
  /**
   * Untitled UI textarea grip: the reader can drag the field taller. Vertical
   * only, so the field keeps its column width. Off by default, as the kit
   * textarea has always been fixed.
   */
  @Input() resizable = false;
}
