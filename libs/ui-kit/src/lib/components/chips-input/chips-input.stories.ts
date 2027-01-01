import { FormsModule } from '@angular/forms';
import { action } from '@storybook/addon-actions';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';

import { BapsChipsInput } from './chips-input.component';

interface ChipsInputArgs {
  placeholder?: string;
  disabled: boolean;
  size?: 'small' | 'large';
  brand: 'mybky' | 'sampark';
  separator?: string;
  onValueChange?: (value: string[]) => void;
}

const meta: Meta<ChipsInputArgs> = {
  title: 'Components/Molecules/Chips Input',
  id: 'components-chips-input',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsChipsInput,
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  args: {
    placeholder: 'Add a skill',
    disabled: false,
    brand: 'mybky',
    separator: ',',
  },
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    size: { control: 'inline-radio', options: [undefined, 'small', 'large'] },
    brand: { control: 'inline-radio', options: ['mybky', 'sampark'] },
    separator: { control: 'text' },
    onValueChange: { control: false },
  },
  render: (args) => ({
    props: {
      ...args,
      model: ['Angular'],
      onValueChange: action('valueChange'),
    },
    template: `
      <div>
        <span id="chips-input-default-label">Skills</span>
        <baps-chips-input
          aria-labelledby="chips-input-default-label"
          [(ngModel)]="model"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [size]="size"
          [brand]="brand"
          [separator]="separator"
          (ngModelChange)="onValueChange($event)"
        />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<ChipsInputArgs>;

/** Enter commits free text; the configured separator does the same. */
export const Default: Story = {};

/**
 * Tagging a new event so members can find it later: type a tag, press Enter
 * or a comma, and it joins the list.
 */
export const Example: Story = {
  render: () => ({
    props: { tags: ['Yuva', 'Outdoor'] },
    template: `
      <div style="display:grid; gap:var(--space-1); max-width:24rem">
        <span id="chips-input-example-label">Event tags</span>
        <baps-chips-input
          aria-labelledby="chips-input-example-label"
          [(ngModel)]="tags"
          placeholder="Add a tag"
          separator=","
        />
      </div>
    `,
  }),
};

/** A semicolon can commit values when commas are meaningful to the content. */
export const CustomSeparator: Story = {
  args: { separator: ';' },
};

/** Disabled state reaches both the text field and every rendered chip. */
export const Disabled: Story = {
  args: { disabled: true },
};

/** Both brand skins share the same entry and removal behavior. */
export const Brands: Story = {
  tags: ['ds:comparison'],
  render: () => ({
    props: {
      mybky: ['Angular'],
      sampark: ['React'],
    },
    template: `
      <div style="display:grid;gap:var(--space-4)">
        <div>
          <span id="chips-input-mybky-label">MyBKY skills</span>
          <baps-chips-input
            aria-labelledby="chips-input-mybky-label"
            [(ngModel)]="mybky"
            placeholder="Add a skill"
          />
        </div>
        <div>
          <span id="chips-input-sampark-label">Sampark skills</span>
          <baps-chips-input
            aria-labelledby="chips-input-sampark-label"
            brand="sampark"
            [(ngModel)]="sampark"
            placeholder="Add a skill"
          />
        </div>
      </div>
    `,
  }),
};

/** Both brands keep the field and chips on their existing dark token aliases. */
export const Dark: Story = {
  tags: ['ds:comparison'],
  render: () => ({
    props: {
      mybky: ['Angular'],
      sampark: ['React'],
    },
    template: `
      <div style="display:grid;gap:var(--space-4)">
        <div
          class="baps-dark"
          style="padding:var(--space-4);background:var(--color-mybky-dark-surface-ground)"
        >
          <span id="chips-input-mybky-dark-label" style="color:var(--color-mybky-dark-text-primary)">MyBKY skills</span>
          <baps-chips-input
            aria-labelledby="chips-input-mybky-dark-label"
            [(ngModel)]="mybky"
            placeholder="Add a skill"
          />
        </div>
        <div
          class="baps-dark baps-ds-sampark"
          style="padding:var(--space-4);background:var(--color-sampark-dark-surface-ground)"
        >
          <span id="chips-input-sampark-dark-label" style="color:var(--color-sampark-dark-text-primary)">Sampark skills</span>
          <baps-chips-input
            aria-labelledby="chips-input-sampark-dark-label"
            brand="sampark"
            [(ngModel)]="sampark"
            placeholder="Add a skill"
          />
        </div>
      </div>
    `,
  }),
};

/**
 * The committed value lives outside render(). When the manager sends args
 * after the first render (it does, mid-play, in some runs), Storybook calls
 * render() again; a fresh `model: []` there reset ngModel and dropped the
 * first chip, so "React," left one chip instead of two. beforeEach clears it
 * once per story load.
 */
const keyboardState: { model: string[] } = { model: [] };

export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard entry and removal',
  beforeEach: () => {
    keyboardState.model = [];
  },
  render: (args) => ({
    props: { ...args, state: keyboardState },
    template: `
      <div>
        <span id="chips-input-interaction-label">Skills</span>
        <baps-chips-input
          aria-labelledby="chips-input-interaction-label"
          [(ngModel)]="state.model"
          [separator]="separator"
        />
      </div>
      <output aria-label="Committed value count">{{ state.model.length }}</output>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // findBy*, not getBy*. The control is a PrimeNG AutoComplete inside an
    // Angular app that bootstraps asynchronously, so a synchronous getBy
    // ran before the combobox existed whenever the machine was busy — which
    // is why this story passed alone and failed in a full run.
    const input = await canvas.findByRole(
      'combobox',
      { name: 'Skills' },
      // 8s, not findBy's 1s default: this is a PrimeNG AutoComplete inside an
      // Angular app that bootstraps asynchronously, and 1s is not enough when
      // the machine is running other story contexts alongside it. Still a wait
      // on a real condition — if the combobox never appears, this still fails.
      { timeout: 8000 },
    );

    // Wait on the DOM, never on findAll's first match: findAllByRole resolves
    // as soon as ONE Remove button exists, so after a removal it returned the
    // stale pair and the length check raced the re-render (2 of 5 local runs).
    const removeButtons = (count: number) =>
      waitFor(
        () => expect(canvas.queryAllByRole('button', { name: 'Remove' })).toHaveLength(count),
        { timeout: 8000 },
      );
    const committed = canvas.getByRole('status', { name: 'Committed value count' });
    // Type until the text is really in the box, then commit it with focus on
    // the box. Under the guard (manager + Interactions panel, never the bare
    // iframe) focus sometimes jumps to <body> once, early in the play, and
    // the keys after it go nowhere: "Angula" in the box, or the Enter lost,
    // 4-6 runs in 15. That is the harness, not the control: a person's keys
    // land where they are typing. What this story proves is the commit on
    // Enter and on the separator, so typing retries and the commit does not.
    const commit = async (text: string, key: string) => {
      await waitFor(
        async () => {
          if ((input as HTMLInputElement).value !== text) {
            await userEvent.clear(input);
            await userEvent.type(input, text);
          }
          expect(input).toHaveValue(text);
        },
        { timeout: 8000 },
      );
      input.focus();
      await userEvent.keyboard(key);
    };

    await commit('Angular', '{Enter}');
    await removeButtons(1);
    await expect(committed).toHaveTextContent('1');

    await commit('React', ',');
    await removeButtons(2);
    await expect(committed).toHaveTextContent('2');

    const firstRemove = canvas.getAllByRole('button', { name: 'Remove' })[0];
    firstRemove.focus();
    await expect(firstRemove).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await removeButtons(1);
    await expect(committed).toHaveTextContent('1');

    // Backspace in the empty box removes the last chip.
    input.focus();
    await userEvent.keyboard('{Backspace}');
    await removeButtons(0);
    await expect(committed).toHaveTextContent('0');
  },
};
