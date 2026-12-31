import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsAvatar } from './avatar.component';
import { BapsAvatarGroup } from './avatar-group.component';

const SAMPLE_AVATAR_IMAGES = [
  undefined,
  'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png',
  'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png',
  'https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png',
  'https://primefaces.org/cdn/primeng/images/demo/avatar/ionibowcher.png',
];

/**
 * The icon content mode: Lucide-style inline SVG, projected — not a
 * PrimeIcons class string. See the icon-slot doc on `BapsAvatar`. Shared
 * across stories below rather than repeated per usage.
 */
const USER_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </svg>
`;

/**
 * Avatar — represents a user or entity via image, initials, or icon. Avatar
 * uses the `BapsAvatar` wrapper component.
 */
const meta: Meta<BapsAvatar> = {
  title: 'Components/Atoms/Avatar',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-media-avatar.
  id: 'components-avatar',
  parameters: {
    // Both brands' frames, as tabs in the Design panel: a single MyBKY link
    // showed the MyBKY frame with the Sampark toolbar brand selected.
    design: [
      {
        name: 'MyBKY',
        type: 'figma',
        url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-97983',
      },
      {
        name: 'Sampark',
        type: 'figma',
        url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
      },
    ],
  },
  // Design-system availability — drives the sidebar filter in .storybook/manager.ts
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsAvatar,
  decorators: [moduleMetadata({ imports: [BapsAvatar, BapsAvatarGroup] })],
  argTypes: {
    label: { control: 'text' },
    image: {
      control: 'select',
      options: SAMPLE_AVATAR_IMAGES,
      description:
        'Image URL: select a sample profile photo or provide an image URL.',
    },
    shape: { control: 'radio', options: ['circle', 'square'] },
    size: {
      control: 'select',
      options: ['xs', 's', 'm', 'l', 'xl', '2xl', 'profile-md', 'profile-lg'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
    },
    statusDot: { control: 'select', options: [false, true, 'online', 'offline'] },
    statusLabel: { control: 'text' },
    companyImage: { control: 'text' },
    iconBadge: { control: 'boolean' },
    verified: { control: 'boolean' },
    border: { control: 'boolean' },
    brand: { control: 'select', options: ['mybky', 'sampark'] },
  },
  args: {
    styleClass: '',
    style: {},
    label: 'AT',
    image: undefined,
    shape: 'circle',
    size: 'm',
    variant: 'primary',
    statusDot: false,
    iconBadge: false,
    verified: false,
    border: false,
  },
  // `icon` isn't a component @Input (see the class doc) — it's projected
  // content, so the Playground can't offer it as a text control. `label` and
  // `image` still cover the other two content modes; see the Types story
  // below for the icon-content example.
  render: (args) => ({
    props: args,
    template: `<baps-avatar
      [label]="label"
      [image]="image"
      [shape]="shape"
      [size]="size"
      [variant]="variant"
      [statusDot]="statusDot"
      [statusLabel]="statusLabel"
      [iconBadge]="iconBadge"
      [companyImage]="companyImage"
      [verified]="verified"
      [border]="border"
      [brand]="brand"
    />`,
  }),
};

export default meta;
type Story = StoryObj<BapsAvatar>;

/**
 * Anchor story to preserve both brand tags on the docs page.
 * Storybook 8 inherits docs tags from the primary (first) story, and hiding
 * the Sampark brand on the first playground below was hiding the entire
 * component from the Sampark sidebar.
 */
export const _DocsAnchor: Story = {};

export const MyBkyPlayground: Story = {
  name: 'Playground',
  tags: ['!ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-97983',
    },
  },
};

export const SamparkPlayground: Story = {
  name: 'Playground',
  tags: ['!ds:mybky'],
  args: { brand: 'sampark', variant: 'primary', shape: 'square' },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
};

/**
 * The team row on a project card: who is on the shibir logistics team, with
 * the overflow counted rather than listed.
 */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 12px; align-items: center;">
        <baps-avatargroup aria-label="Logistics team">
          <baps-avatar label="NP" />
          <baps-avatar label="PS" variant="secondary" />
          <baps-avatar label="KD" variant="success" />
          <baps-avatar label="+4" variant="secondary" />
        </baps-avatargroup>
        <span>Logistics team · 7 volunteers</span>
      </div>
    `,
  }),
};

export const HtmlCss: Story = {
  name: 'HTML/CSS — MyBKY',
  render: () => ({
    template: `
      <span
        class="baps-avatar-html baps-avatar-html--m baps-avatar-html--circle"
        role="img"
        aria-label="Aditya Tripathi"
      >AT</span>
    `,
  }),
};

export const HtmlCssTypes: Story = {
  name: 'HTML/CSS Types — MyBKY',
  render: () => ({
    template: `
      <div style="display: flex; gap: var(--space-4); align-items: center">
        <span
          class="baps-avatar-html baps-avatar-html--m baps-avatar-html--circle"
          role="img"
          aria-label="Aditya Tripathi"
        >AT</span>
        <span class="baps-avatar-html baps-avatar-html--m baps-avatar-html--circle" aria-hidden="true">
          ${USER_ICON_SVG}
        </span>
        <span class="baps-avatar-html baps-avatar-html--m baps-avatar-html--circle">
          <img src="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" alt="Amy Elsner">
        </span>
      </div>
    `,
  }),
};

/**
 * The three content modes: initials (label), icon, and image. MyBKY's default
 * avatar background is blue.50 with blue.800 text (set in the preset), so
 * initials read as a subtle branded chip rather than PrimeNG's grey default.
 */
export const Types: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 16px; align-items: center;">
        <baps-avatar label="AT" shape="circle" />
        <baps-avatar shape="circle">${USER_ICON_SVG}</baps-avatar>
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" shape="circle" />
      </div>
    `,
  }),
};

/**
 * All 6 Figma sizes (xs 24 / s 32 / m 36 / l 48 / xl 60 / 2xl 80px) are
 * first-class on the `size` input. m/l/xl ride PrimeNG's own size steps
 * (token-driven via the preset); xs, s and 2xl are host-class CSS rules in
 * the wrapper fed by the same avatar.*.size tokens. PrimeNG's
 * normal/large/xlarge names still work as aliases for m/l/xl.
 */
export const Sizes: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  render: () => ({
    template: `
      <div style="display:flex; gap: 16px; align-items: center;">
        <baps-avatar label="XS" shape="circle" size="xs" />
        <baps-avatar label="S" shape="circle" size="s" />
        <baps-avatar label="M" shape="circle" />
        <baps-avatar label="L" shape="circle" size="l" />
        <baps-avatar label="XL" shape="circle" size="xl" />
        <baps-avatar label="2X" shape="circle" size="2xl" />
      </div>
    `,
  }),
};

/**
 * Sampark Portal avatar set — Figma node 13197:90187
 * (https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187),
 * mirrored 1:1 in spm-ui's _avatar.scss. Bordered squares (1px, 1.5px from
 * L up; radius 4px, xl 6px, 2xl 8px) with mono.80 initials in three types:
 * primary (maroon-tinted), secondary (grey), warning (amber). Hovering
 * darkens only the border. Applied per-instance via `brand="sampark"`
 * scoped tokens — the global preset stays MyBKY.
 */
export const SamparkVariants: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
  render: () => ({
    props: { icon: USER_ICON_SVG },
    template: `
      <div style="display:grid; grid-template-columns:repeat(4, max-content); gap:20px 28px; align-items:center;">
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" label="GP" />
          <code style="font-size:11px;">Initial primary</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" label="GP" variant="secondary" />
          <code style="font-size:11px;">Initial secondary</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark">${USER_ICON_SVG}</baps-avatar>
          <code style="font-size:11px;">Icon primary</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" variant="secondary">${USER_ICON_SVG}</baps-avatar>
          <code style="font-size:11px;">Icon secondary</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" variant="success">${USER_ICON_SVG}</baps-avatar>
          <code style="font-size:11px;">Icon success</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" variant="error">${USER_ICON_SVG}</baps-avatar>
          <code style="font-size:11px;">Icon error</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" image="https://picsum.photos/id/64/200/200" />
          <code style="font-size:11px;">Image</code>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <baps-avatar brand="sampark" label="GP" variant="warning" />
          <code style="font-size:11px; color:var(--color-sampark-text-muted, #716e6e);">warning*</code>
        </div>
      </div>
    `,
  }),
};

/**
 * All 6 sizes under the Sampark skin. Initials scale 12/14/14/16/20/36px —
 * every step is Inter 500 except 2xl, which drops to 400. Icon slots are
 * fixed per size (18/20/24/32/36/48px); images are contained to the slot,
 * matching spm-ui's pictogram-style image avatars.
 */
export const SamparkSizes: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; gap: 16px; align-items: center;">
        <baps-avatar brand="sampark" label="XS" size="xs" />
        <baps-avatar brand="sampark" label="S" size="s" />
        <baps-avatar brand="sampark" label="GP" />
        <baps-avatar brand="sampark" label="GP" size="l" />
        <baps-avatar brand="sampark" label="GP" size="xl" />
        <baps-avatar brand="sampark" label="GP" size="2xl" />
      </div>
    `,
  }),
};

/**
 * Status dot (green, top-right) and icon badge (blue, bottom-right) — the
 * Figma set's indicator variants, sized per avatar step with a white ring.
 * Sampark-only add-ons; MyBKY anchors counts/status with baps-overlaybadge.
 */
export const SamparkIndicators: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; gap: 16px; align-items: center;">
        <baps-avatar brand="sampark" label="GP" size="xs" [statusDot]="true" />
        <baps-avatar brand="sampark" label="GP" [statusDot]="true" />
        <baps-avatar brand="sampark" label="GP" [iconBadge]="true" />
        <baps-avatar brand="sampark" label="GP" [statusDot]="true" [iconBadge]="true" />
        <baps-avatar brand="sampark" label="GP" size="xl" [statusDot]="true" [iconBadge]="true" />
      </div>
    `,
  }),
};

/**
 * Shape contrast: MyBKY circles vs the square shape Sampark uses. Both are
 * available on the same component via the `shape` input — the brand default
 * (circle) is what MyBKY ships.
 */
export const Shapes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap: 16px; align-items: center;">
        <baps-avatar label="AT" shape="circle" size="large" />
        <baps-avatar label="AT" shape="square" size="large" />
      </div>
    `,
  }),
};

/** Stacked avatars for compact multi-user contexts (attendees, assignees). */
export const MyBkyGroup: Story = {
  name: 'Group',
  tags: ['!ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-98596',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-avatargroup [size]="size">
        <baps-avatar [image]="image || 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png'" shape="circle" [variant]="variant" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png" shape="circle" [variant]="variant" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png" shape="circle" [variant]="variant" />
        <baps-avatar label="+3" shape="circle" [variant]="variant" />
      </baps-avatargroup>
    `,
  }),
};

export const SamparkGroup: Story = {
  name: 'Group',
  tags: ['!ds:mybky'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-avatargroup [size]="size">
        <baps-avatar [image]="image || 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png'" shape="square" [variant]="variant" brand="sampark" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png" shape="square" [variant]="variant" brand="sampark" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png" shape="square" [variant]="variant" brand="sampark" />
        <baps-avatar label="+3" shape="square" [variant]="variant" brand="sampark" />
      </baps-avatargroup>
    `,
  }),
};

/**
 * Every status the MyBKY sheet defines (22465:97983), crossed with the three
 * content modes. This axis previously did nothing on MyBKY — the class was
 * set on the host but only the Sampark scope styled it, so every MyBKY avatar
 * rendered the same blue whatever `variant` said.
 */
export const MyBkyStatuses: Story = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-97983',
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:14px;">
        @for (row of rows; track row.content) {
          <div style="display:flex; gap:16px; align-items:center;">
            <code style="font-size:11px; width:70px;">{{ row.content }}</code>
            @for (v of variants; track v) {
              @if (row.content === 'initial') {
                <baps-avatar [label]="'GP'" [variant]="v" size="l" />
              } @else if (row.content === 'icon') {
                <baps-avatar [variant]="v" size="l">${USER_ICON_SVG}</baps-avatar>
              } @else {
                <baps-avatar [variant]="v" size="l" image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" />
              }
            }
          </div>
        }
        <div style="display:flex; gap:16px; align-items:center;">
          <code style="font-size:11px; width:70px;"></code>
          @for (v of variants; track v) {
            <code style="font-size:10px; width:48px; text-align:center; color:#6f777d;">{{ v }}</code>
          }
        </div>
      </div>
    `,
    props: {
      variants: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
      rows: [{ content: 'initial' }, { content: 'icon' }, { content: 'image' }],
    },
  }),
};

/**
 * The group at all six sizes, as the Sampark sheet draws it (13197:90488):
 * square avatars, initials, and a +N box closing the row.
 *
 * The overlap is a per-size constant, not a ratio — 6/24 and 12/48 are a
 * quarter, 10/32 and 10/36 are not. `size` on the group sets it; the same
 * value has to go on each child, because the group never instantiates the
 * avatars it lays out.
 */
export const MyBkyGroupSizes: Story = {
  name: 'Group sizes',
  tags: ['!ds:sampark'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/yY5bmcEifXbcCwhauoiy6Y/?node-id=22465-98596',
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:20px; align-items:flex-start;">
        @for (s of sizes; track s) {
          <div style="display:flex; align-items:center; gap:16px;">
            <code style="font-size:11px; width:34px;">{{ s }}</code>
            <baps-avatargroup [size]="s">
              <baps-avatar [size]="s" shape="circle" label="RW" />
              <baps-avatar [size]="s" shape="circle" label="SP" />
              <baps-avatar [size]="s" shape="circle" label="DG" />
              <baps-avatar [size]="s" shape="circle" label="GD" />
              <baps-avatar [size]="s" shape="circle" label="+2" />
            </baps-avatargroup>
          </div>
        }
      </div>
    `,
    props: { sizes: ['xs', 's', 'm', 'l', 'xl', '2xl'] },
  }),
};

export const SamparkGroupSizes: Story = {
  name: 'Group sizes',
  tags: ['!ds:mybky'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-90187',
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:20px; align-items:flex-start;">
        @for (s of sizes; track s) {
          <div style="display:flex; align-items:center; gap:16px;">
            <code style="font-size:11px; width:34px;">{{ s }}</code>
            <baps-avatargroup [size]="s">
              <baps-avatar brand="sampark" [size]="s" shape="square" label="RW" />
              <baps-avatar brand="sampark" [size]="s" shape="square" label="SP" />
              <baps-avatar brand="sampark" [size]="s" shape="square" label="DG" />
              <baps-avatar brand="sampark" [size]="s" shape="square" label="GD" />
              <baps-avatar brand="sampark" [size]="s" shape="square" label="+2" />
            </baps-avatargroup>
          </div>
        }
      </div>
    `,
    props: { sizes: ['xs', 's', 'm', 'l', 'xl', '2xl'] },
  }),
};

/** Untitled UI node links for the parity stories below. */
const UNTITLED = (node: string) => ({
  design: {
    type: 'figma',
    url: `https://www.figma.com/design/zXcpCj6tGToI8RVYKsSZll/?node-id=${node}`,
  },
});

/**
 * Online indicator, both brands — Untitled "_Avatar online indicator"
 * (19:1038): bottom-right, 6 / 8 / 10 / 12 / 14 / 16px across xs–2xl, green
 * when online, grey when offline. `statusDot="online" | "offline"` also says
 * the status to screen readers.
 */
export const OnlineIndicator: Story = {
  parameters: UNTITLED('19-1038'),
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:16px">
        <div style="display:flex; gap:16px; align-items:center">
          <baps-avatar label="NP" size="xs" statusDot="online" />
          <baps-avatar label="NP" size="s" statusDot="online" />
          <baps-avatar label="NP" statusDot="online" />
          <baps-avatar label="NP" size="l" statusDot="online" />
          <baps-avatar label="NP" size="xl" statusDot="online" />
          <baps-avatar label="NP" size="2xl" statusDot="online" />
        </div>
        <div style="display:flex; gap:16px; align-items:center">
          <baps-avatar label="RS" size="xs" statusDot="offline" />
          <baps-avatar label="RS" size="s" statusDot="offline" />
          <baps-avatar label="RS" statusDot="offline" />
          <baps-avatar label="RS" size="l" statusDot="offline" />
          <baps-avatar label="RS" size="xl" statusDot="offline" />
          <baps-avatar label="RS" size="2xl" statusDot="offline" />
        </div>
      </div>
    `,
  }),
};

/**
 * Company badge — Untitled "_Avatar company icon" (1036:4): the mandal's logo
 * in a ringed circle, 10–20px across xs–2xl, 2px past the corner.
 */
export const CompanyBadge: Story = {
  parameters: UNTITLED('1036-4'),
  render: () => ({
    template: `
      <div style="display:flex; gap:16px; align-items:center">
        <baps-avatar label="NP" size="xs" companyImage="/favicon.svg" />
        <baps-avatar label="NP" size="s" companyImage="/favicon.svg" />
        <baps-avatar label="NP" companyImage="/favicon.svg" />
        <baps-avatar label="NP" size="l" companyImage="/favicon.svg" />
        <baps-avatar label="NP" size="xl" companyImage="/favicon.svg" />
        <baps-avatar label="NP" size="2xl" companyImage="/favicon.svg" />
      </div>
    `,
  }),
};

/**
 * Focused — Untitled State=Focused (1198:101936): a 4px ring, drawn only when
 * the avatar sits inside something focusable. Tab to the button to see it; a
 * static avatar never takes focus.
 */
export const Focused: Story = {
  parameters: UNTITLED('1198-101936'),
  render: () => ({
    template: `
      <button type="button" aria-label="Open Nilesh Patel's profile"
              style="border:0; padding:4px; background:none; border-radius:999px; cursor:pointer; font: inherit">
        <baps-avatar label="NP" size="l" statusDot="online" />
      </button>
    `,
  }),
};

/**
 * Profile photo — Untitled "Avatar profile photo" (1217:108477): 96px and
 * 160px with a 4px surface ring and a drop shadow, for a profile header.
 * New size names; the BAPS xs–2xl steps are unchanged.
 */
export const ProfilePhoto: Story = {
  parameters: UNTITLED('1217-108477'),
  render: () => ({
    template: `
      <div style="display:flex; gap:24px; align-items:center">
        <baps-avatar label="NP" size="profile-md" />
        <baps-avatar label="NP" size="profile-lg" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" size="profile-md" />
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" size="profile-lg" />
      </div>
    `,
  }),
};

/** A custom placeholder icon: a building, for a mandal with no logo yet. */
const MANDIR_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18" /><path d="M5 21V10l7-5 7 5v11" /><path d="M10 21v-5h4v5" /></svg>`;

/**
 * Placeholder — Untitled "Placeholder=True" (19:1121): with no image, no
 * initials and no projected icon the avatar shows the BAPS user glyph. Project
 * an SVG to use a custom placeholder icon instead.
 */
export const Placeholder: Story = {
  parameters: UNTITLED('19-1121'),
  render: (args) => ({
    props: { ...args, sizes: ['xs', 's', 'm', 'l', 'xl', '2xl'] },
    template: `
      <div style="display:flex; flex-direction:column; gap:16px">
        <div style="display:flex; gap:16px; align-items:center">
          @for (s of sizes; track s) {
            <baps-avatar [size]="s" [brand]="brand" />
          }
        </div>
        <div style="display:flex; gap:16px; align-items:center">
          @for (s of sizes; track s) {
            <baps-avatar [size]="s" [brand]="brand">${MANDIR_ICON_SVG}</baps-avatar>
          }
        </div>
      </div>
    `,
  }),
};

/**
 * Verified — Untitled avatar `verified`: a brand-filled tick at the
 * bottom-right, 10–20px across xs–2xl, with a hidden "Verified" for screen
 * readers. A presence status takes the corner first.
 */
export const Verified: Story = {
  parameters: UNTITLED('19-1012'),
  render: (args) => ({
    props: { ...args, sizes: ['xs', 's', 'm', 'l', 'xl', '2xl'] },
    template: `
      <div style="display:flex; gap:16px; align-items:center">
        @for (s of sizes; track s) {
          <baps-avatar label="NP" [size]="s" [verified]="true" [brand]="brand" />
        }
        <baps-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" size="2xl" [verified]="true" [brand]="brand" />
      </div>
    `,
  }),
};

/**
 * Group with count — Untitled "Avatar group" (1274:1071): every avatar takes
 * the `border` ring (1.5px, 2px from l) so the overlaps stay separate, and the
 * last one is a "+5" count avatar on the brand tint.
 */
export const GroupWithCount: Story = {
  parameters: UNTITLED('1274-1071'),
  render: (args) => ({
    props: { ...args, sizes: ['xs', 's', 'm'] },
    template: `
      <div style="display:flex; flex-direction:column; gap:16px; align-items:flex-start">
        @for (s of sizes; track s) {
          <baps-avatargroup [size]="s" [brand]="brand">
            <baps-avatar [size]="s" shape="circle" [border]="true" [brand]="brand" image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" />
            <baps-avatar [size]="s" shape="circle" [border]="true" [brand]="brand" image="https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png" />
            <baps-avatar [size]="s" shape="circle" [border]="true" [brand]="brand" image="https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png" />
            <baps-avatar [size]="s" shape="circle" [border]="true" [brand]="brand" label="HP" />
            <baps-avatar [size]="s" shape="circle" [border]="true" [brand]="brand" label="+5" />
          </baps-avatargroup>
        }
      </div>
    `,
  }),
};

/**
 * Profile placeholder and initials — Untitled "Avatar profile photo"
 * (1217:108477) without a photo: the user glyph or initials at 96 and 160px.
 */
export const ProfilePlaceholder: Story = {
  parameters: UNTITLED('1217-108477'),
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; gap:24px; align-items:center">
        <baps-avatar size="profile-md" [brand]="brand" />
        <baps-avatar size="profile-lg" [brand]="brand" />
        <baps-avatar label="HP" size="profile-md" [brand]="brand" />
        <baps-avatar label="HP" size="profile-lg" [brand]="brand" />
      </div>
    `,
  }),
};
