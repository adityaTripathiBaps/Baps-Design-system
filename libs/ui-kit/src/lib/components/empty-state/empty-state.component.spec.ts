import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsEmptyState, type BapsEmptyStatePattern, type BapsEmptyStateSize } from './empty-state.component';

@Component({
  imports: [BapsEmptyState],
  template: `
    <baps-empty-state
      title="No sabhas scheduled"
      description="Plan the first sabha of the month."
      icon="calendar"
      [fileType]="fileType()"
      [size]="size()"
      [pattern]="pattern()"
    >
      <button type="button">New sabha</button>
    </baps-empty-state>
  `,
})
class Host {
  readonly fileType = signal<string | undefined>(undefined);
  readonly size = signal<BapsEmptyStateSize>('md');
  readonly pattern = signal<BapsEmptyStatePattern>('none');
}

describe('BapsEmptyState', () => {
  it('sizes the featured icon by the empty-state size', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-empty-state');
    expect(host.classList).toContain('baps-empty-state--md');
    expect(host.classList).toContain('baps-empty-state--pattern-none');
    expect(host.querySelector('baps-featured-icon')?.classList).toContain('baps-featured-icon--lg');
    expect(host.querySelector('.baps-empty-state__actions button')?.textContent).toBe('New sabha');

    fixture.componentInstance.size.set('lg');
    fixture.componentInstance.pattern.set('circles');
    fixture.detectChanges();
    expect(host.querySelector('baps-featured-icon')?.classList).toContain('baps-featured-icon--xl');
    expect(host.classList).toContain('baps-empty-state--pattern-circles');
  });

  it('fileType wins over icon and is decorative', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.fileType.set('CSV');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-empty-state');
    expect(host.querySelector('baps-featured-icon')).toBeNull();
    const file = host.querySelector('.baps-empty-state__file');
    expect(file?.getAttribute('aria-hidden')).toBe('true');
    expect(file?.textContent?.trim()).toBe('CSV');
  });
});
