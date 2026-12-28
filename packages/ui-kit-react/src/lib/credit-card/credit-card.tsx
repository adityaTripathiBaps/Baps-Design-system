import { createElement, type CSSProperties, type HTMLAttributes, type ReactElement, type Ref } from 'react';

export type BapsCreditCardType =
  | 'brand-dark'
  | 'brand-light'
  | 'gray-dark'
  | 'gray-light'
  | 'transparent'
  | 'transparent-gradient'
  | 'transparent-strip'
  | 'gray-strip'
  | 'gradient-strip'
  | 'salmon-strip'
  | 'gray-strip-vertical'
  | 'gradient-strip-vertical'
  | 'salmon-strip-vertical';
export type BapsCreditCardBrand = 'mybky' | 'sampark';

/** The card's designed size; width scales the whole face from it. */
export const BAPS_CREDIT_CARD_WIDTH = 316;
export const BAPS_CREDIT_CARD_HEIGHT = 190;

export type BapsCreditCardProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  type?: BapsCreditCardType;
  company?: string;
  /** Write it as it should be read; mask digits yourself. */
  cardNumber?: string;
  /** Shown in capitals by CSS; the accessible name keeps the original case. */
  cardHolder?: string;
  /** MM/YY. */
  cardExpiration?: string;
  /** Rendered width in px; the 316x190 face is scaled to fit. */
  width?: number;
  brand?: BapsCreditCardBrand;
  ref?: Ref<HTMLElement>;
};

/** The accessible name the card gets when no aria-label is passed. */
export function getCreditCardLabel(company?: string, cardNumber?: string, cardHolder?: string, cardExpiration?: string): string {
  const parts = [company && `${company} card`, cardNumber, cardHolder, cardExpiration && `expires ${cardExpiration}`];
  return parts.filter(Boolean).join(', ') || 'Payment card';
}

/** Payment card picture; same host contract and CSS as the Angular component. */
export function BapsCreditCard({
  type = 'brand-dark',
  company = '',
  cardNumber = '',
  cardHolder = '',
  cardExpiration = '',
  width = BAPS_CREDIT_CARD_WIDTH,
  brand = 'mybky',
  className,
  style,
  ref,
  'aria-label': ariaLabel,
  ...nativeProps
}: BapsCreditCardProps): ReactElement {
  const hostClassName = [`baps-credit-card--${type}`, brand === 'sampark' && 'baps-sampark', className]
    .filter(Boolean)
    .join(' ');
  const hostStyle: CSSProperties = {
    ...style,
    width: `${width}px`,
    height: `${(width * BAPS_CREDIT_CARD_HEIGHT) / BAPS_CREDIT_CARD_WIDTH}px`,
  };
  const faceStyle: CSSProperties | undefined =
    width === BAPS_CREDIT_CARD_WIDTH ? undefined : { transform: `scale(${width / BAPS_CREDIT_CARD_WIDTH})` };

  return createElement(
    'baps-credit-card',
    {
      ...nativeProps,
      ref,
      role: 'img',
      'aria-label': ariaLabel || getCreditCardLabel(company, cardNumber, cardHolder, cardExpiration),
      className: hostClassName,
      style: hostStyle,
    },
    <div className="baps-credit-card__face" style={faceStyle}>
      {type === 'transparent-gradient' && (
        <span className="baps-credit-card__diffuser" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
      {type.includes('strip') && <span className="baps-credit-card__stripe" aria-hidden="true" />}
      <div className="baps-credit-card__header">
        <span className="baps-credit-card__company">{company}</span>
        <svg className="baps-credit-card__contactless" viewBox="0 0 20 24" fill="none" aria-hidden="true" focusable="false">
          <path d="M6 8.5a5 5 0 0 1 0 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M10 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M14 3.5a12 12 0 0 1 0 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </div>
      <div className="baps-credit-card__footer">
        <div className="baps-credit-card__details">
          <div className="baps-credit-card__meta">
            <span className="baps-credit-card__holder">{cardHolder}</span>
            <span className="baps-credit-card__expiration">{cardExpiration}</span>
          </div>
          <span className="baps-credit-card__number">
            {cardNumber}
            <span className="baps-credit-card__strut">{'\u200b'}</span>
          </span>
        </div>
        <span className="baps-credit-card__network">
          <svg viewBox="0 0 28 20" fill="none" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="26" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M1 7h26" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 13h8M5 15.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </div>
    </div>,
  );
}

BapsCreditCard.displayName = 'BapsCreditCard';
