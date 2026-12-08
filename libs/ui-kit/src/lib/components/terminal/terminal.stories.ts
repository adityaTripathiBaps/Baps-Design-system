import type { Meta, StoryObj } from '@storybook/angular';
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
      e.respond('Hola ' + args.join(' ') + '!');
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
