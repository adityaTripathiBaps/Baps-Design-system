/**
 * ColorPicker's Custom tab is authored markup; this diffs it against the
 * live Angular ColorPicker in both brands (engine: drift-lib.mjs).
 *
 * Left out, because the consumer's script paints them from the value and
 * the snippet says so: the swatch's background-color and the selector's hue
 * background. The handle positions are compared through the inline styles
 * the Custom markup carries for #6466f1, the colour the stories start on.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-color-picker-drift.mjs [--verbose]
 */
import { runDrift } from './drift-lib.mjs';

await runDrift({
  name: 'color-picker',
  snippets: 'libs/ui-kit/src/lib/components/color-picker/color-picker.snippets.ts',
  exportName: 'colorPickerSnippets',
  ready: '.p-colorpicker',
  stories: {
    Basic: { id: 'components-colorpicker--basic' },
    Inline: { id: 'components-colorpicker--inline' },
    Disabled: { id: 'components-colorpicker--disabled' },
  },
  parts: [
    ['root', '.p-colorpicker'],
    ['preview', '.p-colorpicker-preview'],
    ['panel', '.p-colorpicker-panel'],
    ['content', '.p-colorpicker-content'],
    ['selector', '.p-colorpicker-color-selector'],
    ['background', '.p-colorpicker-color-background'],
    ['handle', '.p-colorpicker-color-handle'],
    ['hue', '.p-colorpicker-hue'],
    ['hueHandle', '.p-colorpicker-hue-handle'],
  ],
  skip: ['preview.backgroundColor', 'selector.backgroundColor'],
});
