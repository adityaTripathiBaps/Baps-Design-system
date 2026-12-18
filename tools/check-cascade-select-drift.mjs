/**
 * CascadeSelect's Custom tab is authored markup; this diffs it against the
 * live Angular CascadeSelect in both brands (engine: drift-lib.mjs).
 *
 * The stories carry more countries, states and cities than the Custom
 * markup, and wrap each field in an 18rem label. So options compare the
 * first two per level, and widths and heights that follow from the content
 * or the page layout (field width, panel and list size) are left out. Basic
 * shows the panel open on United States › New Jersey with Robbinsville
 * focused; the Angular story is walked there by keyboard.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-cascade-select-drift.mjs [--verbose]
 */
import { runDrift } from './drift-lib.mjs';

// Keyboard, as a user walks it (measured in the live story): opening
// focuses the input with nothing active; ArrowDown activates United States
// and shows its states; ArrowRight moves into New Jersey and shows its
// cities; ArrowRight again focuses Robbinsville, the state the Custom
// markup shows.
const openNewJersey = async (page) => {
  await page.locator('.p-cascadeselect').first().click();
  await page.waitForSelector('.p-cascadeselect-overlay');
  for (const key of ['ArrowDown', 'ArrowRight', 'ArrowRight']) {
    await page.keyboard.press(key);
    await page.waitForTimeout(150);
  }
  await page.locator('.p-cascadeselect-option.p-focus', { hasText: 'Robbinsville' }).waitFor();
};

const L1 = '.p-cascadeselect-list-container > .p-cascadeselect-list > li:nth-child(-n+2)';
const L2 = `${L1} > ul > li:nth-child(-n+2)`;
const L3 = `${L2} > ul > li:nth-child(-n+2)`;

await runDrift({
  name: 'cascade-select',
  snippets: 'libs/ui-kit/src/lib/components/cascade-select/cascade-select.snippets.ts',
  exportName: 'cascadeSelectSnippets',
  ready: '.p-cascadeselect',
  stories: {
    Basic: { id: 'components-cascadeselect--basic', open: openNewJersey },
    LoadingAndClear: { id: 'components-cascadeselect--loading-and-clear' },
    Sizes: { id: 'components-cascadeselect--sizes' },
    States: { id: 'components-cascadeselect--states' },
  },
  parts: [
    ['root', '.p-cascadeselect'],
    ['label', '.p-cascadeselect-label'],
    ['clear', '.p-cascadeselect-clear-icon'],
    ['dropdown', '.p-cascadeselect-dropdown'],
    ['overlay', 'body > .p-cascadeselect-overlay, .p-cascadeselect-overlay.p-component-overlay'],
    ['level1', `${L1} > .p-cascadeselect-option-content`],
    ['level2', `${L2} > .p-cascadeselect-option-content`],
    ['level3', `${L3} > .p-cascadeselect-option-content`],
    ['sublist', `${L1} > ul`],
  ],
  skip: [
    // The clear control is a <button class="… baps-selection-clear"> in Custom
    // and React, so the keyboard reaches it; Angular draws a bare svg. The kit
    // makes the button flex; its box, ink and place match.
    'clear.display',
    'root.width',
    'label.width',
    'overlay.width',
    'overlay.height',
    'sublist.width',
    'sublist.height',
    'level1.width',
    'level2.width',
    'level3.width',
  ],
});
