import type { Meta, StoryObj } from '@storybook/angular';
import { expect, fireEvent, userEvent, waitFor, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { BapsTerminal, BapsTerminalCommand } from './terminal.component';

const meta: Meta<BapsTerminal> = {
  title: 'Components/Molecules/Terminal',
  id: 'components-terminal',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsTerminal,
  decorators: [moduleMetadata({ imports: [BapsTerminal] })],
};
export default meta;
type Story = StoryObj<BapsTerminal>;

/** The PrimeNG demo's commands: date, greet {name}, random. */
const run = (e: BapsTerminalCommand) => {
  const [cmd, ...args] = e.command.trim().split(' ');
  switch (cmd) {
    case 'date':
      e.respond('Today is ' + new Date().toDateString());
      break;
    case 'greet':
      e.respond('Hello, ' + args.join(' '));
      break;
    case 'random':
      e.respond(String(Math.floor(Math.random() * 100)));
      break;
    default:
      e.respond('Unknown command: ' + cmd);
  }
};

/** Drive the inputs from the Controls panel; type `date` to see a response. */
export const Playground: Story = {
  args: {
    welcomeMessage: 'Welcome to the BAPS kit',
    prompt: 'kit $',
    ariaLabel: 'Command',
  },
  render: (args) => ({
    props: { ...args, run },
    template: `<baps-terminal
        [welcomeMessage]="welcomeMessage"
        [prompt]="prompt"
        [ariaLabel]="ariaLabel"
        (commandSubmit)="run($event)"
        style="height:12rem"
      />`,
  }),
};

/** Check-in desk handler: `count` prints the tally, `checkin <badge>` marks a badge as arrived. */
const checkIn = (e: BapsTerminalCommand) => {
  const [cmd, badge] = e.command.trim().split(' ');
  if (cmd === 'count') e.respond('212 checked in of 340 registered');
  else if (cmd === 'checkin' && badge) e.respond('Badge ' + badge + ' checked in');
  else e.respond('Unknown command: ' + cmd);
};

/** An admin console at an event's check-in desk. Type `count` or `checkin 1042`. */
export const Example: Story = {
  render: () => ({
    props: { checkIn },
    template: `<baps-terminal
        welcomeMessage="Yuva Sabha check-in. Type count or checkin followed by a badge number."
        prompt="check-in $"
        ariaLabel="Check-in command"
        (commandSubmit)="checkIn($event)"
        style="height:12rem"
      />`,
  }),
};

/** PrimeNG "Basic": click the terminal and type `date`, `greet Ram` or `random`. */
export const Basic: Story = {
  render: () => ({
    props: { run },
    template: `<p style="margin-top:0">Enter "date" to display the current date, "greet Ram" for a message and "random" to get a random number.</p>
      <baps-terminal
        welcomeMessage="Welcome to the BAPS kit"
        prompt="kit $"
        (commandSubmit)="run($event)"
        style="height:16rem"
      />`,
  }),
};

/* ── Interactions ────────────────────────────────────────────────────────── */

export const CommandInteraction: Story = {
  name: 'Interaction — run a command',
  render: () => ({
    props: { run },
    template: `<baps-terminal welcomeMessage="Welcome to the BAPS kit" prompt="kit $" ariaLabel="Command" (commandSubmit)="run($event)" style="height:12rem" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Command' });
    await userEvent.click(input);
    // Both events go to the input itself, not to whatever has focus.
    // userEvent.type types into document.activeElement, so a click in the
    // manager mid-play (the Interactions tab) blurred the iframe and the rest
    // of the command went to <body>: the handler got "gr" or "greet Ra".
    await fireEvent.input(input, { target: { value: 'greet Ram' } });
    // PrimeNG Terminal checks `event.keyCode == 13`; user-event 14 never sets
    // keyCode (a real keyboard does), so its {Enter} is ignored. Send the
    // Enter a browser would.
    await fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', keyCode: 13 });
    // The response is the handler's output, so this proves commandSubmit fired.
    await waitFor(() => expect(canvas.getByText('Hello, Ram')).toBeVisible());
    await expect(input).toHaveValue('');
  },
};
