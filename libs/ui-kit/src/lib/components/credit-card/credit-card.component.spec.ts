import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BAPS_CREDIT_CARD_TYPES, BapsCreditCard } from './credit-card.component';

@Component({
  imports: [BapsCreditCard],
  template: `
    <baps-credit-card id="d" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
    <baps-credit-card id="s" type="gray-strip" [width]="240" brand="sampark" class="consumer" />
    <baps-credit-card id="v" type="salmon-strip-vertical" ariaLabel="Seva card" />
    <baps-credit-card id="g" type="transparent-gradient" />
  `,
})
class HostComponent {}

describe('BapsCreditCard', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('lists the thirteen Untitled types', () => {
    expect(BAPS_CREDIT_CARD_TYPES.length).toBe(13);
  });

  it('defaults to brand-dark at 316x190, unscaled, one labelled image', () => {
    const host = el('#d');
    expect(host.className).toBe('baps-credit-card--brand-dark');
    expect(host.style.width).toBe('316px');
    expect(host.style.height).toBe('190px');
    expect(el('#d .baps-credit-card__face').style.transform).toBe('');
    expect(host.getAttribute('role')).toBe('img');
    expect(host.getAttribute('aria-label')).toBe('BAPS Charities card, •••• •••• •••• 2100, Nilesh Patel, expires 08/29');
    expect(el('#d .baps-credit-card__holder').textContent).toBe('Nilesh Patel');
    expect(el('#d .baps-credit-card__stripe')).toBeNull();
    expect(el('#d .baps-credit-card__diffuser')).toBeNull();
    for (const svg of Array.from(fixture.nativeElement.querySelectorAll('#d svg')) as Element[]) {
      expect(svg.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('width scales the face and keeps the 316:190 ratio', () => {
    const host = el('#s');
    expect(host.style.width).toBe('240px');
    expect(parseFloat(host.style.height)).toBeCloseTo((240 * 190) / 316, 5);
    expect(el('#s .baps-credit-card__face').style.transform).toBe(`scale(${240 / 316})`);
    expect(host.classList.contains('baps-sampark')).toBe(true);
    expect(host.classList.contains('consumer')).toBe(true);
    expect(el('#s .baps-credit-card__stripe')).not.toBeNull();
    expect(host.getAttribute('aria-label')).toBe('Payment card');
  });

  it('vertical strip types draw the stripe; ariaLabel overrides the name', () => {
    expect(el('#v .baps-credit-card__stripe')).not.toBeNull();
    expect(el('#v').getAttribute('aria-label')).toBe('Seva card');
  });

  it('transparent-gradient draws the four-disc diffuser', () => {
    expect(el('#g .baps-credit-card__diffuser').children.length).toBe(4);
  });
});
