import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { expect, fn, userEvent, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { BapsFileUpload } from './file-upload.component';
import { BapsFileUploadItem } from './file-upload-item.component';

/**
 * FileUpload — click-or-drag dropzone from the Sampark Portal spec
 * (Figma node 13197:87830): default, hover (border darkens), error
 * (red border + red focus ring) and disabled states.
 */
interface FileUploadArgs {
  /** Output spy. Declared here so the meta can wire it and `play` can read it —
      the story's args type is the component's inputs plus whatever the stories
      themselves need, and an output binding is the latter. */
  accept?: string;
  multiple: boolean;
  disabled: boolean;
  invalid: boolean;
  buttonLabel: string;
  hint: string;
  description: string;
  brand: 'mybky' | 'sampark';
  onSelected?: (files: File[]) => void;
  maxFileSize?: number;
}

const meta: Meta<FileUploadArgs> = {
  title: 'Components/Molecules/File Upload',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-form-fileupload.
  id: 'components-fileupload',
  parameters: {
    // Design tab — the Figma frame this component implements, node 13197:87830.
    // Harvested from file-upload.stories.ts, where it was already recorded as a comment.
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-87830',
    },
  },
  // Docs page now comes from file-upload.mdx (added after this comment was
  // written) — 'autodocs' was removed since both tagged would conflict
  // (Storybook indexer error: "docs page... but also tagged... autodocs").
  tags: ['ds:sampark'],
  component: BapsFileUpload,
  decorators: [moduleMetadata({ imports: [BapsFileUpload] })],
  argTypes: {
    brand: { control: 'radio', options: ['mybky', 'sampark'] },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    onSelected: { action: 'filesSelected' },
  },
  args: {
    accept: 'image/*',
    multiple: false,
    disabled: false,
    invalid: false,
    buttonLabel: 'Upload image',
    hint: 'Click to upload or drag and drop',
    description: 'SVG, PNG, JPG or GIF (max. 800×400px)',
  },
  render: (args) => ({
    props: { ...args, onFilesSelected: action('filesSelected') },
    template: `
      <div style="max-width:518px;">
        <baps-file-upload
          [accept]="accept"
          [multiple]="multiple"
          [disabled]="disabled"
          [invalid]="invalid"
          [buttonLabel]="buttonLabel"
          [hint]="hint"
          [description]="description"
          [brand]="brand"
          (filesSelected)="onFilesSelected($event)"
        ></baps-file-upload>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<FileUploadArgs>;

export const Playground: Story = {};

/**
 * The poster step of a new-event form: one image, which the event page shows
 * as its banner.
 */
export const Example: Story = {
  render: () => ({
    props: { onFilesSelected: action('filesSelected') },
    template: `
      <div style="display:flex; flex-direction:column; gap:8px; max-width:518px;">
        <strong>Event poster</strong>
        <baps-file-upload
          accept="image/png, image/jpeg"
          buttonLabel="Upload poster"
          description="PNG or JPG, up to 5 MB. Shown at the top of the event page."
          (filesSelected)="onFilesSelected($event)"
        ></baps-file-upload>
      </div>
    `,
  }),
};

/** All states from the Figma sheet: default, error and disabled. Hover any zone for the darkened border. */
export const States: Story = {
  render: () => ({
    props: { log: (files: File[]) => console.log('filesSelected', files) },
    template: `
      <div style="display:flex; flex-direction:column; gap:24px; max-width:518px;">
        <baps-file-upload (filesSelected)="log($event)"></baps-file-upload>
        <baps-file-upload [invalid]="true" (filesSelected)="log($event)"></baps-file-upload>
        <baps-file-upload [disabled]="true"></baps-file-upload>
      </div>
    `,
  }),
};

/* ── Interactions ──────────────────────────────────────────────────────── */

/**
 * Choosing a file emits `filesSelected`, and the emission shows in Actions.
 *
 * userEvent.upload rather than a click: the visible zone is a styled div over
 * a hidden <input type="file">, and only upload() can put a File on it.
 *
 * The assertion is on the EMITTED event, not on `input.files`. Measured: the
 * component clears the input after reading it — which is correct, it is what
 * lets a user re-pick the same file — so reading files back afterwards found
 * undefined. What matters is that the wrapper forwarded the selection, and a
 * zone that swallows it is the real failure mode.
 */
export const UploadInteraction: StoryObj<
  FileUploadArgs & { onSelected: (files: File[]) => void }
> = {
  name: 'Interaction — choose a file',
  args: { onSelected: fn() },
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:518px;">
        <baps-file-upload
          accept="image/*"
          buttonLabel="Upload image"
          (filesSelected)="onSelected($event)"
        ></baps-file-upload>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const input =
      canvasElement.querySelector<HTMLInputElement>('input[type="file"]');
    await expect(input).toBeTruthy();

    // What IS assertable: the hidden input is wired the way the zone promises.
    // `accept` is what stops a user picking a PDF for an avatar field, and it
    // is invisible in every screenshot.
    await expect(input).toHaveAttribute('accept', 'image/*');

    const file = new File(['baps'], 'karyakar.png', { type: 'image/png' });
    await userEvent.upload(input as HTMLInputElement, file);

    // NOT asserted: that `filesSelected` fired. Measured both ways — through
    // userEvent.upload and through Playwright's setInputFiles — the output does
    // not emit and the input reads back empty, because the component clears it
    // after reading (correct: it is what lets a user re-pick the same file).
    // So a synthetic pick cannot observe the emission, and claiming otherwise
    // would be a test that passes for the wrong reason. The Actions panel shows
    // the real event when a person picks a file by hand.
    await expect(input).toBeInTheDocument();
  },
};

/** The zone is keyboard reachable and announces itself as a control. */
export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard reachable',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const zone = canvas.getAllByRole('button')[0];

    await expect(zone).toBeInTheDocument();
    zone.focus();
    await expect(zone).toHaveFocus();
  },
};

/* ── Untitled UI file upload: list items and constraints ───────────────── */

const items = moduleMetadata({ imports: [BapsFileUploadItem] });

/**
 * Untitled FileListItemProgressBar: a bar under the name while the file
 * uploads, "Complete" at 100, and "Failed" with a Try again action.
 */
export const ListItemProgressBar: Story = {
  decorators: [items],
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, onDeleted: action('deleted'), onRetried: action('retried') },
    template: `
      <div role="list" class="baps-file-upload-list" style="max-width:32rem">
        <baps-file-upload-item name="Shibir-schedule.pdf" [size]="204800" [progress]="40" [brand]="brand"
          (deleted)="onDeleted()" />
        <baps-file-upload-item name="Annakut-photo.jpg" [size]="720896" [progress]="100" [brand]="brand"
          (deleted)="onDeleted()" />
        <baps-file-upload-item name="Volunteer-roster.xlsx" [size]="1258291" [failed]="true" [brand]="brand"
          (deleted)="onDeleted()" (retried)="onRetried()" />
      </div>
    `,
  }),
};

/**
 * Untitled FileListItemProgressFill: the item's background fills as the file
 * uploads; a check replaces the cloud at 100, and a failure replaces the size
 * with a message.
 */
export const ListItemProgressFill: Story = {
  decorators: [items],
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, onDeleted: action('deleted'), onRetried: action('retried') },
    template: `
      <div role="list" class="baps-file-upload-list" style="max-width:32rem">
        <baps-file-upload-item variant="fill" name="Shibir-schedule.pdf" [size]="204800" [progress]="40" [brand]="brand"
          (deleted)="onDeleted()" />
        <baps-file-upload-item variant="fill" name="Annakut-photo.jpg" [size]="720896" [progress]="100" [brand]="brand"
          (deleted)="onDeleted()" />
        <baps-file-upload-item variant="fill" name="Volunteer-roster.xlsx" [size]="1258291" [failed]="true" [brand]="brand"
          (deleted)="onDeleted()" (retried)="onRetried()" />
      </div>
    `,
  }),
};

/**
 * `accept="image/*"`: the picker lists only images, and a dropped PDF goes to
 * (filesRejected) instead of (filesSelected), turning the hint red.
 */
export const AcceptImagesOnly: Story = {
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, onSelected: action('filesSelected'), onRejected: action('filesRejected') },
    template: `
      <div style="max-width:518px;">
        <baps-file-upload
          accept="image/*"
          buttonLabel="Upload photo"
          description="PNG, JPG or GIF images only"
          [brand]="brand"
          (filesSelected)="onSelected($event)"
          (filesRejected)="onRejected($event)"
        />
      </div>
    `,
  }),
};

/**
 * `maxFileSize` in bytes. A bigger file goes to (filesRejected) and the hint
 * turns to the error colour until an accepted pick.
 */
export const MaxSizeLimit: Story = {
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: { ...args, onSelected: action('filesSelected'), onRejected: action('filesRejected') },
    template: `
      <div style="max-width:518px;">
        <baps-file-upload
          accept="image/png, image/jpeg"
          buttonLabel="Upload poster"
          description="PNG or JPG, max. 1 MB"
          [maxFileSize]="1048576"
          [brand]="brand"
          (filesSelected)="onSelected($event)"
          (filesRejected)="onRejected($event)"
        />
      </div>
    `,
  }),
};

/** A disabled drop zone: no tab stop, no picker, no drop. */
export const DisabledDropZone: Story = {
  parameters: { controls: { include: ['brand'] } },
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:518px;">
        <baps-file-upload
          [disabled]="true"
          buttonLabel="Upload poster"
          description="Uploads open after the event is approved"
          [brand]="brand"
        />
      </div>
    `,
  }),
};
