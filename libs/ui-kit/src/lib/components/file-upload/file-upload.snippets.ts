import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('file-upload', false, '@org/ui-kit-react/styles')}

import { BapsFileUpload } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace(
    'export function Example()',
    'export default function Example()',
  )}`;

const example = (props = '') => `${SETUP}

export function Example() {
  return (
    <BapsFileUpload
      ariaLabel="Upload image"
      accept="image/*"
      onFilesSelected={(files) => console.log(files)}
      ${props}
    />
  );
}`;

const EXAMPLE = `${SETUP}

export function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 518 }}>
      <strong>Event poster</strong>
      <BapsFileUpload
        ariaLabel="Upload event poster"
        accept="image/png, image/jpeg"
        buttonLabel="Upload poster"
        description="PNG or JPG, up to 5 MB. Shown at the top of the event page."
        onFilesSelected={(files) => console.log(files)}
      />
    </div>
  );
}`;

export const fileUploadSnippets: Record<string, SnippetSet> = {
  // The page's opening example. No custom: the Custom tab lives on Playground and States.
  Example: {
    react: EXAMPLE,
    next: next(EXAMPLE),
    primeng: `<div style="display:flex; flex-direction:column; gap:8px; max-width:518px;">
  <strong>Event poster</strong>
  <baps-file-upload
    accept="image/png, image/jpeg"
    buttonLabel="Upload poster"
    description="PNG or JPG, up to 5 MB. Shown at the top of the event page."
    (filesSelected)="onFilesSelected($event)"
  />
</div>`,
  },
  Playground: {
    custom: `<baps-file-upload>
  <div
    class="baps-file-upload-zone"
    role="button"
    aria-label="Click to upload or drag and drop"
    tabindex="0"
  >
    <input type="file" hidden />
    <div class="baps-file-upload-ring">
      <div class="baps-file-upload-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      </div>
    </div>
    <!-- inert, not disabled: the ZONE is the control. Without inert the inner
         button is a second tab stop whose Enter both clicks it and bubbles to
         the zone, opening the picker twice. -->
    <button inert type="button" class="baps-button baps-button--secondary baps-button--s">
      <span class="baps-button__label">Upload image</span>
    </button>
    <p class="baps-file-upload-hint">Click to upload or drag and drop</p>
    <p class="baps-file-upload-hint">SVG, PNG, JPG or GIF (max. 800×400px)</p>
  </div>
</baps-file-upload>`,
    react: example(),
    next: next(example()),
    primeng: `<baps-file-upload accept="image/*" (filesSelected)="onFiles($event)" />`,
  },
  States: {
    custom: `<div style="display:flex; flex-direction:column; gap:24px; max-width:518px;">
  <baps-file-upload>
    <div
      class="baps-file-upload-zone"
      role="button"
      aria-label="Click to upload or drag and drop"
      tabindex="0"
    >
      <input type="file" hidden />
      <div class="baps-file-upload-ring">
        <div class="baps-file-upload-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
      </div>
      <!-- inert, not disabled: the ZONE is the control. Without inert the inner
           button is a second tab stop whose Enter both clicks it and bubbles to
           the zone, opening the picker twice. -->
      <button inert type="button" class="baps-button baps-button--secondary baps-button--s">
        <span class="baps-button__label">Upload image</span>
      </button>
      <p class="baps-file-upload-hint">Click to upload or drag and drop</p>
      <p class="baps-file-upload-hint">SVG, PNG, JPG or GIF (max. 800×400px)</p>
    </div>
  </baps-file-upload>
  <baps-file-upload>
    <div
      class="baps-file-upload-zone baps-file-upload-invalid"
      role="button"
      aria-label="Click to upload or drag and drop"
      tabindex="0"
    >
      <input type="file" hidden />
      <div class="baps-file-upload-ring">
        <div class="baps-file-upload-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
      </div>
      <!-- inert, not disabled: the ZONE is the control. Without inert the inner
           button is a second tab stop whose Enter both clicks it and bubbles to
           the zone, opening the picker twice. -->
      <button inert type="button" class="baps-button baps-button--secondary baps-button--s">
        <span class="baps-button__label">Upload image</span>
      </button>
      <p class="baps-file-upload-hint">Click to upload or drag and drop</p>
      <p class="baps-file-upload-hint">SVG, PNG, JPG or GIF (max. 800×400px)</p>
    </div>
  </baps-file-upload>
  <baps-file-upload>
    <div
      class="baps-file-upload-zone baps-file-upload-disabled"
      role="button"
      aria-label="Click to upload or drag and drop"
      aria-disabled="true"
    >
      <input type="file" hidden disabled />
      <div class="baps-file-upload-ring">
        <div class="baps-file-upload-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
      </div>
      <!-- inert, not disabled: the ZONE is the control. Without inert the inner
           button is a second tab stop whose Enter both clicks it and bubbles to
           the zone, opening the picker twice. -->
      <button inert type="button" class="baps-button baps-button--secondary baps-button--s" disabled>
        <span class="baps-button__label">Upload image</span>
      </button>
      <p class="baps-file-upload-hint">Click to upload or drag and drop</p>
      <p class="baps-file-upload-hint">SVG, PNG, JPG or GIF (max. 800×400px)</p>
    </div>
  </baps-file-upload>
</div>`,
    react: `${SETUP}

export function Example() {
  return (
    <>
      <BapsFileUpload ariaLabel="Upload image" />
      <BapsFileUpload ariaLabel="Upload invalid image" invalid />
      <BapsFileUpload ariaLabel="Upload disabled" disabled />
    </>
  );
}`,
    next: next(`${SETUP}

export function Example() {
  return (
    <>
      <BapsFileUpload ariaLabel="Upload image" />
      <BapsFileUpload ariaLabel="Upload invalid image" invalid />
      <BapsFileUpload ariaLabel="Upload disabled" disabled />
    </>
  );
}`),
    primeng: `<baps-file-upload />
<baps-file-upload [invalid]="true" />
<baps-file-upload [disabled]="true" />`,
  },
};

/* ── Untitled UI: list items and constraints ──────────────────────────────
 *
 * baps-file-upload-item inputs become host classes:
 *   variant="bar|fill" -> baps-file-upload-item--<variant>
 *   [failed]="true"    -> baps-file-upload-item--failed
 *   progress 100       -> baps-file-upload-item--complete
 * The host is role="listitem"; put items in a role="list" element with the
 * baps-file-upload-list class. No Custom tab for the list items: they compose
 * baps-progressbar and baps-icon, whose markup Angular builds. */
const ITEM_SETUP = `${setupFor('file-upload', false, '@org/ui-kit-react/styles')}

import { BapsFileUploadItem } from '@org/ui-kit-react';`;

const itemsSet = (name: string, variant: 'bar' | 'fill'): SnippetSet => {
  const ngVariant = variant === 'fill' ? ' variant="fill"' : '';
  const jsxVariant = variant === 'fill' ? ' variant="fill"' : '';
  const jsx = `    <div role="list" className="baps-file-upload-list" style={{ maxWidth: '32rem' }}>
      {files.map((file) => (
        <BapsFileUploadItem
          key={file.name}${jsxVariant}
          name={file.name}
          size={file.size}
          progress={file.progress}
          failed={file.failed}
          onDelete={() => setFiles((all) => all.filter((f) => f !== file))}
          onRetry={() => console.log('retry', file.name)}
        />
      ))}
    </div>`;
  const body = `  const [files, setFiles] = useState([
    { name: 'Shibir-schedule.pdf', size: 204800, progress: 40, failed: false },
    { name: 'Annakut-photo.jpg', size: 720896, progress: 100, failed: false },
    { name: 'Volunteer-roster.xlsx', size: 1258291, progress: 0, failed: true },
  ]);
  return (
${jsx}
  );`;
  return {
    primeng: `<div role="list" class="baps-file-upload-list" style="max-width:32rem">
  @for (file of files; track file.name) {
    <baps-file-upload-item${ngVariant}
      [name]="file.name"
      [size]="file.size"
      [progress]="file.progress"
      [failed]="file.failed"
      (deleted)="remove(file)"
      (retried)="retry(file)"
    />
  }
</div>`,
    react: `'use client';

import { useState } from 'react';
${ITEM_SETUP}

export function ${name}() {
${body}
}`,
    next: `'use client';

import { useState } from 'react';
${ITEM_SETUP}

export default function ${name}() {
${body}
}`,
  };
};

const zoneSet = (name: string, ngAttrs: string, jsxProps: string): SnippetSet => {
  const source = `${SETUP}

export function ${name}() {
  return (
    <div style={{ maxWidth: 518 }}>
      <BapsFileUpload
${jsxProps}
      />
    </div>
  );
}`;
  return {
    primeng: `<div style="max-width:518px;">
  <baps-file-upload
${ngAttrs}
  />
</div>`,
    react: source,
    next: `'use client';\n\n${source.replace(`export function ${name}()`, `export default function ${name}()`)}`,
  };
};

export const fileUploadUntitledSnippets: Record<string, SnippetSet> = {
  ListItemProgressBar: itemsSet('ListItemProgressBar', 'bar'),
  ListItemProgressFill: itemsSet('ListItemProgressFill', 'fill'),
  AcceptImagesOnly: zoneSet(
    'AcceptImagesOnly',
    `    accept="image/*"
    buttonLabel="Upload photo"
    description="PNG, JPG or GIF images only"
    (filesSelected)="onFiles($event)"
    (filesRejected)="onRejected($event)"`,
    `        accept="image/*"
        buttonLabel="Upload photo"
        description="PNG, JPG or GIF images only"
        onFilesSelected={(files) => console.log(files)}
        onFilesRejected={(files) => console.log('rejected', files)}`,
  ),
  MaxSizeLimit: zoneSet(
    'MaxSizeLimit',
    `    accept="image/png, image/jpeg"
    buttonLabel="Upload poster"
    description="PNG or JPG, max. 1 MB"
    [maxFileSize]="1048576"
    (filesSelected)="onFiles($event)"
    (filesRejected)="onRejected($event)"`,
    `        accept="image/png, image/jpeg"
        buttonLabel="Upload poster"
        description="PNG or JPG, max. 1 MB"
        maxFileSize={1048576}
        onFilesSelected={(files) => console.log(files)}
        onFilesRejected={(files) => console.log('too big', files)}`,
  ),
  DisabledDropZone: zoneSet(
    'DisabledDropZone',
    `    [disabled]="true"
    buttonLabel="Upload poster"
    description="Uploads open after the event is approved"`,
    `        disabled
        buttonLabel="Upload poster"
        description="Uploads open after the event is approved"`,
  ),
};
