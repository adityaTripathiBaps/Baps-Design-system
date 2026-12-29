/**
 * HomePage — the Storybook landing page, laid out after untitledui.com's home
 * page and rebuilt on this kit's own words, pictures and tokens:
 *
 *   hero        split: lead on the left, a tilted wall of real component
 *               stills on the right that widens across the page as you scroll
 *   reel        "Built for every …" with a scroll-highlighted word list
 *   stats       live counts read off the story index, icon set and tokens
 *   products    Angular kit, React kit, tokens and icons
 *   brands      the same component in both brands, in a striped frame
 *   faq         native <details>
 *   cta
 *
 * Motion follows design-language.md: nothing plays on its own. Every effect is
 * a CSS scroll-driven animation (scroll() / view() timelines), so it moves
 * only while the reader scrolls, stops when they stop, and is switched off by
 * prefers-reduced-motion and by browsers without scroll timelines, which get
 * the finished layout. The hero wall's widening is not parallax: it is one
 * layer moving 1:1 with the scroll position, not layers at different speeds,
 * and it plays nothing on its own (user decision 2026-12-29). Styles live in ../../src/_docs-shell.scss (.baps-home).
 */
import { useEffect, useState } from 'react';
import { BAPS_ICONS } from '@org/ui-kit';
import { TOKENS, useTheme } from './foundations';
import { CARD_STILLS, loadIndex } from './showcase';
import { storybookUrl } from './prompt';

const docs = (id: string) => storybookUrl(`/docs/${id}--docs`);

/* Components that read well as a small still, in wall order. Filtered against
   the stills on disk, so a missing one leaves a gap in the list, not a 404. */
const WALL = [
  'button',
  'select',
  'datepicker',
  'table',
  'dialog',
  'tabs',
  'toast',
  'card',
  'checkbox',
  'stepper',
  'avatar',
  'tag',
  'slider',
  'toggleswitch',
  'pagination',
  'timeline',
  'menu',
  'rating',
  'progressbar',
  'breadcrumb',
  'multiselect',
  'inputotp',
  'chip',
  'badge',
];

const WORDS = [
  'member database.',
  'event registration.',
  'donation desk.',
  'Satsang app.',
  'admin dashboard.',
];

const FAQ: Array<[string, string]> = [
  [
    'Which brand should my app use?',
    'One, never both. An app renders MyBKY or Sampark, chosen with a root class and the brand inputs. The toolbar here switches the whole site so you can judge either.',
  ],
  [
    'Angular or React?',
    'Angular apps use @org/ui-kit, standalone components over PrimeNG 21. React and Next.js apps use @org/ui-kit-react, which has no Angular or PrimeNG at runtime. Both read the same tokens and the same CSS.',
  ],
  [
    'Can I use it without a framework?',
    'Yes, for styling. Plain HTML loads @org/tokens/css, @org/ui-kit/styles and the icon set, and writes the documented markup. Behaviour such as overlays and keyboard handling comes from a framework package.',
  ],
  [
    'Is dark mode supported?',
    'Yes, in both brands. Every surface, text and border colour has a measured dark value, switched by the .baps-dark class.',
  ],
  [
    'Where do colours, spacing and type come from?',
    'Design tokens, built by Style Dictionary into CSS custom properties, SCSS and TypeScript. Components never hard-code a value a token carries.',
  ],
  [
    'Something is missing. What now?',
    'Check Known gaps and Component status first. If it is not listed, raise it with the design system team rather than patching CSS in your app.',
  ],
];

const Check = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 12.5 10 17l9-10"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Chevron = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="m6 4 4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const useCounts = () => {
  const [counts, setCounts] = useState<{
    components: number;
    examples: number;
  }>();
  useEffect(() => {
    let live = true;
    void loadIndex().then((all) => {
      const inComponents = all.filter(
        (e) =>
          e.title.startsWith('Components/') &&
          e.title !== 'Components/Overview',
      );
      const components = new Set(
        inComponents.filter((e) => e.type === 'docs').map((e) => e.title),
      ).size;
      const examples = inComponents.filter((e) => e.type === 'story').length;
      if (live) setCounts({ components, examples });
    });
    return () => {
      live = false;
    };
  }, []);
  return counts;
};

const Still = ({ id, brand }: { id: string; brand: string }) => {
  const file = `components-${id}--${brand}.jpg`;
  return CARD_STILLS.has(file) ? (
    <span className="baps-home__tile">
      <img src={`card-stills/${file}`} alt="" loading="lazy" />
    </span>
  ) : null;
};

export const HomePage = () => {
  const { brand } = useTheme();
  const counts = useCounts();
  const brandName = brand === 'sampark' ? 'Sampark' : 'MyBKY';

  const stats = [
    {
      value: counts?.components,
      label: 'Components',
      body: 'Angular wrappers over PrimeNG 21, each with docs, tests and both brands.',
    },
    {
      value: counts?.examples,
      label: 'Live examples',
      body: 'Every example runs here, in the brand and mode you pick in the toolbar.',
    },
    {
      value: TOKENS.length,
      label: 'Design tokens',
      body: 'Colour, type, spacing, radius, shadow and motion, from one source.',
    },
    {
      value: Object.keys(BAPS_ICONS).length,
      label: 'Icons',
      body: 'A stroke icon set drawn for product UI, ready in every framework.',
    },
  ];

  return (
    <div className="baps-home">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="baps-home__hero" aria-labelledby="baps-home-title">
        <div className="baps-home__lead">
          <a
            className="baps-home__badge"
            href={docs('getting-started-installation')}
            target="_top"
          >
            <span className="baps-home__dot" aria-hidden="true" />
            Angular 21 and React 19 <Chevron />
          </a>
          <h1 id="baps-home-title">
            One design system for every BAPS application
          </h1>
          <p>
            Components, tokens and icons for MyBKY and Sampark. Design it once,
            build it the same way in Angular, React or plain HTML, and ship
            screens that look and behave alike.
          </p>
          <ul className="baps-home__brands" aria-label="Brands">
            <li className="baps-home__brand baps-home__brand--mybky">MyBKY</li>
            <li className="baps-home__brand baps-home__brand--sampark">
              Sampark
            </li>
            <li className="baps-home__brand-note">
              Light and dark, WCAG AA in both
            </li>
          </ul>
          <div className="baps-home__actions">
            <a
              className="baps-home__btn"
              href={docs('components-overview')}
              target="_top"
            >
              Browse components
            </a>
            <a
              className="baps-home__btn"
              href={docs('foundations-design-tokens')}
              target="_top"
            >
              Design tokens
            </a>
            <a
              className="baps-home__btn baps-home__btn--primary"
              href={docs('getting-started-installation')}
              target="_top"
            >
              Get started
            </a>
          </div>
        </div>
        <div className="baps-home__wall" aria-hidden="true">
          <div className="baps-home__wall-grid">
            {WALL.map((id) => (
              <Still key={id} id={id} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Reel ──────────────────────────────────────────────────────── */}
      <section className="baps-home__reel" aria-label="Who it is for">
        <h2>
          Built for every
          <span className="baps-home__words">
            {WORDS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </span>
        </h2>
        <p>
          The same building blocks behind every member, event and seva screen,
          so a form in one app reads like a form in the next.
        </p>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────── */}
      <ul className="baps-home__stats">
        {stats.map((s) => (
          <li key={s.label} className="baps-home__reveal">
            <strong>
              {s.value === undefined ? '…' : `${s.value.toLocaleString()}`}
            </strong>
            <span className="baps-home__stat-label">{s.label}</span>
            <span>{s.body}</span>
          </li>
        ))}
      </ul>

      {/* ── Products ──────────────────────────────────────────────────── */}
      <section
        className="baps-home__section"
        aria-labelledby="baps-home-products"
      >
        <header className="baps-home__head baps-home__reveal">
          <span className="baps-home__eyebrow">BAPS design system</span>
          <h2 id="baps-home-products">Design fast. Build consistently.</h2>
          <p>
            Pick the package your app is written in. The look, the tokens and
            the behaviour are the same in each.
          </p>
        </header>
        <div className="baps-home__cards">
          {[
            {
              id: 'datepicker',
              title: 'Angular UI kit',
              body: 'Standalone baps-* components over PrimeNG 21, with the MyBKY and Sampark presets built in.',
              link: 'Using the components',
              href: docs(
                'getting-started-using-the-components-in-your-project',
              ),
            },
            {
              id: 'table',
              title: 'React UI kit',
              body: 'Typed React 19 components that render the same markup and CSS, with no Angular or PrimeNG at runtime.',
              link: 'Installation',
              href: docs('getting-started-installation'),
            },
            {
              id: 'tag',
              title: 'Tokens and icons',
              body: 'Style Dictionary tokens as CSS, SCSS and TypeScript, plus the kit icon set, for any stack.',
              link: 'Design tokens',
              href: docs('foundations-design-tokens'),
            },
          ].map((c) => (
            <article
              key={c.title}
              className="baps-home__card baps-home__reveal"
            >
              <div className="baps-home__card-media">
                <Still id={c.id} brand={brand} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <a href={c.href} target="_top">
                {c.link} <Chevron />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ── Brands ────────────────────────────────────────────────────── */}
      <section className="baps-home__frame" aria-labelledby="baps-home-brands">
        <header className="baps-home__head baps-home__reveal">
          <span className="baps-home__eyebrow">Two brands, one API</span>
          <h2 id="baps-home-brands">Switch the brand, keep the code</h2>
          <p>
            MyBKY and Sampark differ in colour, shape and density, not in
            markup. You are viewing {brandName}: change it in the toolbar and
            every page follows.
          </p>
        </header>
        <div className="baps-home__compare">
          {(['mybky', 'sampark'] as const).map((b) => (
            <figure key={b} className="baps-home__reveal">
              <div className="baps-home__compare-media">
                <Still id="button" brand={b} />
              </div>
              <figcaption>{b === 'mybky' ? 'MyBKY' : 'Sampark'}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="baps-home__checks">
          {[
            'Same component, same inputs',
            'Tokens resolve per brand',
            'Dark mode in both',
          ].map((t) => (
            <li key={t}>
              <Check /> {t}
            </li>
          ))}
        </ul>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section
        className="baps-home__section baps-home__faq"
        aria-labelledby="baps-home-faq"
      >
        <header className="baps-home__head">
          <span className="baps-home__eyebrow">FAQs</span>
          <h2 id="baps-home-faq">Frequently asked questions</h2>
          <p>Short answers. The Getting Started guides have the detail.</p>
        </header>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="baps-home__cta" aria-labelledby="baps-home-cta">
        <h2 id="baps-home-cta">Start building</h2>
        <p>
          Install the package, register the preset and drop in your first
          component.
        </p>
        <div className="baps-home__actions">
          <a
            className="baps-home__btn"
            href={docs('guidelines-known-gaps')}
            target="_top"
          >
            Known gaps
          </a>
          <a
            className="baps-home__btn baps-home__btn--primary"
            href={docs('getting-started-installation')}
            target="_top"
          >
            Installation guide
          </a>
        </div>
      </section>
    </div>
  );
};
