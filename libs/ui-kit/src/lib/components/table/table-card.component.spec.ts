import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsTableCard } from './table-card.component';
import { BapsTableState } from './table-state.component';

@Component({
  imports: [BapsTableCard, BapsTableState],
  template: `
    <baps-table-card title="Volunteers" [description]="description" [size]="size" [headingLevel]="level" brand="sampark">
      <span bapsTableCardBadge class="badge">86 volunteers</span>
      <button bapsTableCardActions type="button">Add volunteer</button>
      <table class="inner"></table>
      <footer bapsTableCardFooter>pages</footer>
    </baps-table-card>
    <baps-table-state icon="info-circle" severity="error" title="Something went wrong" description="We could not load the volunteers.">
      <button type="button">Try again</button>
    </baps-table-state>
  `,
})
class Host {
  description?: string = 'Everyone on seva this Diwali.';
  size: 'sm' | 'md' = 'md';
  level = 2;
}

async function setup(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('BapsTableCard', () => {
  it('projects badge, actions, table and footer into their slots', async () => {
    const el = await setup();
    const card = el.querySelector('baps-table-card')!;
    expect(card.classList).toContain('baps-sampark');
    expect(card.hasAttribute('title')).toBe(false);
    expect(card.querySelector('.baps-table-card__title-row .badge')).not.toBeNull();
    expect(card.querySelector('.baps-table-card__actions button')!.textContent).toBe('Add volunteer');
    expect(card.querySelector('.baps-table-card__body > table.inner')).not.toBeNull();
    expect(card.lastElementChild!.tagName).toBe('FOOTER');
    expect(card.querySelector('h2')!.textContent).toBe('Volunteers');
    expect(card.querySelector('h2')!.hasAttribute('aria-level')).toBe(false);
    expect(card.querySelector('.baps-table-card__description')!.textContent).toContain('seva');
  });

  it('maps size sm, headingLevel and a missing description', async () => {
    const el = await setup({ size: 'sm', level: 3, description: undefined });
    const card = el.querySelector('baps-table-card')!;
    expect(card.classList).toContain('baps-table-card--sm');
    expect(card.querySelector('h2')!.getAttribute('aria-level')).toBe('3');
    expect(card.querySelector('.baps-table-card__description')).toBeNull();
  });
});

describe('BapsTableState', () => {
  it('is a status with a featured icon, title, description and actions', async () => {
    const el = await setup();
    const state = el.querySelector('baps-table-state')!;
    expect(state.getAttribute('role')).toBe('status');
    expect(state.hasAttribute('title')).toBe(false);
    expect(state.querySelector('baps-featured-icon')).not.toBeNull();
    expect(state.querySelector('.baps-table-state__title')!.textContent).toBe('Something went wrong');
    expect(state.querySelector('.baps-table-state__description')!.textContent).toContain('volunteers');
    expect(state.querySelector('.baps-table-state__actions button')!.textContent).toBe('Try again');
  });
});
