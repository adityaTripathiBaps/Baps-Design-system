import { Component } from '@angular/core';
import { ButtonGroup } from 'primeng/buttongroup';

/**
 * baps-button-group — joins `baps-button`s into one bar (shared edges, outer
 * corners only). Wraps PrimeNG ButtonGroup (primeng.dev/button#buttongroup),
 * which renders `role="group"`.
 *
 * PrimeNG squares the inner corners by counting `p-button` siblings; here the
 * siblings are `baps-button` hosts, so the kit's button-group partial repeats
 * those rules for them. No inputs: PrimeNG's ButtonGroup has none, and each
 * button keeps its own brand, size and severity.
 */
@Component({
  selector: 'baps-button-group, baps-buttongroup',
  imports: [ButtonGroup],
  template: `<p-buttongroup><ng-content /></p-buttongroup>`,
})
export class BapsButtonGroup {}
