import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsAvatar } from '../../components/avatar/avatar.component';
import { BapsAvatarGroup } from '../../components/avatar/avatar-group.component';
import { BapsCarousel } from '../../components/carousel/carousel.component';
import { BapsPaginationDots } from '../../components/pagination/pagination-dots.component';
import { BapsVideoPlayer } from '../../components/video-player/video-player.component';
import { BapsIcon } from '../../components/icon/icon.component';
import { BapsInputGroup } from '../../components/input-group/input-group.component';
import { BapsMessageComposer } from '../../components/messaging/message-composer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — welcomes and invitations: a photo carousel and a
 * video carousel for first-run tips, connecting two apps, an assistant
 * prompt, and a calendar invitation.
 *
 * The carousels are baps-carousel with its own indicators off and
 * baps-pagination-dots under the heading, as Untitled draws them; the
 * heading and text follow the slide, so the dialog's name changes with it.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Onboarding',
  id: 'patterns-modals-onboarding',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        SharedModule,
        BapsDialog,
        BapsModalHeader,
        BapsButton,
        BapsAvatar,
        BapsAvatarGroup,
        BapsCarousel,
        BapsPaginationDots,
        BapsVideoPlayer,
        BapsIcon,
        BapsInputGroup,
        BapsMessageComposer,
        BapsInputText,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/** Trigger plus modal; open on its own page, closed on the docs page. State lives on `ui`. */
const modal =
  (trigger: string, template: string, state: Record<string, unknown> = {}) =>
  (_args: unknown, context: { viewMode?: string }) => ({
    props: { ui: { open: context.viewMode === 'story', ...state } },
    template: `<baps-button label="${trigger}" severity="secondary" [outlined]="true" (click)="ui.open = true" />
${template}`,
  });

const GALLERY = 'https://primefaces.org/cdn/primeng/images/demo/galleria';
const AMY = 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
const ASIYA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const ONYAMA = 'https://primefaces.org/cdn/primeng/images/demo/avatar/onyamalimba.png';
const IONI = 'https://primefaces.org/cdn/primeng/images/demo/avatar/ionibowcher.png';

const TIPS = [
  { title: 'Welcome to the volunteer portal', text: 'A few quick tips to get you ready for your first seva.', image: `${GALLERY}/galleria1.jpg` },
  { title: 'Find a seva', text: 'Browse open shifts by mandir, date and team.', image: `${GALLERY}/galleria2.jpg` },
  { title: 'Sign up in one step', text: 'Your coordinator sees your sign-up straight away.', image: `${GALLERY}/galleria3.jpg` },
  { title: 'Get reminders', text: 'We remind you the evening before each shift.', image: `${GALLERY}/galleria4.jpg` },
];

const FOOTER = `
  <div dialog-footer>
    <baps-button label="Skip" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    @if (ui.page < ui.slides.length - 1) {
      <baps-button label="Next" (click)="ui.page = ui.page + 1" />
    } @else {
      <baps-button label="Get started" (click)="ui.open = false" />
    }
  </div>`;

/** Untitled "Centered photo carousel": four first-run tips, a photo each. */
export const CenteredPhotoCarousel: Story = {
  render: modal(
    'Show tips',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" [heading]="ui.slides[ui.page].title" [description]="ui.slides[ui.page].text">
    <baps-carousel modalHeaderMedia [value]="ui.slides" [numVisible]="1" [(page)]="ui.page"
      [showIndicators]="false" [showNavigators]="false">
      <ng-template pTemplate="item" let-slide>
        <img class="baps-modal-media" [src]="slide.image" alt="" width="352" height="264" />
      </ng-template>
    </baps-carousel>
  </baps-modal-header>
  <div class="baps-modal-body baps-modal-body--center">
    <baps-pagination-dots ariaLabel="Tips" [total]="ui.slides.length" [page]="ui.page + 1" (pageChange)="ui.page = $event - 1" />
  </div>
  ${FOOTER}
</baps-dialog>`,
    { page: 0, slides: TIPS },
  ),
};

/** Untitled "Centered video carousel": the same tour as short clips, wider. */
export const CenteredVideoCarousel: Story = {
  render: modal(
    'Watch the tour',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="38rem" [closable]="true">
  <baps-modal-header dialog-title align="center" [heading]="ui.slides[ui.page].title" [description]="ui.slides[ui.page].text">
    <baps-carousel modalHeaderMedia [value]="ui.slides" [numVisible]="1" [(page)]="ui.page"
      [showIndicators]="false" [showNavigators]="false">
      <ng-template pTemplate="item" let-slide>
        <baps-video-player [src]="slide.video" [thumbnail]="slide.still" size="lg" [label]="slide.title" />
      </ng-template>
    </baps-carousel>
  </baps-modal-header>
  <div class="baps-modal-body baps-modal-body--center">
    <baps-pagination-dots ariaLabel="Clips" [total]="ui.slides.length" [page]="ui.page + 1" (pageChange)="ui.page = $event - 1" />
  </div>
  ${FOOTER}
</baps-dialog>`,
    {
      page: 0,
      slides: TIPS.map((tip) => ({
        ...tip,
        video: 'card-stills/components-dialog--mybky.webm',
        still: 'card-stills/components-dialog--mybky.jpg',
      })),
    },
  ),
};

/**
 * Untitled "Integration": two app marks, what the connection will be allowed
 * to do as a checked list, the address it connects to, and a docs link
 * opposite Connect.
 */
export const Integration: Story = {
  render: modal(
    'Connect app',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="27.5rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Connect Sampark to MyBKY"
    description="Share sabha attendance so karyakars see one record for each family.">
    <span modalHeaderMedia class="baps-modal-split">
      <baps-avatar label="SP" shape="square" size="l" />
      <baps-icon name="link" size="md" />
      <baps-avatar label="MB" shape="square" size="l" variant="secondary" />
    </span>
  </baps-modal-header>
  <div class="baps-modal-body">
    <span class="baps-modal-label">Sampark will be able to</span>
    <ul class="baps-modal-list">
      @for (permission of ui.permissions; track permission) {
        <li class="baps-modal-person">
          <baps-icon name="check-circle" size="md" />
          <span class="baps-modal-person__text">{{ permission }}</span>
        </li>
      }
    </ul>
    <baps-input-group>
      <input bapsInputText readonly aria-label="Connection address" value="sampark.baps.org/integrations/mybky" />
      <baps-button input-group-trailing-control icon="copy" severity="secondary" [text]="true" ariaLabel="Copy address" />
    </baps-input-group>
  </div>
  <div dialog-footer>
    <baps-button label="Read the guide" severity="secondary" [outlined]="true" icon="file" />
    <baps-button label="Connect" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    {
      permissions: [
        'See the names of families in your mandir',
        'See sabha attendance',
        'Add attendance from MyBKY',
        'Update a family’s karyakar',
      ],
    },
  ),
};

/**
 * Untitled "AI assistant": a greeting, starter prompts as buttons, and a
 * composer. Here it is a seva planning assistant; the composer is
 * baps-message-composer, so Enter sends and the button is labelled.
 */
export const AiAssistant: Story = {
  render: modal(
    'Ask the assistant',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Good evening, Nilesh. How can I help?"
    description="Ask about seva rosters, events or attendance, or start from a prompt below." />
  <div class="baps-modal-body">
    <div class="baps-modal-actions">
      <baps-button label="Plan a roster" icon="calendar" severity="secondary" [outlined]="true" size="small" />
      <baps-button label="Summarise attendance" icon="checklist" severity="secondary" [outlined]="true" size="small" />
      <baps-button label="Draft an announcement" icon="edit" severity="secondary" [outlined]="true" size="small" />
      <baps-button label="Find volunteers" icon="users-2" severity="secondary" [outlined]="true" size="small" />
    </div>
    <baps-message-composer placeholder="Ask anything about your seva" ariaLabel="Message the assistant" (send)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};

/**
 * Untitled "Calendar event": an invitation with its date tile, the details,
 * the organiser, who is coming, and three answers.
 */
export const CalendarEvent: Story = {
  render: modal(
    'Open invitation',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--divider" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Invitation: Yuva sabha" description="From Kiran Desai, for Sunday 8 November 2026">
    <span modalHeaderMedia class="baps-modal-date" aria-hidden="true"><span>Nov</span><strong>8</strong></span>
  </baps-modal-header>
  <div class="baps-modal-body">
    <dl class="baps-modal-summary">
      <dt>Date</dt>
      <dd>Sunday 8 November 2026</dd>
      <dt>Time</dt>
      <dd>4:00 PM to 6:00 PM</dd>
      <dt>Reminder</dt>
      <dd>30 minutes before</dd>
    </dl>
    <div class="baps-modal-field">
      <span class="baps-modal-label">Organiser</span>
      <div class="baps-modal-person">
        <baps-avatar label="KD" shape="circle" />
        <span class="baps-modal-person__text">
          <span class="baps-modal-person__name">Kiran Desai</span>
          <span>kiran.desai&#64;example.org</span>
        </span>
      </div>
    </div>
    <div class="baps-modal-field">
      <span class="baps-modal-label">Guests</span>
      <baps-avatargroup aria-label="Guests">
        <baps-avatar image="${AMY}" shape="circle" />
        <baps-avatar image="${ASIYA}" shape="circle" />
        <baps-avatar image="${ONYAMA}" shape="circle" />
        <baps-avatar image="${IONI}" shape="circle" />
        <baps-avatar label="+2" shape="circle" />
      </baps-avatargroup>
      <p class="baps-modal-hint">6 guests · 5 coming · 1 not answered</p>
    </div>
  </div>
  <div dialog-footer>
    <baps-button label="Maybe" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Decline" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Accept" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
  ),
};
