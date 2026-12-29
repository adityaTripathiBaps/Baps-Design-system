// Capture the Components overview tile stills, one per component and brand.
//
// WHY THIS EXISTS
//
// The overview (apps/storybook-host/.storybook/blocks/showcase.tsx) is a grid
// of component tiles, primeng.dev/components style: each tile draws its
// component as light line art on a dark panel. The line art is this still,
// greyscaled in CSS. A still is the component's first story
// (a `preview`-tagged one first; the next if that one draws nothing), in dark
// mode, at a 560px-wide viewport so full-width fields come out card-shaped
// rather than as a 1280px line, cropped to what the story paints, at 2x.
//
// USAGE  (Storybook running on :4400)
//
//   node tools/capture-card-stills.mjs
//   ONLY=components-button BRANDS=sampark node tools/capture-card-stills.mjs
//
// Writes apps/storybook-host/card-stills/<componentId>--<brand>.jpg.
// main.ts lists that folder at startup, so restart Storybook to pick up new
// files. Re-run for a component when its first story changes how it looks.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const BASE = process.env.SB_URL ?? 'http://localhost:4400';
const OUT = 'apps/storybook-host/card-stills';
mkdirSync(OUT, { recursive: true });

// Same filter as usableFor() in showcase.tsx: the stories a card is made for.
const usableFor = (brand) => (s) => {
  const tags = s.tags ?? [];
  if (/^interaction/i.test(s.name) || s.id.endsWith('-interaction')) return false;
  if (s.id.endsWith('--docs-anchor')) return false;
  if ((brand === 'sampark' ? /my-?bky/i : /sampark/i).test(s.name)) return false;
  if (tags.includes('ds:comparison')) return false;
  const ds = tags.filter((t) => t.startsWith('ds:'));
  return ds.length === 0 || ds.includes(`ds:${brand}`);
};

const index = await (await fetch(`${BASE}/index.json`)).json();
const stories = Object.values(index.entries).filter(
  (e) => e.type === 'story' && e.title.startsWith('Components/') && (!process.env.ONLY || e.id.includes(process.env.ONLY)),
);

// Same order as useRows() in showcase.tsx: `preview`-tagged first.
const byComponent = (list) => {
  const out = new Map();
  for (const st of list) {
    const key = st.id.split('--')[0];
    out.set(key, [...(out.get(key) ?? []), st]);
  }
  for (const group of out.values()) group.sort((x, y) => Number(!!y.tags?.includes('preview')) - Number(!!x.tags?.includes('preview')));
  return out;
};

// Switch story in place: one Angular boot per brand, not per story.
const show = (page, id) =>
  page.evaluate(
    (id) =>
      new Promise((done) => {
        const ch = window.__STORYBOOK_ADDONS_CHANNEL__;
        const timer = setTimeout(() => finish(false), 15_000);
        const finish = (v) => {
          clearTimeout(timer);
          ch.off('storyRendered', onRendered);
          ch.off('storyErrored', onFail);
          ch.off('storyThrewException', onFail);
          done(v);
        };
        const onRendered = (rid) => (rid === undefined || rid === id) && finish(true);
        const onFail = () => finish(false);
        ch.on('storyRendered', onRendered);
        ch.on('storyErrored', onFail);
        ch.on('storyThrewException', onFail);
        const pv = window.__STORYBOOK_PREVIEW__;
        // The story the page opened on is already drawn; selecting it again renders nothing.
        if (pv.selectionStore?.selection?.storyId === id && document.querySelector('#storybook-root')?.children.length) return finish(true);
        pv.onSetCurrentStory({ storyId: id, viewMode: 'story' });
      }),
    id,
  );

const browser = await chromium.launch();
let count = 0;
const failed = [];
for (const brand of (process.env.BRANDS ?? 'mybky,sampark').split(',')) {
  const groups = byComponent(stories.filter(usableFor(brand)));
  const page = await browser.newPage({ viewport: { width: 560, height: 420 }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/iframe.html?viewMode=story&id=${[...groups.values()][0][0].id}&globals=designSystem:${brand}`);
  await page.waitForFunction(() => window.__STORYBOOK_PREVIEW__?.onSetCurrentStory, null, { timeout: 120_000 });
  // Dark mode: the kit's own dark skin already draws light strokes on a dark
  // ground, which is the tile's look. Inverting a light still lost every pale
  // border and placeholder into the panel.
  await page.evaluate(() => [document.documentElement, document.body].forEach((el) => { el.classList.add('baps-dark'); el.classList.remove('baps-light'); }));
  for (const [componentId, group] of groups) {
    let done = false;
    for (const s of group) {
      if (!(await show(page, s.id))) continue;
      // Again per story: the preview decorator rewrites the mode classes from
      // the globals on a story switch, which left 38 MyBKY stills light.
      await page.evaluate(() => [document.documentElement, document.body].forEach((el) => { el.classList.add('baps-dark'); el.classList.remove('baps-light'); }));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(350); // enter animations
      // Crop to what the story paints, not to #storybook-root: the root is a
      // full-width block, so a button came out as a 1280px strip with the
      // button in one corner, and the card shrank that to a speck.
      const clip = await page.evaluate(() => {
        const r = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
        const add = (b) => {
          if (b.width < 1 || b.height < 1 || b.right < 0 || b.bottom < 0) return;
          r.l = Math.min(r.l, b.left); r.t = Math.min(r.t, b.top);
          r.r = Math.max(r.r, b.right); r.b = Math.max(r.b, b.bottom);
        };
        const clear = (c) => !c || c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c);
        const skip = new Set([document.documentElement, document.body, document.getElementById('storybook-root')]);
        for (const el of document.body.querySelectorAll('*')) {
          if (skip.has(el) || el.closest('#storybook-docs, .sb-wrapper, .sb-errordisplay, .sb-nopreview, .sb-preparing-story, .sb-preparing-docs, script, style')) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
          const paints = /^(IMG|SVG|CANVAS|INPUT|TEXTAREA|SELECT|VIDEO|I|svg)$/.test(el.tagName)
            || !clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none'
            || ['Top', 'Right', 'Bottom', 'Left'].some((s) => parseFloat(cs[`border${s}Width`]) > 0 && !clear(cs[`border${s}Color`]));
          if (paints) add(el.getBoundingClientRect());
        }
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n; (n = walk.nextNode()); ) {
          if (!n.textContent.trim() || n.parentElement.closest('#storybook-docs, .sb-wrapper, script, style')) continue;
          const cs = getComputedStyle(n.parentElement);
          if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
          const range = document.createRange(); range.selectNodeContents(n); add(range.getBoundingClientRect());
        }
        if (r.l === Infinity) return null;
        const pad = 12;
        const x = Math.max(0, Math.floor(r.l - pad)), y = Math.max(0, Math.floor(r.t - pad));
        return { x, y, width: Math.min(innerWidth, Math.ceil(r.r + pad)) - x, height: Math.min(innerHeight, Math.ceil(r.b + pad)) - y };
      });
      if (!clip || clip.width < 4 || clip.height < 4) continue;
      await page.screenshot({ path: `${OUT}/${componentId}--${brand}.jpg`, type: 'jpeg', quality: 75, clip, animations: 'disabled' });
      count++;
      done = true;
      break;
    }
    if (!done) failed.push(`${componentId} ${brand}`);
  }
  await page.close();
  console.log(`[card stills] ${brand}: ${groups.size} components`);
}
await browser.close();
console.log(`[card stills] ${count} written to ${OUT}`);
if (failed.length) console.log(`[card stills] no still for ${failed.length}:\n  ${failed.join('\n  ')}`);
