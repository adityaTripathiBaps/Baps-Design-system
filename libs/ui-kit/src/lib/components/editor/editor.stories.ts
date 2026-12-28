import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { BapsEditor } from './editor.component';

const meta: Meta<BapsEditor> = {
  title: 'Components/Molecules/Editor',
  id: 'components-editor',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/PKHWEQTVUKl6FAeQSIkXMW/?node-id=585-4268',
    },
  },
  decorators: [moduleMetadata({ imports: [BapsEditor, FormsModule] })],
  component: BapsEditor,
  args: {
    toolbar: 'default',
    placeholder: 'Enter user name',
    maxLength: 200,
    invalid: false,
    disabled: false,
    ariaLabel: 'Notes',
  },
  argTypes: {
    toolbar: { control: 'inline-radio', options: ['default', 'compact', 'advanced'] },
    size: { control: 'inline-radio', options: [undefined, 'sm', 'md'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
  },
  render: (args) => ({
    props: { ...args, html: '' },
    template: `
      <div style="max-width: 40rem">
        <baps-editor
          [(ngModel)]="html"
          [toolbar]="toolbar"
          [placeholder]="placeholder"
          [maxLength]="maxLength"
          [invalid]="invalid"
          [disabled]="disabled"
          [ariaLabel]="ariaLabel"
          [brand]="brand"
        />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<BapsEditor>;

export const Playground: Story = {};

/**
 * The description field of an event page: the organiser writes what
 * attendees need to know, with a 500-character limit.
 */
export const Example: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      html: '<p>Annakut darshan opens at <strong>5:30 PM</strong>. Parking is at Gate 2.</p>',
    },
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; max-width:40rem">
        <label id="event-description-label">Event description</label>
        <baps-editor
          ariaLabelledBy="event-description-label"
          [(ngModel)]="html"
          placeholder="Tell attendees what to expect"
          [maxLength]="500"
          [brand]="brand"
        />
      </div>
    `,
  }),
};

/**
 * Figma 585:4268 states with the label and hint composed around the field:
 * placeholder, filled, error, disabled, and the compact bar (585:5287
 * "Compect") with alignment and list as dropdowns.
 */
export const SamparkStates: Story = {
  tags: ['!ds:mybky'],
  name: 'Sampark States',
  render: () => ({
    props: { empty: '', filled: '<p>Enter user name</p>', bad: '<p>Enter user name</p>' },
    template: `
      <div class="baps-ds-sampark" style="display:grid; grid-template-columns:repeat(2, 30rem); gap:24px 32px;">
        <div class="field" style="display:flex; flex-direction:column;">
          <label id="ed-1">Placeholder</label>
          <baps-editor ariaLabelledBy="ed-1" [(ngModel)]="empty" placeholder="Enter user name" [maxLength]="200" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label id="ed-2">Filled</label>
          <baps-editor ariaLabelledBy="ed-2" [(ngModel)]="filled" [maxLength]="200" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label id="ed-3">Error <span class="p-error">*</span></label>
          <baps-editor ariaLabelledBy="ed-3" [(ngModel)]="bad" [invalid]="true" [maxLength]="200" />
          <small class="input-hint p-error">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label id="ed-4">Disabled</label>
          <baps-editor ariaLabelledBy="ed-4" [ngModel]="''" [disabled]="true" placeholder="Enter user name" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
        <div class="field" style="display:flex; flex-direction:column;">
          <label id="ed-5">Compact bar</label>
          <baps-editor ariaLabelledBy="ed-5" toolbar="compact" [(ngModel)]="empty" placeholder="Enter user name" [maxLength]="200" />
          <small class="input-hint">This is a hint text to help user.</small>
        </div>
      </div>
    `,
  }),
};

/* ══════════════════════════════════════════════════════════════════════
   Untitled UI "Text editors": sizes, floating toolbar, bubble menu,
   character-count hint and the advanced toolbar. All opt-in inputs.
   ══════════════════════════════════════════════════════════════════════ */

const SABHA_NOTES =
  '<p>Bal sabha meets in the mandir hall on Sunday at <strong>10:00 AM</strong>. Bring your seva diary.</p>';

const untitled = (inputs: string, label: string) => (args: { brand?: unknown }) => ({
  props: { brand: args.brand, html: SABHA_NOTES },
  template: `
    <div style="display:flex; flex-direction:column; gap:var(--space-1-5); max-width:40rem">
      <label id="${label.replace(/\W+/g, '-').toLowerCase()}">${label}</label>
      <baps-editor ariaLabelledBy="${label.replace(/\W+/g, '-').toLowerCase()}" [(ngModel)]="html" [brand]="brand" ${inputs} />
    </div>
  `,
});

/** Untitled "Default sm": 14px text, 32px toolbar buttons. */
export const SizeSmall: Story = { render: untitled('size="sm"', 'Sabha notes') };

/** Untitled "Default md": 16px text, 36px toolbar buttons. */
export const SizeMedium: Story = { render: untitled('size="md"', 'Sabha notes') };

/** Untitled "Floating toolbar": the bar as a card above the text, font size hidden. */
export const FloatingToolbar: Story = {
  render: untitled('size="sm" [floatingToolbar]="true"', 'Seva update'),
};

/** Untitled "With tooltip": select text to format it from a bubble beside it. */
export const BubbleMenu: Story = {
  render: untitled('size="sm" [bubbleMenu]="true"', 'Mandir announcement'),
};

/** Untitled hint text: characters left, the error colour past the limit. Not enforced. */
export const CharacterLimit: Story = {
  render: untitled('size="sm" [characterLimit]="120"', 'Sabha summary'),
};

/** Untitled "Advanced": font, link and image added to the default bar. */
export const AdvancedToolbar: Story = {
  render: untitled('size="md" toolbar="advanced"', 'Shibir details'),
};
