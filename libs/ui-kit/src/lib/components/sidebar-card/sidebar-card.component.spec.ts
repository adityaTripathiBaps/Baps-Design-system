import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsSidebarCard } from './sidebar-card.component';

@Component({
  imports: [BapsSidebarCard],
  template: `
    <baps-sidebar-card id="u" heading="Seva hours used" text="Your team has used 80% of this month's hours." [progress]="80" [dismissible]="true" (dismissed)="dismissed = dismissed + 1">
      <div bapsSidebarCardActions><a href="#">View report</a></div>
    </baps-sidebar-card>
    <baps-sidebar-card id="a" layout="row" tone="outline" brand="sampark">
      <span>Nilesh Patel</span>
    </baps-sidebar-card>
    <baps-sidebar-card id="i" image="/sabha.jpg" imageAlt="Sabha hall" heading="Shibir photos" />
  `,
})
class HostComponent {
  dismissed = 0;
}

describe('BapsSidebarCard', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement | null;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('usage card: title, text, named progress bar, actions slot, dismiss', () => {
    expect(q('#u')?.className).toContain('baps-sidebar-card--default');
    expect(q('#u .baps-sidebar-card__heading')?.textContent).toBe('Seva hours used');
    expect(q('#u .baps-sidebar-card__supporting')?.textContent).toContain('80%');
    expect(q('#u [role="progressbar"]')?.getAttribute('aria-label')).toBe('Seva hours used');
    expect(q('#u .baps-sidebar-card__actions a')?.textContent).toBe('View report');
    const close = q('#u .baps-sidebar-card__dismiss button') as HTMLButtonElement;
    expect(close.getAttribute('aria-label')).toBe('Dismiss');
    close.click();
    expect(fixture.componentInstance.dismissed).toBe(1);
  });

  it('empty slots stay empty so CSS can hide them; no progress or dismiss unless asked', () => {
    expect(q('#a .baps-sidebar-card__media')?.children.length).toBe(0);
    expect(q('#a .baps-sidebar-card__actions')?.children.length).toBe(0);
    expect(q('#a baps-progressbar')).toBeNull();
    expect(q('#a baps-close-button')).toBeNull();
    expect(q('#a .baps-sidebar-card__text')).toBeNull();
  });

  it('account card: row layout, outline tone, Sampark; image card has alt text', () => {
    const a = q('#a') as HTMLElement;
    expect(a.classList.contains('baps-sidebar-card--row')).toBe(true);
    expect(a.classList.contains('baps-sidebar-card--outline')).toBe(true);
    expect(a.classList.contains('baps-sampark')).toBe(true);
    expect(q('#a .baps-sidebar-card__content')?.textContent).toContain('Nilesh Patel');
    expect(q('#i img')?.getAttribute('alt')).toBe('Sabha hall');
  });
});
