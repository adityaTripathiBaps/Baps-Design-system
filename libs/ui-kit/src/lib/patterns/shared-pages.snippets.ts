/**
 * Shared page templates — Untitled UI "Shared page examples" rebuilt from
 * baps-* parts: log in, sign up, verification, forgot password, 404 / error
 * and email templates. Keyed by story export, one map per page family.
 *
 * Every example is written ONCE as a tree of parts and printed twice, as
 * Angular (the story template and the PrimeNG tab) and as React JSX. That is
 * what keeps 69 layouts in step across two frameworks: a fix to a part lands
 * in every page that uses it, in both outputs.
 *
 * Layout classes (.baps-auth, .baps-error-page, .baps-email) come from
 * styles/components/shared-pages/_shared-pages.scss. Every control is an
 * existing kit component.
 *
 * No Custom tab: every page composes wrapped PrimeNG components.
 */
import { setupFor, type SnippetSet } from '../docs/snippet-setup';

export type { SnippetSet };

// ─────────────────────────────────────────────────────────────────────────────
// The printer: one tree, two syntaxes
// ─────────────────────────────────────────────────────────────────────────────

/** One piece of markup in both syntaxes. */
export interface Markup {
  ng: string;
  jsx: string;
}

type Kid = Markup | string | false | undefined;
type Attrs = string | Markup;

const pad = (s: string) =>
  s
    .split('\n')
    .map((l) => (l ? `  ${l}` : l))
    .join('\n');

const VOID = new Set(['img', 'input']);

const pick = (k: Markup | string, side: keyof Markup) =>
  typeof k === 'string' ? k : k[side];

/**
 * An element. `tag` is the same in both syntaxes for native elements and a
 * pair for kit components (`baps-card` / `BapsCard`). `class` becomes
 * `className` in JSX; `attrs` is either shared text or a per-syntax pair.
 */
function node(
  tag: string | Markup,
  cls: string,
  kids: Kid[] = [],
  attrs: Attrs = '',
): Markup {
  const out = (side: keyof Markup): string => {
    const name = pick(tag, side);
    const a = pick(attrs, side);
    const head = `<${name}${cls ? ` ${side === 'ng' ? 'class' : 'className'}="${cls}"` : ''}${a ? ` ${a}` : ''}`;
    const list = kids.filter((k): k is Markup | string => !!k);
    if (VOID.has(name) || (!list.length && typeof tag !== 'string'))
      return `${head} />`;
    if (list.every((k) => typeof k === 'string'))
      return `${head}>${list.join(' ')}</${name}>`;
    return `${head}>\n${list.map((k) => pad(pick(k, side))).join('\n')}\n</${name}>`;
  };
  return { ng: out('ng'), jsx: out('jsx') };
}

const el = (tag: string, cls: string, kids: Kid[] = [], attrs: Attrs = '') =>
  node(tag, cls, kids, attrs);

/** A self-closing kit component with per-syntax attributes. */
const kit = (ng: string, jsx: string): Markup => ({ ng, jsx });

/** Shared setup block; React gets the whole-kit stylesheet. */
const SETUP = setupFor('shared-pages', false, '@org/ui-kit-react/styles');

/**
 * Builds the SnippetSet for one page. `data` is a JS preface both outputs
 * need (a carousel's slides): a comment in the Angular snippet, a `const` in
 * React.
 */
function page(
  root: Markup,
  data?: { name: string; value: string },
): SnippetSet {
  const names = [
    ...new Set([...root.jsx.matchAll(/<(Baps[A-Za-z]+)/g)].map((m) => m[1])),
  ].sort();
  const interactive = /BapsPassword|BapsInputOtp|BapsCarousel/.test(root.jsx);
  const pre = data ? `const ${data.name} = ${data.value};\n\n` : '';
  const body = (fn: string) => `${SETUP}

import { ${names.join(', ')} } from '@org/ui-kit-react';

${pre}${fn} {
  return (
${pad(pad(root.jsx))}
  );
}`;
  return {
    primeng: data
      ? `${root.ng}\n\n<!-- In the component: ${data.name} = ${data.value.replace(/\n\s*/g, ' ')}; -->`
      : root.ng,
    react: body('export function Example()'),
    next: `'use client';\n\n${body('export default function Page()')}`,
    ...(interactive ? { interactive: true } : {}),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Parts
// ─────────────────────────────────────────────────────────────────────────────

const logo = (cls = 'baps-page-logo') =>
  el('img', cls, [], 'src="/favicon.svg" alt="BAPS"');

type ButtonKind = 'primary' | 'secondary' | 'ghost' | 'link';

/**
 * `fluid` is Angular-only: the React button is itself the flex item and
 * stretches with the column; the Angular host stretches but its inner
 * p-button needs `[fluid]`.
 */
function button(
  label: string,
  kind: ButtonKind = 'primary',
  o: { icon?: string; fluid?: boolean } = {},
): Markup {
  const icon = o.icon ? ` icon="${o.icon}"` : '';
  const ngKind = {
    primary: '',
    secondary: ' severity="secondary" [outlined]="true"',
    ghost: ' severity="secondary" [text]="true"',
    link: ' [link]="true"',
  }[kind];
  const jsxKind = {
    primary: '',
    secondary: ' severity="secondary" outlined',
    ghost: ' variant="ghost" severity="secondary"',
    link: ' variant="link"',
  }[kind];
  return kit(
    `<baps-button label="${label}"${icon}${ngKind}${o.fluid ? ' [fluid]="true"' : ''} />`,
    `<BapsButton label="${label}"${icon}${jsxKind} />`,
  );
}

const link = (label: string, href: string) =>
  node({ ng: 'baps-link', jsx: 'BapsLink' }, '', [label], `href="${href}"`);

const featured = (
  icon: string,
  theme = 'modern',
  severity = 'grey',
  size = 'lg',
) =>
  kit(
    `<baps-featured-icon icon="${icon}" theme="${theme}" severity="${severity}" size="${size}" />`,
    `<BapsFeaturedIcon icon="${icon}" theme="${theme}" severity="${severity}" size="${size}" />`,
  );

const label = (id: string, text: string, cls = '') =>
  el('label', cls, [text], { ng: `for="${id}"`, jsx: `htmlFor="${id}"` });

function input(
  id: string,
  type: string,
  autocomplete: string,
  placeholder: string,
  describedBy?: string,
): Markup {
  const d = describedBy ? ` aria-describedby="${describedBy}"` : '';
  return kit(
    `<input id="${id}" bapsInputText type="${type}" autocomplete="${autocomplete}" placeholder="${placeholder}"${d} [fluid]="true" />`,
    `<BapsInputText id="${id}" type="${type}" autoComplete="${autocomplete}" placeholder="${placeholder}"${d} fluid />`,
  );
}

const field = (
  id: string,
  text: string,
  type: string,
  autocomplete: string,
  placeholder: string,
  hint?: string,
) =>
  el('div', 'baps-auth__field', [
    label(id, text),
    input(id, type, autocomplete, placeholder, hint ? `${id}-hint` : undefined),
    hint && el('small', 'input-hint', [hint], `id="${id}-hint"`),
  ]);

/** baps-password with the show / hide toggle. It has no aria-describedby
 *  input, so a hint sits next to it unlinked (reported as a kit gap). */
const password = (
  id: string,
  text: string,
  autocomplete: string,
  hint?: string,
) =>
  el('div', 'baps-auth__field', [
    label(id, text),
    kit(
      `<baps-password inputId="${id}" autocomplete="${autocomplete}" placeholder="••••••••" [toggleMask]="true" [feedback]="false" [fluid]="true" />`,
      `<BapsPassword inputId="${id}" autoComplete="${autocomplete}" placeholder="••••••••" toggleMask feedback={false} fluid />`,
    ),
    hint && el('small', 'input-hint', [hint]),
  ]);

const checkbox = (id: string, text: string) =>
  kit(
    `<baps-checkbox inputId="${id}" label="${text}" />`,
    `<BapsCheckbox id="${id}" label="${text}" />`,
  );

const social = (s: string, text?: string, iconOnly = false) => {
  const l = text ? ` label="${text}"` : '';
  return kit(
    `<baps-social-button social="${s}"${l}${iconOnly ? ' [iconOnly]="true"' : ''} />`,
    `<BapsSocialButton social="${s}"${l}${iconOnly ? ' iconOnly' : ''} />`,
  );
};

const divider = (text: string) =>
  node(
    { ng: 'baps-divider', jsx: 'BapsDivider' },
    '',
    [text],
    'align="center"',
  );

const otp = (id: string, length: number) =>
  kit(
    `<baps-input-otp inputId="${id}" [length]="${length}" size="lg" />`,
    `<BapsInputOtp inputId="${id}" length={${length}} size="lg" />`,
  );

const skeleton = (width: string, height: string) =>
  kit(
    `<baps-skeleton width="${width}" height="${height}" animation="none" />`,
    `<BapsSkeleton width="${width}" height="${height}" animation="none" />`,
  );

/** A product frame drawn from skeletons; decorative, so hidden from AT. */
const mockup = () =>
  el(
    'div',
    'baps-page-mockup',
    [
      skeleton('40%', '1.5rem'),
      skeleton('100%', '0.75rem'),
      skeleton('85%', '0.75rem'),
      skeleton('100%', '8rem'),
      skeleton('60%', '0.75rem'),
    ],
    'aria-hidden="true"',
  );

const PHOTO = {
  sabha: 'https://primefaces.org/cdn/primeng/images/galleria/galleria1.jpg',
  mandir: 'https://primefaces.org/cdn/primeng/images/galleria/galleria2.jpg',
  seva: 'https://primefaces.org/cdn/primeng/images/galleria/galleria3.jpg',
  festival: 'https://primefaces.org/cdn/primeng/images/galleria/galleria4.jpg',
};

const img = (src: string, alt = '', cls = '') =>
  el('img', cls, [], `src="${src}" alt="${alt}"`);

const QUOTE = {
  text: 'Signing up for Annakut seva took two minutes. Our whole mandal was on the rota by the evening.',
  name: 'Hetal Patel',
  role: 'Seva coordinator, Leicester mandir',
};

const quote = (q = QUOTE) =>
  el('figure', '', [
    el('blockquote', 'baps-auth__quote', [q.text]),
    el('figcaption', 'baps-auth__cite', [q.name, el('span', '', [q.role])]),
  ]);

/** The carousel slides. Exported so the stories bind the same data the snippets print. */
export const SHARED_PAGE_QUOTES = [
  {
    text: 'Signing up for Annakut seva took two minutes.',
    name: 'Hetal Patel',
    role: 'Seva coordinator',
  },
  {
    text: 'Every volunteer sees their shift the moment it changes.',
    name: 'Rakesh Shah',
    role: 'Parking seva lead',
  },
  {
    text: 'Our Diwali rota used to live in six spreadsheets.',
    name: 'Nisha Desai',
    role: 'Kitchen seva',
  },
];

const QUOTES = {
  name: 'quotes',
  value: `[
${SHARED_PAGE_QUOTES.map((q) => `  { text: '${q.text}', name: '${q.name}', role: '${q.role}' },`).join('\n')}
]`,
};

/** Quotes that rotate: baps-carousel over the `quotes` array. */
const carousel = (): Markup => ({
  ng: `<baps-carousel [value]="quotes" [numVisible]="1" [circular]="true">
  <ng-template pTemplate="item" let-quote>
    <figure>
      <blockquote class="baps-auth__quote">{{ quote.text }}</blockquote>
      <figcaption class="baps-auth__cite">{{ quote.name }}<span>{{ quote.role }}</span></figcaption>
    </figure>
  </ng-template>
</baps-carousel>`,
  jsx: `<BapsCarousel
  value={quotes}
  numVisible={1}
  circular
  item={(quote) => (
    <figure>
      <blockquote className="baps-auth__quote">{quote.text}</blockquote>
      <figcaption className="baps-auth__cite">
        {quote.name}
        <span>{quote.role}</span>
      </figcaption>
    </figure>
  )}
/>`,
});

// ── Auth page assembly ──────────────────────────────────────────────────────

interface HeaderOpts {
  title: string;
  text: string;
  /** Featured icon in place of the logo (verification, reset flows). */
  icon?: string;
  /** No mark at all (minimal, and pages that already show it in a top bar). */
  bare?: boolean;
  /** Illustration in place of the logo. */
  illustration?: boolean;
}

const header = (o: HeaderOpts) =>
  el('div', 'baps-auth__header', [
    !o.bare &&
      (o.illustration
        ? kit(
            `<baps-illustration type="cloud" size="md" icon="user" />`,
            `<BapsIllustration type="cloud" size="md" icon="user" />`,
          )
        : o.icon
          ? featured(o.icon)
          : logo()),
    el('div', 'baps-auth__heading', [
      el('h1', 'baps-auth__title', [o.title]),
      el('p', 'baps-auth__text', [o.text]),
    ]),
  ]);

const footer = (text: string, linkText: string, href: string) =>
  el('p', 'baps-auth__footer', [text, link(linkText, href)]);

const backToLogin = () =>
  el('div', 'baps-auth__footer', [
    button('Back to log in', 'ghost', { icon: 'arrow-left' }),
  ]);

const form = (fields: Kid[], actions: Kid[], extra?: Kid) =>
  el('form', 'baps-auth__form', [
    el('div', 'baps-auth__fields', fields),
    extra,
    el('div', 'baps-auth__actions', actions),
  ]);

const card = (kids: Kid[]) =>
  node({ ng: 'baps-card', jsx: 'BapsCard' }, '', kids);

const topbar = () =>
  el('header', 'baps-auth__topbar', [
    logo(),
    el(
      'nav',
      'baps-auth__nav',
      [
        link('Mandirs', '/mandirs'),
        link('Events', '/events'),
        link('Seva', '/seva'),
      ],
      'aria-label="Main"',
    ),
    el('div', 'baps-auth__topbar-actions', [
      button('Log in', 'ghost'),
      button('Sign up'),
    ]),
  ]);

const bar = () =>
  el('footer', 'baps-auth__bar', [
    el('span', '', ['© BAPS 2026']),
    link('help@baps.dev', 'mailto:help@baps.dev'),
  ]);

type Aside =
  | 'quote'
  | 'mockup'
  | 'mockup-quote'
  | 'image'
  | 'inset'
  | 'image-quote'
  | 'inset-quote'
  | 'carousel'
  | 'accent-carousel'
  | 'accent-mockup'
  | 'accent-quote';

function aside(kind: Aside): Markup {
  const A = (mod: string, kids: Kid[], hidden = false) =>
    el(
      'aside',
      `baps-auth__aside${mod ? ` baps-auth__aside--${mod}` : ''}`,
      kids,
      hidden ? 'aria-hidden="true"' : '',
    );
  switch (kind) {
    case 'quote':
      return A('', [quote()]);
    case 'mockup':
      return A('', [mockup()], true);
    case 'mockup-quote':
      return A('', [quote(), mockup()]);
    case 'image':
      return A('image', [img(PHOTO.sabha)], true);
    case 'inset':
      return A('image baps-auth__aside--inset', [img(PHOTO.mandir)], true);
    case 'image-quote':
      return A('image', [img(PHOTO.festival), quote()]);
    case 'inset-quote':
      return A('image baps-auth__aside--inset', [img(PHOTO.seva), quote()]);
    case 'carousel':
      return A('', [carousel()]);
    case 'accent-carousel':
      return A('accent', [carousel()]);
    case 'accent-mockup':
      return A('accent', [mockup()], true);
    case 'accent-quote':
      return A('accent', [
        featured('arrow-left', 'light', 'primary', 'xl'),
        el('h2', 'baps-auth__quote', [
          'Join 2,000 volunteers serving at Diwali and Annakut this year.',
        ]),
      ]);
  }
}

interface AuthLayout {
  layout?: 'simple' | 'card' | 'card-combined' | 'split';
  head: Markup;
  body: Kid[];
  foot?: Markup;
  topbar?: boolean;
  aside?: Aside;
  /** Put the aside on the left. */
  asideFirst?: boolean;
  /** Above / below the column (progress steps). */
  above?: Kid;
  below?: Kid;
  /** A progress sidebar on the left. */
  sidebar?: Markup;
}

function auth(o: AuthLayout): Markup {
  const layout = o.layout ?? (o.aside ? 'split' : 'simple');
  const column =
    layout === 'card'
      ? el('div', 'baps-auth__column', [o.head, card([...o.body, o.foot])])
      : layout === 'card-combined'
        ? el('div', 'baps-auth__column', [card([o.head, ...o.body, o.foot])])
        : el('div', 'baps-auth__column', [o.head, ...o.body, o.foot]);
  const main = el('main', 'baps-auth__main', [o.above, column, o.below]);

  if (o.sidebar) {
    return el('div', 'baps-auth baps-auth--split baps-auth--start', [
      o.sidebar,
      el('div', 'baps-auth__pane', [main]),
    ]);
  }
  if (layout === 'split' && o.aside) {
    const pane = el('div', 'baps-auth__pane', [
      o.topbar && topbar(),
      main,
      bar(),
    ]);
    const side = aside(o.aside);
    return el(
      'div',
      'baps-auth baps-auth--split',
      o.asideFirst ? [side, pane] : [pane, side],
    );
  }
  const mod = layout === 'simple' ? '' : ' baps-auth--card';
  return el('div', `baps-auth${mod}`, [o.topbar && topbar(), main]);
}

// ─────────────────────────────────────────────────────────────────────────────
// Log in — 16 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const LOGIN_HEAD: HeaderOpts = {
  title: 'Log in to your account',
  text: 'Welcome back. Enter your details to continue to your seva dashboard.',
};

const loginFields = () => [
  field('email', 'Email', 'email', 'username', 'Enter your email'),
  password('password', 'Password', 'current-password'),
];

const rememberRow = () =>
  el('div', 'baps-auth__row', [
    checkbox('remember', 'Remember for 30 days'),
    link('Forgot password', '/forgot-password'),
  ]);

const loginForm = (
  actions: Kid[] = [
    button('Sign in', 'primary', { fluid: true }),
    social('google'),
  ],
) => form(loginFields(), actions, rememberRow());

const loginFoot = () => footer('Don’t have an account?', 'Sign up', '/sign-up');

const loginSplit = (kind: Aside, asideFirst = false) =>
  auth({
    head: header(LOGIN_HEAD),
    body: [loginForm()],
    foot: loginFoot(),
    aside: kind,
    asideFirst,
  });

const socialStack = (verb: string) => [
  social('google', `${verb} with Google`),
  social('facebook', `${verb} with Facebook`),
  social('apple', `${verb} with Apple`),
];

const socialRow = (verb: string) =>
  el('div', 'baps-auth__socials', [
    social('google', `${verb} with Google`, true),
    social('facebook', `${verb} with Facebook`, true),
    social('apple', `${verb} with Apple`, true),
  ]);

export const loginPageSnippets: Record<string, SnippetSet> = {
  Simple: page(
    auth({ head: header(LOGIN_HEAD), body: [loginForm()], foot: loginFoot() }),
  ),
  SimpleMinimal: page(
    auth({
      head: header({ ...LOGIN_HEAD, bare: true }),
      body: [
        form(loginFields(), [button('Sign in', 'primary', { fluid: true })]),
      ],
      foot: loginFoot(),
    }),
  ),
  CardSeparated: page(
    auth({
      layout: 'card',
      head: header(LOGIN_HEAD),
      body: [loginForm()],
      foot: loginFoot(),
    }),
  ),
  SplitMockup: page(loginSplit('mockup')),
  SplitQuote: page(loginSplit('quote')),
  SplitQuoteImage03: page(loginSplit('image-quote')),
  SimpleSocialLogins: page(
    auth({
      head: header(LOGIN_HEAD),
      body: [
        loginForm([
          button('Sign in', 'primary', { fluid: true }),
          ...socialStack('Sign in'),
        ]),
      ],
      foot: loginFoot(),
    }),
  ),
  SimpleHeaderNavigation: page(
    auth({
      topbar: true,
      head: header({ ...LOGIN_HEAD, bare: true }),
      body: [loginForm()],
      foot: loginFoot(),
    }),
  ),
  CardCombined: page(
    auth({
      layout: 'card-combined',
      head: header(LOGIN_HEAD),
      body: [loginForm()],
      foot: loginFoot(),
    }),
  ),
  SplitMockupQuote: page(loginSplit('mockup-quote')),
  SplitQuoteImage01: page(loginSplit('image-quote', true)),
  SimpleSocialLoginLeading: page(
    auth({
      head: header(LOGIN_HEAD),
      body: [
        socialRow('Sign in'),
        divider('or'),
        loginForm([button('Sign in', 'primary', { fluid: true })]),
      ],
      foot: loginFoot(),
    }),
  ),
  SimpleIllustration: page(
    auth({
      head: header({ ...LOGIN_HEAD, illustration: true }),
      body: [loginForm()],
      foot: loginFoot(),
    }),
  ),
  SplitCarousel: page(loginSplit('accent-carousel'), QUOTES),
  SplitImage: page(loginSplit('inset')),
  SplitQuoteImage02: page(loginSplit('inset-quote')),
};

// ─────────────────────────────────────────────────────────────────────────────
// Sign up — 21 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const SIGNUP_HEAD: HeaderOpts = {
  title: 'Create an account',
  text: 'Join your mandal’s seva rota and see every shift in one place.',
};

const signupFields = () => [
  field('name', 'Name', 'text', 'name', 'Enter your name'),
  field('email', 'Email', 'email', 'email', 'Enter your email'),
  password(
    'password',
    'Password',
    'new-password',
    'Must be at least 8 characters.',
  ),
];

const signupForm = (
  actions: Kid[] = [
    button('Get started', 'primary', { fluid: true }),
    social('google', 'Sign up with Google'),
  ],
) => form(signupFields(), actions);

const signupFoot = () => footer('Already have an account?', 'Log in', '/login');

const signupSplit = (kind: Aside, asideFirst = false) =>
  auth({
    head: header(SIGNUP_HEAD),
    body: [signupForm()],
    foot: signupFoot(),
    aside: kind,
    asideFirst,
  });

/** Step 2 of a multi-step sign up: choose a password. */
const PASSWORD_HEAD: HeaderOpts = {
  title: 'Choose a password',
  text: 'Must be at least 8 characters.',
  icon: 'lock',
};

const passwordStep = () =>
  form(
    [
      password('password', 'Password', 'new-password'),
      password('confirm', 'Confirm password', 'new-password'),
    ],
    [button('Continue', 'primary', { fluid: true })],
  );

const STEPS = [
  { label: 'Your details', text: 'Name and email', icon: 'user' },
  { label: 'Choose a password', text: 'At least 8 characters', icon: 'lock' },
  { label: 'Join your mandal', text: 'Pick your mandir', icon: 'home' },
  {
    label: 'Choose your seva',
    text: 'Kitchen, parking, stage',
    icon: 'hand-heart',
  },
];

/** Progress steps; step 1 done, step 2 current. `detail` adds the second line. */
const steps = (detail = false, current = 1) =>
  el(
    'ol',
    'baps-auth__steps',
    STEPS.map((s, i) =>
      el(
        'li',
        'baps-auth__step',
        [
          i < current
            ? featured('check', 'light', 'primary', 'sm')
            : featured(s.icon, 'modern', 'grey', 'sm'),
          el('span', 'baps-auth__step-text', [
            i < current && el('span', 'baps-auth__sr', ['Completed:']),
            el('span', '', [s.label]),
            detail && el('span', '', [s.text]),
          ]),
        ],
        i === current ? 'aria-current="step"' : '',
      ),
    ),
    'aria-label="Sign-up progress"',
  );

/** Segmented bar under the form; names stay readable to AT. */
const progressBar = (current = 1) =>
  el(
    'ol',
    'baps-auth__progress',
    STEPS.map((s, i) =>
      el(
        'li',
        '',
        [
          el('span', 'baps-auth__sr', [
            `${s.label}${i < current ? ', completed' : i === current ? ', current' : ''}`,
          ]),
        ],
        i < current ? 'data-done="true"' : '',
      ),
    ),
    'aria-label="Sign-up progress"',
  );

const sidebar = (
  detail: boolean,
  labelText = 'Sign-up progress',
  list = STEPS,
  current = 1,
) =>
  el('aside', 'baps-auth__sidebar', [
    logo(),
    el(
      'ol',
      'baps-auth__steps',
      list.map((s, i) =>
        el(
          'li',
          'baps-auth__step',
          [
            i < current
              ? featured('check', 'light', 'primary', 'md')
              : featured(s.icon, 'modern', 'grey', 'md'),
            el('span', 'baps-auth__step-text', [
              i < current && el('span', 'baps-auth__sr', ['Completed:']),
              el('span', '', [s.label]),
              detail && el('span', '', [s.text]),
            ]),
          ],
          i === current ? 'aria-current="step"' : '',
        ),
      ),
      `aria-label="${labelText}"`,
    ),
    el('span', 'baps-auth__text', ['© BAPS 2026']),
  ]);

export const signUpPageSnippets: Record<string, SnippetSet> = {
  Simple: page(
    auth({
      head: header(SIGNUP_HEAD),
      body: [signupForm()],
      foot: signupFoot(),
    }),
  ),
  SimpleHeaderNavigation: page(
    auth({
      topbar: true,
      head: header({ ...SIGNUP_HEAD, bare: true }),
      body: [signupForm()],
      foot: signupFoot(),
    }),
  ),
  Progress01: page(
    auth({
      above: steps(),
      head: header(PASSWORD_HEAD),
      body: [passwordStep()],
      foot: signupFoot(),
    }),
  ),
  SplitMockup: page(signupSplit('mockup')),
  SplitImage: page(signupSplit('inset')),
  SplitAppMockup: page(signupSplit('accent-mockup')),
  SplitQuoteCarousel: page(signupSplit('carousel'), QUOTES),
  SimpleSocialLogins: page(
    auth({
      head: header(SIGNUP_HEAD),
      body: [
        signupForm([
          button('Get started', 'primary', { fluid: true }),
          ...socialStack('Sign up'),
        ]),
      ],
      foot: signupFoot(),
    }),
  ),
  CardSeparated: page(
    auth({
      layout: 'card',
      head: header(SIGNUP_HEAD),
      body: [signupForm()],
      foot: signupFoot(),
    }),
  ),
  Progress02: page(
    auth({
      head: header(PASSWORD_HEAD),
      body: [passwordStep()],
      foot: signupFoot(),
      below: progressBar(),
    }),
  ),
  SplitMockupQuote: page(signupSplit('mockup-quote')),
  SplitQuoteImage01: page(signupSplit('image-quote', true)),
  SplitArrow: page(signupSplit('accent-quote')),
  SidebarProgress01: page(
    auth({
      sidebar: sidebar(true),
      head: header({ ...PASSWORD_HEAD }),
      body: [passwordStep()],
      foot: signupFoot(),
    }),
  ),
  SimpleSocialLoginLeading: page(
    auth({
      head: header(SIGNUP_HEAD),
      body: [
        socialRow('Sign up'),
        divider('or'),
        signupForm([button('Get started', 'primary', { fluid: true })]),
      ],
      foot: signupFoot(),
    }),
  ),
  CardCombined: page(
    auth({
      layout: 'card-combined',
      head: header({
        title: 'Start volunteering',
        text: 'Create an account and join this weekend’s seva.',
      }),
      body: [signupForm()],
      foot: signupFoot(),
    }),
  ),
  Progress03: page(
    auth({
      above: steps(true),
      head: header(PASSWORD_HEAD),
      body: [passwordStep()],
      foot: signupFoot(),
    }),
  ),
  SplitCarousel: page(signupSplit('accent-carousel'), QUOTES),
  SplitQuoteImage02: page(signupSplit('inset-quote')),
  SplitImageBackground: page(signupSplit('image')),
  SidebarProgress02: page(
    auth({
      sidebar: sidebar(false),
      head: header({ ...PASSWORD_HEAD }),
      body: [passwordStep()],
      foot: signupFoot(),
    }),
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Verification — 3 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const EMAIL = '<strong>volunteer@baps.dev</strong>';

const resend = (q: string) =>
  el('p', 'baps-auth__footer', [q, button('Click to resend', 'link')]);

export const verificationPageSnippets: Record<string, SnippetSet> = {
  CheckEmail: page(
    auth({
      head: header({
        title: 'Check your email',
        text: `We sent a verification link to ${EMAIL}`,
        icon: 'icon-mail',
      }),
      body: [
        el('div', 'baps-auth__actions', [
          button('Enter code manually', 'primary', { fluid: true }),
        ]),
        resend('Didn’t receive the email?'),
      ],
      foot: backToLogin(),
    }),
  ),
  EnterCode: page(
    auth({
      head: header({
        title: 'Check your email',
        text: `We sent a verification code to ${EMAIL}`,
        icon: 'icon-mail',
      }),
      body: [
        form(
          [
            el('div', 'baps-auth__field', [
              label('code', 'Verification code', 'baps-auth__sr'),
              otp('code', 4),
            ]),
          ],
          [button('Verify email', 'primary', { fluid: true })],
        ),
        resend('Didn’t receive the email?'),
      ],
      foot: backToLogin(),
    }),
  ),
  Success: page(
    auth({
      head: header({
        title: 'Email verified',
        text: 'Your account is ready. Continue to choose your first seva.',
        icon: 'check-circle',
      }),
      body: [
        el('div', 'baps-auth__actions', [
          button('Continue', 'primary', { fluid: true }),
        ]),
      ],
      foot: backToLogin(),
    }),
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Forgot password — 5 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const forgotStep = () => ({
  head: header({
    title: 'Forgot password?',
    text: 'No problem. We will email you a link to reset it.',
    icon: 'key',
  }),
  body: [
    form(
      [field('email', 'Email', 'email', 'email', 'Enter your email')],
      [button('Reset password', 'primary', { fluid: true })],
    ),
  ],
  foot: backToLogin(),
});

const RESET_STEPS = [
  { label: 'Your email', text: 'Where we send the link', icon: 'icon-mail' },
  {
    label: 'Check your email',
    text: 'Open the reset link',
    icon: 'icon-mail-opened',
  },
  { label: 'Set new password', text: 'At least 8 characters', icon: 'lock' },
  { label: 'Done', text: 'Log in again', icon: 'check-circle' },
];

export const forgotPasswordPageSnippets: Record<string, SnippetSet> = {
  ForgotPassword: page(auth(forgotStep())),
  CheckEmail: page(
    auth({
      head: header({
        title: 'Check your email',
        text: `We sent a password reset link to ${EMAIL}`,
        icon: 'icon-mail',
      }),
      body: [
        el('div', 'baps-auth__actions', [
          button('Open email app', 'primary', { fluid: true }),
        ]),
        resend('Didn’t receive the email?'),
      ],
      foot: backToLogin(),
    }),
  ),
  SetNewPassword: page(
    auth({
      head: header({
        title: 'Set new password',
        text: 'Choose a password you have not used for this account before.',
        icon: 'lock',
      }),
      body: [
        form(
          [
            password(
              'password',
              'Password',
              'new-password',
              'Must be at least 8 characters.',
            ),
            password('confirm', 'Confirm password', 'new-password'),
          ],
          [button('Reset password', 'primary', { fluid: true })],
        ),
      ],
      foot: backToLogin(),
    }),
  ),
  Success: page(
    auth({
      head: header({
        title: 'Password reset',
        text: 'Your password has been reset. Log in with the new one.',
        icon: 'check-circle',
      }),
      body: [
        el('div', 'baps-auth__actions', [
          button('Continue', 'primary', { fluid: true }),
        ]),
      ],
      foot: backToLogin(),
    }),
  ),
  SidebarVersion: page(
    auth({
      sidebar: sidebar(true, 'Password reset progress', RESET_STEPS, 0),
      ...forgotStep(),
    }),
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 404 / error — 14 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const errorHeading = (
  eyebrow = '404 error',
  title = 'We can’t find that page',
  text = 'The page may have moved, or the link may be out of date. Try the mandir home page or search below.',
) =>
  el('div', 'baps-error-page__heading', [
    el('p', 'baps-error-page__eyebrow', [eyebrow]),
    el('h1', 'baps-error-page__title', [title]),
    el('p', 'baps-error-page__text', [text]),
  ]);

const errorActions = () =>
  el('div', 'baps-error-page__actions', [
    button('Go back', 'secondary', { icon: 'arrow-left' }),
    button('Take me home'),
  ]);

const errorSearch = () =>
  el(
    'form',
    'baps-error-page__search',
    [
      label('site-search', 'Search the site', 'baps-auth__sr'),
      kit(
        `<input id="site-search" bapsInputText type="search" placeholder="Search events, mandirs, seva" />`,
        `<BapsInputText id="site-search" type="search" placeholder="Search events, mandirs, seva" />`,
      ),
      button('Search'),
    ],
    'role="search"',
  );

const LINKS = [
  {
    icon: 'book-open',
    title: 'Seva handbook',
    text: 'Guides for every seva team.',
    link: 'Read the handbook',
    href: '/handbook',
  },
  {
    icon: 'calendar',
    title: 'Upcoming events',
    text: 'Sabhas, shibirs and festivals near you.',
    link: 'See events',
    href: '/events',
  },
  {
    icon: 'chat',
    title: 'Ask the seva desk',
    text: 'Volunteers reply within a day.',
    link: 'Send a message',
    href: '/contact',
  },
];

const errorLinks = (mod = '') =>
  el(
    'ul',
    `baps-error-page__links${mod ? ` baps-error-page__links--${mod}` : ''}`,
    LINKS.map((l) =>
      el('li', 'baps-error-page__link', [
        featured(l.icon, 'modern', 'grey', 'md'),
        el('div', '', [
          el('h2', '', [l.title]),
          el('p', '', [l.text]),
          link(l.link, l.href),
        ]),
      ]),
    ),
  );

interface ErrorLayout {
  start?: boolean;
  media?: Markup;
  mediaFirst?: boolean;
  content: Kid[];
  after?: Kid;
}

function errorPage(o: ErrorLayout): Markup {
  const main = el('main', 'baps-error-page__main', [
    el('div', 'baps-error-page__content', o.content),
    o.after,
  ]);
  const mods = `${o.media ? ' baps-error-page--split' : ''}${o.start ? ' baps-error-page--start' : ''}`;
  const kids = o.media
    ? o.mediaFirst
      ? [o.media, main]
      : [main, o.media]
    : [main];
  return el('div', `baps-error-page${mods}`, kids);
}

const media = (kids: Kid[], mod = '') =>
  el(
    'div',
    `baps-error-page__media${mod ? ` baps-error-page__media--${mod}` : ''}`,
    kids,
    'aria-hidden="true"',
  );

export const errorPageSnippets: Record<string, SnippetSet> = {
  Simple01: page(errorPage({ content: [errorHeading(), errorActions()] })),
  Simple04: page(
    errorPage({
      content: [
        featured('search-2', 'modern', 'grey', 'xl'),
        errorHeading('Page not found'),
        errorActions(),
      ],
    }),
  ),
  SplitImage01: page(
    errorPage({
      media: media([img(PHOTO.mandir)]),
      content: [errorHeading(), errorActions()],
    }),
  ),
  SplitImage04: page(
    errorPage({
      media: media([img(PHOTO.sabha)]),
      mediaFirst: true,
      content: [errorHeading(), errorActions()],
    }),
  ),
  Illustration01: page(
    errorPage({
      content: [
        kit(
          `<baps-illustration type="documents" size="lg" icon="search-2" />`,
          `<BapsIllustration type="documents" size="lg" icon="search-2" />`,
        ),
        errorHeading(),
        errorActions(),
      ],
    }),
  ),
  Simple02: page(errorPage({ content: [errorHeading(), errorSearch()] })),
  Simple05: page(
    errorPage({ start: true, content: [errorHeading(), errorActions()] }),
  ),
  SplitImage02: page(
    errorPage({
      media: media([img(PHOTO.festival)]),
      content: [errorHeading(), errorSearch()],
    }),
  ),
  SplitImage05: page(
    errorPage({
      media: media([img(PHOTO.seva)], 'inset'),
      content: [errorHeading(), errorActions()],
    }),
  ),
  Illustration02: page(
    errorPage({
      media: media(
        [
          kit(
            `<baps-illustration type="cloud" size="lg" icon="search-2" />`,
            `<BapsIllustration type="cloud" size="lg" icon="search-2" />`,
          ),
        ],
        'padded',
      ),
      content: [errorHeading(), errorActions()],
    }),
  ),
  Simple03: page(
    errorPage({
      content: [errorHeading(), errorActions()],
      after: errorLinks('cards'),
    }),
  ),
  Simple06: page(
    errorPage({ start: true, content: [errorHeading(), errorLinks('stack')] }),
  ),
  SplitImage03: page(
    errorPage({
      media: media([img(PHOTO.mandir)], 'inset'),
      content: [errorHeading(), errorLinks('stack')],
    }),
  ),
  ScreenMockup: page(
    errorPage({
      media: media([mockup()], 'padded'),
      content: [
        errorHeading(
          'Under maintenance',
          'We’re updating the seva portal',
          'The portal is back by 6:00 PM today. Shifts you have already booked are safe.',
        ),
        el('form', 'baps-error-page__search', [
          label('notify-email', 'Email for an update', 'baps-auth__sr'),
          kit(
            `<input id="notify-email" bapsInputText type="email" autocomplete="email" placeholder="Enter your email" />`,
            `<BapsInputText id="notify-email" type="email" autoComplete="email" placeholder="Enter your email" />`,
          ),
          button('Notify me'),
        ]),
      ],
    }),
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Email templates — 10 Untitled examples
// ─────────────────────────────────────────────────────────────────────────────

const emailFooter = () =>
  el('footer', 'baps-email__footer', [
    el('p', '', [
      'This email was sent to volunteer@baps.dev because you signed up for seva at BAPS Shri Swaminarayan Mandir, Neasden.',
      link('Unsubscribe', '/unsubscribe'),
    ]),
    el('div', 'baps-email__footer-row', [
      logo(),
      el(
        'ul',
        'baps-email__social',
        [
          el('li', '', [social('facebook', 'BAPS on Facebook', true)]),
          el('li', '', [social('twitter', 'BAPS on X', true)]),
        ],
        'aria-label="BAPS on social media"',
      ),
    ]),
  ]);

interface EmailLayout {
  center?: boolean;
  top?: Kid;
  kids: Kid[];
}

const email = (o: EmailLayout) =>
  el('div', `baps-email${o.center ? ' baps-email--center' : ''}`, [
    el('article', 'baps-email__body', [
      logo(),
      o.top,
      el('div', 'baps-email__main', o.kids),
      emailFooter(),
    ]),
  ]);

const hi = () => el('p', '', ['Hi Priya,']);
const thanks = () => el('p', '', ['Jai Swaminarayan, the seva team']);

const video = (src: string) =>
  el(
    'a',
    'baps-email__video',
    [
      img(src, 'Watch: your first seva shift, 2 minutes'),
      featured('play', 'dark', 'primary', 'xl'),
    ],
    'href="/welcome-video"',
  );

const welcomeText = () =>
  el('p', '', [
    'Thank you for joining the seva team. Your first shift is Saturday at 9:00 AM in the mandir kitchen. Bring comfortable shoes; aprons are provided.',
  ]);

export const emailTemplateSnippets: Record<string, SnippetSet> = {
  SimpleWelcome01: page(
    email({
      kids: [hi(), welcomeText(), button('Confirm my shift'), thanks()],
    }),
  ),
  SimpleVerification: page(
    email({
      kids: [
        hi(),
        el('p', '', ['This is your verification code:']),
        el(
          'ol',
          'baps-email__code',
          ['2', '6', '1', '4'].map((d) => el('li', '', [d])),
          'aria-label="Verification code 2614"',
        ),
        el('p', '', [
          'It works for the next 10 minutes. If you did not ask for it, ignore this email.',
        ]),
        thanks(),
      ],
    }),
  ),
  VideoWelcome02: page(
    email({
      kids: [
        el('h1', 'baps-email__title', ['Welcome to the seva team']),
        video(PHOTO.seva),
        welcomeText(),
        button('Open my rota'),
        thanks(),
      ],
    }),
  ),
  Mockup02: page(
    email({
      center: true,
      kids: [
        el('h1', 'baps-email__title', ['Your seva rota is ready']),
        mockup(),
        button('Open my rota'),
      ],
    }),
  ),
  SimpleWelcome02: page(
    email({
      center: true,
      kids: [
        el('h1', 'baps-email__title', ['Welcome, Priya']),
        welcomeText(),
        button('Confirm my shift'),
        thanks(),
      ],
    }),
  ),
  ImageWelcome: page(
    email({
      top: img(
        PHOTO.festival,
        'Volunteers preparing Annakut at the mandir',
        'baps-email__hero',
      ),
      kids: [
        el('h1', 'baps-email__title', ['Welcome to Annakut seva']),
        welcomeText(),
        button('Confirm my shift'),
      ],
    }),
  ),
  VideoWelcome03: page(
    email({
      center: true,
      kids: [
        video(PHOTO.mandir),
        el('h1', 'baps-email__title', ['Welcome to the seva team']),
        welcomeText(),
        button('Open my rota'),
      ],
    }),
  ),
  SimpleInvite: page(
    email({
      kids: [
        kit(
          `<baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png" shape="circle" size="xl" />`,
          `<BapsAvatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png" imageAlt="Asha Patel" shape="circle" size="xl" />`,
        ),
        el('h1', 'baps-email__title', [
          'Asha Patel invited you to the kitchen seva team',
        ]),
        el('p', '', [
          'The team cooks for Sunday sabha. Accept to see the rota and choose your shifts.',
        ]),
        button('Accept the invite'),
        thanks(),
      ],
    }),
  ),
  VideoWelcome01: page(
    email({
      top: video(PHOTO.sabha),
      kids: [hi(), welcomeText(), button('Open my rota'), thanks()],
    }),
  ),
  Mockup01: page(
    email({
      kids: [
        hi(),
        el('p', '', [
          'Your rota for Diwali week is ready. Here is what it looks like:',
        ]),
        mockup(),
        button('Open my rota'),
        thanks(),
      ],
    }),
  ),
};
