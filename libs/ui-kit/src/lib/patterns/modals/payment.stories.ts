import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsCheckboxCard } from '../../components/checkbox-card/checkbox-card.component';
import { BapsCreditCard } from '../../components/credit-card/credit-card.component';
import { BapsSectionFooter } from '../../components/section-footer/section-footer.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — money: card details (plain and with a card
 * preview), two plan pickers and a saved-card picker.
 *
 * BAPS context is a monthly donation, so every amount names its fund
 * (content-voice: "always name the actual fund") and uses ₹ with Indian
 * grouping. Card fields carry the `cc-*` autocomplete tokens and numeric
 * keyboards; plan and card choices are radio `baps-checkbox-card`s in a
 * fieldset, so arrow keys move between them.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Payment',
  id: 'patterns-modals-payment',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsDialog,
        BapsModalHeader,
        BapsButton,
        BapsFeaturedIcon,
        BapsCheckboxCard,
        BapsCreditCard,
        BapsSectionFooter,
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

const CARD_FIELDS = `
  <form class="baps-modal-body" (ngSubmit)="ui.open = false">
    <div class="baps-modal-row">
      <div class="baps-modal-field baps-modal-grow">
        <label for="card-name">Name on card</label>
        <input id="card-name" name="ccname" autocomplete="cc-name" bapsInputText [(ngModel)]="ui.name" />
      </div>
      <div class="baps-modal-field">
        <label for="card-expiry">Expiry</label>
        <input id="card-expiry" name="ccexp" autocomplete="cc-exp" inputmode="numeric" bapsInputText placeholder="MM / YY" [(ngModel)]="ui.expiry" />
      </div>
    </div>
    <div class="baps-modal-row">
      <div class="baps-modal-field baps-modal-grow">
        <label for="card-number">Card number</label>
        <input id="card-number" name="ccnumber" autocomplete="cc-number" inputmode="numeric" bapsInputText [(ngModel)]="ui.number" />
      </div>
      <div class="baps-modal-field">
        <label for="card-cvv">CVV</label>
        <input id="card-cvv" name="cccsc" type="password" autocomplete="cc-csc" inputmode="numeric" maxlength="4" bapsInputText [(ngModel)]="ui.cvv" />
      </div>
    </div>
  </form>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Update" (click)="ui.open = false" />
  </div>`;

const CARD_STATE = { name: 'Nilesh Patel', expiry: '08 / 29', number: '4242 4242 4242 2100', cvv: '' };

/** Untitled "Payment details": name, expiry, number and CVV in two rows. */
export const PaymentDetails: Story = {
  render: modal(
    'Update card',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Update payment method" description="The card for your monthly Annadan Seva donation.">
    <baps-featured-icon modalHeaderMedia icon="card-send" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  ${CARD_FIELDS}
</baps-dialog>`,
    CARD_STATE,
  ),
};

/** Untitled "Payment details with image": the same form under a preview of the card it describes. */
export const PaymentDetailsWithImage: Story = {
  render: modal(
    'Update card',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Update payment method" description="The card for your monthly Annadan Seva donation.">
    <baps-credit-card modalHeaderMedia company="BAPS Charities" [cardHolder]="ui.name" [cardExpiration]="ui.expiry"
      [cardNumber]="ui.number" [width]="432" ariaLabel="Card preview" />
  </baps-modal-header>
  ${CARD_FIELDS}
</baps-dialog>`,
    CARD_STATE,
  ),
};

/** Untitled "Plan 01": three radio cards, each with its amount and what it covers. */
export const Plan01: Story = {
  render: modal(
    'Change monthly seva',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Change your monthly seva" description="Annadan Seva. Change or stop it at any time.">
    <baps-featured-icon modalHeaderMedia icon="gift" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Monthly amount</legend>
    <baps-checkbox-card type="radio" name="plan" value="501" label="Meals for a family" labelMeta="₹ 501 a month"
      hint="Feeds one family for a week through the mandir kitchen." [(ngModel)]="ui.plan" />
    <baps-checkbox-card type="radio" name="plan" value="1100" label="Meals for a sabha" labelMeta="₹ 1,100 a month"
      hint="Covers prasad for one Sunday sabha." [(ngModel)]="ui.plan" />
    <baps-checkbox-card type="radio" name="plan" value="5100" label="Meals for a festival" labelMeta="₹ 5,100 a month"
      hint="Shared towards the Annakut kitchen." [(ngModel)]="ui.plan" />
  </fieldset>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Confirm" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { plan: '501' },
  ),
};

/**
 * Untitled "Plan 02": two wider cards, side by side, each with a checked
 * feature list, and a "Chat to us" action opposite the buttons.
 */
export const Plan02: Story = {
  render: modal(
    'Choose sponsorship',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel baps-modal-panel--actions-end" width="35rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Choose a sponsorship" description="Shibir sponsorship, billed once a year.">
    <baps-featured-icon modalHeaderMedia icon="gift" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Sponsorship</legend>
    <div class="baps-modal-row">
      <baps-checkbox-card type="radio" name="sponsor" value="child" indicator="trailing" label="₹ 2,100" labelMeta="One child"
        [(ngModel)]="ui.plan">
        <ul class="baps-modal-list baps-modal-hint">
          <li>Shibir fee</li>
          <li>Meals for three days</li>
          <li>Travel from the mandir</li>
        </ul>
      </baps-checkbox-card>
      <baps-checkbox-card type="radio" name="sponsor" value="group" indicator="trailing" label="₹ 11,000" labelMeta="A group of six"
        [(ngModel)]="ui.plan">
        <ul class="baps-modal-list baps-modal-hint">
          <li>Shibir fee for six</li>
          <li>Meals for three days</li>
          <li>Travel and a group leader</li>
        </ul>
      </baps-checkbox-card>
    </div>
  </fieldset>
  <div dialog-footer>
    <baps-section-footer [divider]="false">
      <baps-button sectionFooterStart label="Ask a question" icon="send" severity="secondary" [text]="true" />
      <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
      <baps-button label="Choose" (click)="ui.open = false" />
    </baps-section-footer>
  </div>
</baps-dialog>`,
    { plan: 'child' },
  ),
};

/**
 * Untitled "Payment method": saved cards as radio cards, each with "Set as
 * default" and "Edit" actions under its expiry.
 */
export const PaymentMethod: Story = {
  render: modal(
    'Change card',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="30rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Change your payment method" description="The card your monthly Annadan Seva is charged to.">
    <baps-featured-icon modalHeaderMedia icon="card-search" severity="primary" theme="modern" size="md" />
  </baps-modal-header>
  <fieldset class="baps-modal-body">
    <legend class="p-hidden-accessible">Saved cards</legend>
    @for (card of ui.cards; track card.id) {
      <div class="baps-modal-field">
        <baps-checkbox-card type="radio" name="card" [value]="card.id" icon="card-send" [label]="card.label"
          [hint]="card.expiry" [(ngModel)]="ui.card" />
        <!-- Outside the card, not in it: the card is a label, and a button
             inside a label both nests interactive content and selects the
             card on every click. -->
        <span class="baps-modal-actions">
          <baps-button label="Set as default" severity="secondary" [text]="true" size="small" [ariaLabel]="'Set ' + card.label + ' as default'" />
          <baps-button label="Edit" [text]="true" size="small" [ariaLabel]="'Edit ' + card.label" />
        </span>
      </div>
    }
  </fieldset>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Confirm" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    {
      card: 'visa-2100',
      cards: [
        { id: 'visa-2100', label: 'Visa ending in 2100', expiry: 'Expires 08/2029' },
        { id: 'rupay-5101', label: 'RuPay ending in 5101', expiry: 'Expires 03/2028' },
        { id: 'visa-1100', label: 'Visa ending in 1100', expiry: 'Expires 11/2027' },
      ],
    },
  ),
};
