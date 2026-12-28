import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { expect, userEvent, waitFor, within } from '@storybook/test';

import { BapsCodeSnippet } from './code-snippet.component';
import { SABHA_SERVICE, SABHA_TEMPLATE } from './code-snippet.snippets';

/**
 * Code snippet — Untitled UI "Code snippets": line numbers, copy, show more,
 * tabs, light and dark. Plain monospace, no highlighter. Each example binds
 * [brand] from the toolbar.
 */
const meta: Meta<BapsCodeSnippet> = {
  title: 'Components/Molecules/Code Snippet',
  id: 'components-code-snippet',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCodeSnippet,
  decorators: [moduleMetadata({ imports: [BapsCodeSnippet] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    theme: { control: 'inline-radio', options: ['light', 'dark'] },
    lineNumbers: { control: 'boolean' },
    copyable: { control: 'boolean' },
    maxLines: { control: 'number' },
  },
};

export default meta;

type Story = StoryObj<BapsCodeSnippet>;

const sample = { code: SABHA_SERVICE, service: SABHA_SERVICE, template: SABHA_TEMPLATE };

export const Playground: Story = {
  args: { theme: 'light', lineNumbers: true, copyable: true, maxLines: 10 },
  render: (args) => ({
    props: { ...args, ...sample, onCopied: action('copied') },
    template: `<baps-code-snippet [brand]="brand" [code]="code" [theme]="theme" [lineNumbers]="lineNumbers"
      [copyable]="copyable" [maxLines]="maxLines" (copied)="onCopied($event)" />`,
  }),
};

/** Line numbers and the copy button. */
export const Default: Story = {
  render: (args) => ({
    props: { ...args, ...sample, onCopied: action('copied') },
    template: `<baps-code-snippet [brand]="brand" [code]="code" (copied)="onCopied($event)" />`,
  }),
};

/** Collapsed to 8 lines behind Show more. */
export const ShowMore: Story = {
  render: (args) => ({
    props: { ...args, ...sample },
    template: `<baps-code-snippet [brand]="brand" [code]="code" [maxLines]="8" />`,
  }),
};

/** One tab per file. */
export const Tabs: Story = {
  render: (args) => ({
    props: { ...args, ...sample },
    template: `<baps-code-snippet [brand]="brand" [files]="[{ name: 'sabha.service.ts', code: service }, { name: 'sabhas.html', code: template }]" />`,
  }),
};

/** Always dark, on a light or dark page. */
export const Dark: Story = {
  render: (args) => ({
    props: { ...args, ...sample },
    template: `<baps-code-snippet [brand]="brand" [code]="code" theme="dark" />`,
  }),
};

/** One command, no gutter. */
export const NoLineNumbers: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-code-snippet [brand]="brand" code="pnpm add @org/ui-kit @org/tokens" [lineNumbers]="false" />`,
  }),
};

export const ShowMoreInteraction: Story = {
  name: 'Interaction — show more',
  render: ShowMore.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Show more' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Show less' })).toBeVisible());
  },
};
