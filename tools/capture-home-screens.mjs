// Capture the full-screen pictures the Storybook Home page shows
// (apps/storybook-host/.storybook/blocks/home.tsx): real pattern screens,
// per brand and mode, as the hero wall, product cards and showcase.
//
// USAGE  (Storybook running)
//
//   node tools/capture-home-screens.mjs
//   SB_URL=http://[::1]:4401 node tools/capture-home-screens.mjs
//
// Writes apps/storybook-host/card-stills/screen-<name>--<brand>[-dark].jpg.
// main.ts lists that folder at startup, so restart Storybook to pick up new
// files. Re-run when a pattern screen changes how it looks.
import { chromium } from '@playwright/test';

const BASE = process.env.SB_URL ?? 'http://localhost:4400';
const OUT = 'apps/storybook-host/card-stills';

// name -> [story id, viewport]. A function picks a per-brand story. All
// 16:10, sized so the screen's content fills the frame: the form and login
// are small cards and would be mostly empty ground at 1280px. Only stories
// that follow the brand toggle; Sampark-only ones (data management, date
// filter, delete confirmation) would draw Sampark red in the MyBKY view.
const SCREENS = {
  dashboard: ['patterns-dashboard--default', [1280, 800]],
  table: ['components-table--full-listing-page', [1280, 800]],
  colour: [
    (brand) =>
      brand === 'sampark'
        ? 'foundations-colour--sampark-brand'
        : 'foundations-colour--my-bky',
    [1280, 800],
  ],
  form: ['patterns-crud-form--default', [640, 400]],
  login: ['patterns-login--default', [768, 480]],
  theme: ['foundations-theme-preview--components', [1280, 800]],
  type: ['foundations-typography--type-scale', [1280, 800]],
  icons: ['foundations-icons--in-context', [1280, 800]],
};

const browser = await chromium.launch();
let count = 0;
for (const brand of ['mybky', 'sampark']) {
  for (const dark of [false, true]) {
    const page = await browser.newPage();
    for (const [name, [story, [width, height]]] of Object.entries(SCREENS)) {
      const id = typeof story === 'function' ? story(brand) : story;
      await page.setViewportSize({ width, height });
      await page.goto(
        `${BASE}/iframe.html?viewMode=story&id=${id}&globals=designSystem:${brand}`,
        { timeout: 300_000 },
      );
      await page.waitForFunction(
        () => document.querySelector('#storybook-root')?.children.length,
        null,
        { timeout: 300_000 },
      );
      // The mode class is set after the decorator runs, so it survives it.
      await page.evaluate(
        (d) =>
          [document.documentElement, document.body].forEach((el) => {
            el.classList.toggle('baps-dark', d);
            el.classList.toggle('baps-light', !d);
          }),
        dark,
      );
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800); // enter animations, overlays
      await page.screenshot({
        path: `${OUT}/screen-${name}--${brand}${dark ? '-dark' : ''}.jpg`,
        type: 'jpeg',
        quality: 70,
        animations: 'disabled',
      });
      count++;
    }
    await page.close();
  }
}
await browser.close();
console.log(`[home screens] ${count} written to ${OUT}`);
