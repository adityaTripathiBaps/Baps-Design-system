import { signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsBlockUI } from './block-ui.component';
import { BapsButton } from '../button/button.component';
import { BapsPanel } from '../panel/panel.component';
import { BapsSpinner } from '../spinner/spinner.component';

const meta: Meta<BapsBlockUI> = {
  title: 'Components/Molecules/BlockUI',
  id: 'components-blockui',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsBlockUI,
  decorators: [
    moduleMetadata({
      imports: [BapsBlockUI, BapsButton, BapsPanel, BapsSpinner],
    }),
  ],
};
export default meta;
type Story = StoryObj<BapsBlockUI>;

const TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

/** Args-driven: toggle `blocked` in the Controls panel to mask the panel. */
export const Playground: Story = {
  args: { blocked: true, autoZIndex: true, baseZIndex: 0 },
  argTypes: { target: { control: false } },
  render: (args) => ({
    props: { ...args, text: TEXT },
    template: `<div #box>
        <baps-panel header="Header"><p style="margin:0">{{ text }}</p></baps-panel>
      </div>
      <baps-block-ui [target]="box" [blocked]="blocked" [autoZIndex]="autoZIndex" [baseZIndex]="baseZIndex" />`,
  }),
};

/**
 * Saving a sabha attendance sheet: only the sheet is masked while the save
 * runs, with a spinner that says what is happening. Opens mid-save.
 */
export const Example: Story = {
  render: () => {
    // A signal for the same reason as Document: the timer writes it later.
    const saving = signal(false);
    const save = () => {
      saving.set(true);
      setTimeout(() => saving.set(false), 3000);
    };
    save();
    return {
      props: { saving, save },
      template: `<div #sheet style="max-width:28rem">
          <baps-panel header="Yuva Sabha attendance · 3 May">
            <p style="margin:0">42 of 50 members marked present. 8 marked absent.</p>
          </baps-panel>
        </div>
        <baps-block-ui [target]="sheet" [blocked]="saving()">
          <baps-spinner ariaLabel="Saving attendance" />
        </baps-block-ui>
        <baps-button style="margin-top:var(--space-3);display:inline-block" label="Save attendance" [disabled]="saving()" (click)="save()" />`,
    };
  },
};

/** PrimeNG "Basic": block one panel. Starts blocked so the mask shows. */
export const Basic: Story = {
  render: () => ({
    props: { blocked: true, text: TEXT },
    template: `<div style="display:flex;gap:var(--space-2);margin-bottom:var(--space-3)">
        <baps-button label="Block" (click)="blocked = true" />
        <baps-button label="Unblock" severity="secondary" (click)="blocked = false" />
      </div>
      <div #box>
        <baps-panel header="Header"><p style="margin:0">{{ text }}</p></baps-panel>
      </div>
      <baps-block-ui [target]="box" [blocked]="blocked" />`,
  }),
};

/** PrimeNG "Template": something to read on the mask while it waits. */
export const Template: Story = {
  render: () => ({
    props: { blocked: true, text: TEXT },
    template: `<div #box>
        <baps-panel header="Header"><p style="margin:0">{{ text }}</p></baps-panel>
      </div>
      <baps-block-ui [target]="box" [blocked]="blocked">
        <baps-spinner ariaLabel="Saving" />
      </baps-block-ui>
      <baps-button style="margin-top:var(--space-3);display:inline-block" [label]="blocked ? 'Unblock' : 'Block'" (click)="blocked = !blocked" />`,
  }),
};

/** PrimeNG "Document": no target blocks the whole page for three seconds. */
export const Document: Story = {
  render: () => {
    // A signal: Storybook copies props onto the story component, so a field
    // written later from a timer never reaches the template.
    const blocked = signal(false);
    const block = () => {
      blocked.set(true);
      setTimeout(() => blocked.set(false), 3000);
    };
    return {
      props: { blocked, block },
      template: `<baps-block-ui [blocked]="blocked()" />
        <baps-button label="Block page for 3 seconds" (click)="block()" />`,
    };
  },
};
