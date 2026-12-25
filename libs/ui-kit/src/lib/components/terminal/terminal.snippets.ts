/**
 * Framework snippets for the Terminal docs page, keyed by story export name.
 *
 * React / Next: BapsTerminal from @org/ui-kit-react, PrimeNG Terminal's
 * markup and behaviour, styled by terminal.css. `onCommandSubmit` gets the
 * command and a `respond()` to print the answer.
 *
 * Custom: the markup with one answered command. On Enter in the prompt
 * input, append a .p-terminal-command with the text, clear the input, and
 * fill its .p-terminal-command-response when the answer is ready.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const RUN = `function run(e: BapsTerminalCommand) {
  const [cmd, ...args] = e.command.trim().split(' ');
  if (cmd === 'date') e.respond('Today is ' + new Date().toDateString());
  else if (cmd === 'greet') e.respond('Hello, ' + args.join(' '));
  else e.respond('Unknown command: ' + cmd);
}`;

const react = (extra: string) => `${setupFor('terminal', false, '@org/ui-kit-react/styles')}

import { BapsTerminal, type BapsTerminalCommand } from '@org/ui-kit-react';

${RUN}

export function Example() {
  return (
    <BapsTerminal
      welcomeMessage="Welcome to the BAPS kit"
      prompt="kit $"${extra}
      onCommandSubmit={run}
    />
  );
}`;

const CUSTOM = `<baps-terminal>
  <div class="p-terminal p-component">
    <div class="p-terminal-welcome-message">Welcome to the BAPS kit</div>
    <div class="p-terminal-command-list">
      <div class="p-terminal-command">
        <span class="p-terminal-prompt-label">kit $</span>
        <span class="p-terminal-command-value">greet Ram</span>
        <div class="p-terminal-command-response" aria-live="polite">Hello, Ram</div>
      </div>
    </div>
    <div class="p-terminal-prompt">
      <span class="p-terminal-prompt-label">kit $</span>
      <input type="text" class="p-terminal-prompt-value" autocomplete="off" aria-label="Command">
    </div>
  </div>
</baps-terminal>`;

const set = (react: string, primeng: string): SnippetSet => ({
  react,
  next: `'use client';\n\n${react.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom: CUSTOM,
  interactive: true,
});

const EXAMPLE_REACT = `${setupFor('terminal', false, '@org/ui-kit-react/styles')}

import { BapsTerminal, type BapsTerminalCommand } from '@org/ui-kit-react';

function checkIn(e: BapsTerminalCommand) {
  const [cmd, badge] = e.command.trim().split(' ');
  if (cmd === 'count') e.respond('212 checked in of 340 registered');
  else if (cmd === 'checkin' && badge) e.respond('Badge ' + badge + ' checked in');
  else e.respond('Unknown command: ' + cmd);
}

export function Example() {
  return (
    <BapsTerminal
      welcomeMessage="Yuva Sabha check-in. Type count or checkin followed by a badge number."
      prompt="check-in $"
      ariaLabel="Check-in command"
      onCommandSubmit={checkIn}
    />
  );
}`;

export const terminalSnippets: Record<string, SnippetSet> = {
  // The page's opening example: a check-in desk console. No `custom`.
  Example: {
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<baps-terminal
  welcomeMessage="Yuva Sabha check-in. Type count or checkin followed by a badge number."
  prompt="check-in $"
  ariaLabel="Check-in command"
  (commandSubmit)="checkIn($event)"
/>

// component
checkIn(e: BapsTerminalCommand) {
  const [cmd, badge] = e.command.trim().split(' ');
  if (cmd === 'count') e.respond('212 checked in of 340 registered');
  else if (cmd === 'checkin' && badge) e.respond('Badge ' + badge + ' checked in');
  else e.respond('Unknown command: ' + cmd);
}`,
    interactive: true,
  },
  Playground: set(
    react('\n      ariaLabel="Command"'),
    `<baps-terminal welcomeMessage="Welcome to the BAPS kit" prompt="kit $" ariaLabel="Command" (commandSubmit)="run($event)" />`,
  ),
  Basic: set(
    react(''),
    `<baps-terminal welcomeMessage="Welcome to the BAPS kit" prompt="kit $" (commandSubmit)="run($event)" />

// component
run(e: BapsTerminalCommand) {
  if (e.command === 'date') e.respond('Today is ' + new Date().toDateString());
  else e.respond('Unknown command: ' + e.command);
}`,
  ),
};
