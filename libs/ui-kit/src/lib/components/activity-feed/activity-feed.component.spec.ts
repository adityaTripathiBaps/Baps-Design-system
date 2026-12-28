import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  BapsActivityFeed,
  type BapsActivityActionEvent,
  type BapsActivityFeedLayout,
  type BapsActivityFeedVariant,
  type BapsActivityItem,
} from './activity-feed.component';

@Component({
  standalone: true,
  imports: [BapsActivityFeed],
  template: `
    <baps-activity-feed ariaLabel="Recent seva activity" [items]="items" [layout]="layout()" [variant]="variant()" (actionClick)="last = $event" />
  `,
})
class Host {
  readonly items: BapsActivityItem[] = [
    {
      name: 'Nilesh Patel',
      initials: 'NP',
      time: '2 mins ago',
      datetime: '2026-12-26T18:30',
      text: 'Signed up for',
      target: 'Diwali parking seva',
      unread: true,
      actions: [{ label: 'Decline' }, { label: 'Approve', key: 'approve', severity: 'primary' }],
    },
    {
      name: 'Sabha office',
      icon: 'file',
      time: '1 hour ago',
      text: 'Shared',
      attachment: { name: 'Sabha schedule.pdf', size: '720 KB', href: '#schedule' },
      tags: [{ value: 'Schedule', severity: 'info' }],
      comment: 'Please review before Sunday.',
      self: true,
    },
  ];
  readonly layout = signal<BapsActivityFeedLayout>('divided');
  readonly variant = signal<BapsActivityFeedVariant>('feed');
  last?: BapsActivityActionEvent;
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-activity-feed');
  return { fixture, host };
}

describe('BapsActivityFeed', () => {
  it('renders a named ordered list with times, unread text and a hidden lead', async () => {
    const { host } = await setup();
    const list = host.querySelector('ol') as HTMLOListElement;
    expect(list.getAttribute('aria-label')).toBe('Recent seva activity');
    expect(list.children.length).toBe(2);
    expect(host.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-26T18:30');
    expect(host.querySelector('.baps-activity-feed__unread')?.textContent).toBe('Unread');
    expect(host.querySelector('.baps-activity-feed__lead')?.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('.baps-activity-feed__target')?.textContent).toBe('Diwali parking seva');
  });

  it('second item: featured icon, linked file, tag and bubble', async () => {
    const { host } = await setup();
    const second = host.querySelectorAll('li')[1] as HTMLElement;
    expect(second.querySelector('baps-featured-icon')).not.toBeNull();
    expect(second.querySelector('a.baps-activity-feed__file')?.getAttribute('href')).toBe('#schedule');
    expect(second.querySelector('baps-tag')).not.toBeNull();
    expect(second.querySelector('.baps-activity-feed__bubble')?.textContent).toBe('Please review before Sunday.');
  });

  it('maps layout and variant to classes; self only counts in messages', async () => {
    const { fixture, host } = await setup();
    expect(host.classList).toContain('baps-activity-feed--divided');
    expect(host.querySelector('.baps-activity-feed__item--self')).toBeNull();
    fixture.componentInstance.layout.set('connected');
    fixture.componentInstance.variant.set('messages');
    fixture.detectChanges();
    expect(host.classList).toContain('baps-activity-feed--connected');
    expect(host.classList).toContain('baps-activity-feed--messages');
    expect(host.querySelector('.baps-activity-feed__item--self')).not.toBeNull();
  });

  it('emits actionClick with the item, index and key', async () => {
    const { fixture, host } = await setup();
    const buttons = host.querySelectorAll('baps-button');
    (buttons[1] as HTMLElement).click();
    expect(fixture.componentInstance.last?.key).toBe('approve');
    expect(fixture.componentInstance.last?.index).toBe(0);
  });
});
