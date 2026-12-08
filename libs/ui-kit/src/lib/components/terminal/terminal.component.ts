import {
  AfterViewChecked,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import { Terminal, TerminalService } from 'primeng/terminal';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** One command typed into baps-terminal; call `respond` to print the answer. */
export interface BapsTerminalCommand {
  command: string;
  respond(response: string): void;
}

/**
 * baps-terminal — a text console: people type a command, the app prints a
 * response. Wraps PrimeNG Terminal (primeng.dev/terminal).
 *
 * PrimeNG talks through an injected TerminalService (rxjs subjects) that
 * the app has to provide and subscribe to. The wrapper provides its own
 * instance, one per terminal, and turns it into a `(commandSubmit)` output whose
 * event carries `respond()`, so no rxjs reaches the public API.
 *
 * Accessible name: PrimeNG 21.1.3 renders the prompt `<input>` with no
 * label. The wrapper writes `ariaLabel` (default "Command") on it.
 */
@Component({
  selector: 'baps-terminal',
  imports: [Terminal],
  providers: [TerminalService],
  template: `
    <p-terminal
      [class.baps-sampark]="brand === 'sampark'"
      [welcomeMessage]="welcomeMessage!"
      [prompt]="prompt!"
      [styleClass]="styleClass!"
    />
  `,
  host: { style: 'display: block' },
})
export class BapsTerminal implements AfterViewChecked {
  @Input() welcomeMessage?: string;
  /** Text before the cursor, e.g. `primeng $`. */
  @Input() prompt?: string;
  @Input() styleClass?: string;
  /** Name of the prompt input. */
  @Input() ariaLabel = 'Command';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly commandSubmit = new EventEmitter<BapsTerminalCommand>();

  private readonly service = inject(TerminalService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const sub = this.service.commandHandler.subscribe((command) =>
      this.commandSubmit.emit({
        command,
        respond: (response) => this.service.sendResponse(response),
      }),
    );
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  ngAfterViewChecked(): void {
    this.host.nativeElement
      .querySelector('input')
      ?.setAttribute('aria-label', this.ariaLabel);
  }
}
