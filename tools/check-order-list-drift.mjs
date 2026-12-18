/**
 * OrderList's Custom tab is authored markup; this diffs it against the live
 * Angular OrderList in both brands (engine: drift-lib.mjs).
 *
 * The story lists six steps and the Custom markup four, so rows compare
 * first four against first four, and the list's own height (which follows
 * the row count) is left out. The Custom markup shows the second row
 * selected; the Angular story is clicked into the same state, then blurred,
 * because Custom shows no focus ring. What sits inside a row is the item
 * template, the consumer's (the story's is demo markup), so only the row
 * itself is compared.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-order-list-drift.mjs [--verbose]
 */
import { runDrift } from './drift-lib.mjs';

const selectSecond = async (page) => {
  await page.locator('.p-listbox-option').nth(1).click();
  await page.evaluate(() => document.activeElement?.blur());
};
const ROWS = ':is(.p-listbox-option):nth-child(-n+4)';

await runDrift({
  name: 'order-list',
  snippets: 'libs/ui-kit/src/lib/components/order-list/order-list.snippets.ts',
  exportName: 'orderListSnippets',
  ready: '.p-orderlist .p-listbox-option',
  stories: {
    Basic: { id: 'components-orderlist--basic', open: selectSecond },
    Filter: { id: 'components-orderlist--filter', open: selectSecond },
    ControlsRight: { id: 'components-orderlist--controls-right', open: selectSecond },
  },
  parts: [
    ['root', '.p-orderlist'],
    ['controls', '.p-orderlist-controls'],
    ['button', '.p-orderlist-controls button'],
    ['listbox', '.p-orderlist .p-listbox'],
    ['header', '.p-listbox-header'],
    ['filter', '.p-listbox-filter'],
    ['list', '.p-listbox-list'],
    ['row', ROWS],
  ],
  skip: ['root.height', 'listbox.height', 'list.height', 'controls.height'],
});
