/**
 * Skeleton's Custom tab is authored markup; this diffs it against the live
 * Angular skeleton in both brands (engine: drift-lib.mjs).
 *
 * The Custom markup is the rendered DOM with Angular's and PrimeNG's
 * bookkeeping attributes removed, so every skeleton compares by index.
 * The shimmer is an animated ::after and is not compared; its keyframes ship
 * in the skeleton partial.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-skeleton-drift.mjs [--verbose]
 */
import { runDrift } from './drift-lib.mjs';

await runDrift({
  name: 'skeleton',
  snippets: 'libs/ui-kit/src/lib/components/skeleton/skeleton.snippets.ts',
  exportName: 'skeletonSnippets',
  ready: '.p-skeleton',
  stories: {
    Default: { id: 'components-skeleton--default' },
    Circle: { id: 'components-skeleton--circle' },
    Static: { id: 'components-skeleton--static' },
    ListItem: { id: 'components-skeleton--list-item' },
    Card: { id: 'components-skeleton--card' },
  },
  parts: [
    ['host', 'baps-skeleton'],
    ['skeleton', '.p-skeleton'],
  ],
});
