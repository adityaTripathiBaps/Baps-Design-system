import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsImagePicker } from './image-picker.component';

const PHOTO = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const MB2 = 2 * 1024 * 1024;

/**
 * Image picker — avatar / logo upload with a live preview. Colours follow
 * the brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsImagePicker> = {
  title: 'Components/Molecules/Image Picker',
  id: 'components-image-picker',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsImagePicker,
  decorators: [moduleMetadata({ imports: [BapsImagePicker] })],
  argTypes: {
    shape: { control: 'inline-radio', options: ['circle', 'square'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    variant: { control: 'inline-radio', options: ['dropzone', 'buttons'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { shape: 'circle', size: 'md', variant: 'dropzone', label: 'Profile photo', disabled: false },
};

export default meta;

type Story = StoryObj<BapsImagePicker>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, maxFileSize: MB2 },
    template: `<div style="max-width:32rem"><baps-image-picker [shape]="shape" [size]="size" [variant]="variant" [label]="label" [disabled]="disabled" [maxFileSize]="maxFileSize" /></div>`,
  }),
};

/** Use case: a volunteer sets the photo on their seva profile. */
export const Example: Story = {
  render: () => ({
    props: { maxFileSize: MB2, photo: PHOTO },
    template: `<div style="max-width:32rem">
  <baps-image-picker label="Volunteer photo" alt="Your photo" [(src)]="photo" [maxFileSize]="maxFileSize" hint="Shown on your seva badge and the sabha attendance list." />
</div>`,
  }),
};

/** Avatar beside the drop zone (Untitled "File upload"): click, or drop a file on the zone. */
export const AvatarDropzone: Story = {
  render: () => ({
    props: { maxFileSize: MB2 },
    template: `<div style="max-width:32rem"><baps-image-picker label="Profile photo" [maxFileSize]="maxFileSize" /></div>`,
  }),
};

/** shape="square": a logo on the brand radius, here a mandir's logo for its event pages. */
export const LogoDropzone: Story = {
  render: () => ({
    props: { maxFileSize: MB2 },
    template: `<div style="max-width:32rem"><baps-image-picker shape="square" label="Mandir logo" accept="image/png,image/svg+xml" [maxFileSize]="maxFileSize" /></div>`,
  }),
};

/** variant="buttons": the account settings row, preview with Remove and Replace links. */
export const Buttons: Story = {
  render: () => ({
    props: { photo: PHOTO, maxFileSize: MB2 },
    template: `<baps-image-picker variant="buttons" label="Profile photo" alt="Your photo" [(src)]="photo" [maxFileSize]="maxFileSize" />`,
  }),
};

/** size="lg": a 96px preview, for a profile page header. */
export const Large: Story = {
  render: () => ({
    props: { photo: PHOTO },
    template: `<baps-image-picker variant="buttons" size="lg" label="Profile photo" alt="Your photo" [(src)]="photo" />`,
  }),
};

/** Validation: a 100 KB limit, so most photos are refused with a message and the current image stays. */
export const Validation: Story = {
  render: () => ({
    props: { photo: PHOTO, maxFileSize: 100 * 1024 },
    template: `<div style="max-width:32rem"><baps-image-picker label="Sabha banner thumbnail" shape="square" alt="Current thumbnail" accept="image/png,image/jpeg" [(src)]="photo" [maxFileSize]="maxFileSize" /></div>`,
  }),
};

/** disabled: the zone and buttons are inert; the preview stays. */
export const Disabled: Story = {
  render: () => ({
    props: { photo: PHOTO },
    template: `<baps-image-picker variant="buttons" label="Profile photo" alt="Your photo" [src]="photo" [disabled]="true" />`,
  }),
};
