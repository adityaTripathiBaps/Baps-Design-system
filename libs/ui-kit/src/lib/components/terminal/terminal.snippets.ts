/**
 * Framework snippets for the Terminal docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-terminal yet.
 *
 * Route B: no Custom tab. The command history and responses are PrimeNG
 * runtime state.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const terminalSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-terminal welcomeMessage="Welcome to the BAPS kit" prompt="kit $" ariaLabel="Command" (commandSubmit)="run($event)" />`,
  },
  Basic: {
    primeng: `<baps-terminal welcomeMessage="Welcome to the BAPS kit" prompt="kit $" (commandSubmit)="run($event)" />

// component
run(e: BapsTerminalCommand) {
  if (e.command === 'date') e.respond('Today is ' + new Date().toDateString());
  else e.respond('Unknown command: ' + e.command);
}`,
  },
};
