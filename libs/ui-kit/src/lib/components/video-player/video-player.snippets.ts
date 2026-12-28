/**
 * Framework snippets for the Video player docs page.
 *
 *   size="lg"                  -> baps-video-player--lg   sm | md | lg
 *   [thumbnailOverlay]="true"  -> baps-video-player__cover--overlay
 *
 * No Custom tab: the controls are behaviour (play state, seeking, volume,
 * keyboard), not markup. Use the component.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('video-player', false, '@org/ui-kit-react/styles')}

import { BapsVideoPlayer } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `'use client';

${SETUP}

export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const SRC = `src="/media/sign-up-walkthrough.webm" thumbnail="/media/sign-up-walkthrough.jpg" label="Sign-up walkthrough"`;

export const videoPlayerSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-video-player ${SRC} />`,
    ...examples('TrainingVideo', `    <BapsVideoPlayer ${SRC} />`),
  },
  Example: {
    primeng: `<baps-video-player ${SRC} size="lg" />
<strong>Volunteer training: the sign-up form</strong>
<span>How a volunteer opens and completes the seva sign-up dialog.</span>`,
    ...examples(
      'VolunteerTraining',
      `    <>
      <BapsVideoPlayer ${SRC} size="lg" />
      <strong>Volunteer training: the sign-up form</strong>
      <span>How a volunteer opens and completes the seva sign-up dialog.</span>
    </>`,
    ),
  },
  Small: {
    primeng: `<baps-video-player ${SRC} size="sm" />`,
    ...examples('SmallPlayer', `    <BapsVideoPlayer ${SRC} size="sm" />`),
  },
  Medium: {
    primeng: `<baps-video-player ${SRC} />`,
    ...examples('MediumPlayer', `    <BapsVideoPlayer ${SRC} size="md" />`),
  },
  Large: {
    primeng: `<baps-video-player ${SRC} size="lg" />`,
    ...examples('LargePlayer', `    <BapsVideoPlayer ${SRC} size="lg" />`),
  },
  ThumbnailOverlay: {
    primeng: `<baps-video-player ${SRC} [thumbnailOverlay]="true" />`,
    ...examples('PlayerWithOverlay', `    <BapsVideoPlayer ${SRC} thumbnailOverlay />`),
  },
};
