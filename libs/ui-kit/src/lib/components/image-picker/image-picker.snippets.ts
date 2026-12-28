/**
 * Framework snippets for the Image picker docs page.
 *
 *   [(src)]            -> React src + onSrcChange (or defaultSrc)
 *   (fileChange)       -> the accepted File, or null on Remove · React onFileChange
 *   (rejected)         -> the refusal message · React onRejected
 *   shape / size       -> baps-image-picker--circle|square, --md|lg
 *   variant="buttons"  -> preview with Remove / Replace links
 *
 * No Custom tab yet: picking, validating and previewing a file is behaviour,
 * so the markup alone does nothing; the React port is the framework-free route.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const react = (name: string, body: string) => {
  const src = `${setupFor('image-picker', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsImagePicker } from '@org/ui-kit-react';

export function ${name}({ savedPhoto }: { savedPhoto: string | null }) {
  const [photo, setPhoto] = useState(savedPhoto);
  return (
${body}
  );
}`;
  return {
    react: src,
    next: `'use client';\n\n${src.replace(`export function ${name}(`, `export default function ${name}(`)}`,
    interactive: true,
  };
};

export const imagePickerSnippets: Record<string, SnippetSet> = {
  Playground: {
    ...react(
      'ProfilePhoto',
      `    <BapsImagePicker label="Profile photo" src={photo} onSrcChange={setPhoto} maxFileSize={2 * 1024 * 1024} />`,
    ),
    primeng: `<baps-image-picker label="Profile photo" [(src)]="photo" [maxFileSize]="2097152" (fileChange)="upload($event)" />`,
  },
  Example: {
    ...react(
      'VolunteerPhoto',
      `    <BapsImagePicker
      label="Volunteer photo"
      alt="Your photo"
      src={photo}
      onSrcChange={setPhoto}
      maxFileSize={2 * 1024 * 1024}
      hint="Shown on your seva badge and the sabha attendance list."
    />`,
    ),
    primeng: `<baps-image-picker
  label="Volunteer photo"
  alt="Your photo"
  [(src)]="photo"
  [maxFileSize]="2097152"
  hint="Shown on your seva badge and the sabha attendance list."
  (fileChange)="upload($event)"
/>`,
  },
  AvatarDropzone: {
    ...react('AvatarUpload', `    <BapsImagePicker label="Profile photo" src={photo} onSrcChange={setPhoto} maxFileSize={2 * 1024 * 1024} />`),
    primeng: `<baps-image-picker label="Profile photo" [(src)]="photo" [maxFileSize]="2097152" (fileChange)="upload($event)" />`,
  },
  LogoDropzone: {
    ...react(
      'MandirLogo',
      `    <BapsImagePicker shape="square" label="Mandir logo" accept="image/png,image/svg+xml" src={photo} onSrcChange={setPhoto} maxFileSize={2 * 1024 * 1024} />`,
    ),
    primeng: `<baps-image-picker shape="square" label="Mandir logo" accept="image/png,image/svg+xml" [(src)]="logo" [maxFileSize]="2097152" (fileChange)="upload($event)" />`,
  },
  Buttons: {
    ...react(
      'AccountPhoto',
      `    <BapsImagePicker variant="buttons" label="Profile photo" alt="Your photo" src={photo} onSrcChange={setPhoto} maxFileSize={2 * 1024 * 1024} />`,
    ),
    primeng: `<baps-image-picker variant="buttons" label="Profile photo" alt="Your photo" [(src)]="photo" [maxFileSize]="2097152" (fileChange)="upload($event)" />`,
  },
  Large: {
    ...react('ProfileHeaderPhoto', `    <BapsImagePicker variant="buttons" size="lg" label="Profile photo" alt="Your photo" src={photo} onSrcChange={setPhoto} />`),
    primeng: `<baps-image-picker variant="buttons" size="lg" label="Profile photo" alt="Your photo" [(src)]="photo" (fileChange)="upload($event)" />`,
  },
  Validation: {
    ...react(
      'BannerThumbnail',
      `    <BapsImagePicker
      label="Sabha banner thumbnail"
      shape="square"
      alt="Current thumbnail"
      accept="image/png,image/jpeg"
      src={photo}
      onSrcChange={setPhoto}
      maxFileSize={100 * 1024}
      onRejected={(message) => console.info(message)}
    />`,
    ),
    primeng: `<baps-image-picker
  label="Sabha banner thumbnail"
  shape="square"
  alt="Current thumbnail"
  accept="image/png,image/jpeg"
  [(src)]="thumbnail"
  [maxFileSize]="102400"
  (rejected)="log($event)"
/>`,
  },
  Disabled: {
    ...react('LockedPhoto', `    <BapsImagePicker variant="buttons" label="Profile photo" alt="Your photo" src={photo} disabled />`),
    primeng: `<baps-image-picker variant="buttons" label="Profile photo" alt="Your photo" [src]="photo" [disabled]="true" />`,
  },
};
