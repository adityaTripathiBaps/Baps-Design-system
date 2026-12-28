import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  BapsCommandMenu,
  filterCommandSections,
  type BapsCommandMenuItem,
  type BapsCommandMenuSection,
} from './command-menu.component';

const SECTIONS: BapsCommandMenuSection[] = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'invite', label: 'Invite volunteers', icon: 'user-plus', disabled: true },
      { id: 'report', label: 'Download seva report', icon: 'download' },
    ],
  },
  {
    id: 'people',
    title: 'Volunteers',
    items: [{ id: 'np', label: 'Nilesh Patel', description: '@nilesh', avatarLabel: 'NP', stacked: true }],
  },
];

@Component({
  imports: [BapsCommandMenu],
  template: `<baps-command-menu [inline]="true" [sections]="sections" (selectionChange)="picked.push($event)" />`,
})
class Host {
  sections = SECTIONS;
  picked: BapsCommandMenuItem[] = [];
}

describe('BapsCommandMenu', () => {
  // jsdom has no layout, so no scrollIntoView; record the call instead.
  const scroll = jest.fn();
  beforeAll(() => {
    Element.prototype.scrollIntoView = scroll;
  });

  async function render() {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    await f.whenStable();
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('input[role="combobox"]')!;
    const key = (k: string) => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
      f.detectChanges();
    };
    const type = (v: string) => {
      input.value = v;
      input.dispatchEvent(new Event('input'));
      f.detectChanges();
    };
    return { f, el, input, key, type };
  }

  it('renders grouped options with the combobox pattern', async () => {
    const { el, input } = await render();
    const list = el.querySelector('[role="listbox"]')!;
    expect(input.getAttribute('aria-controls')).toBe(list.id);
    const groups = list.querySelectorAll('[role="group"]');
    expect(groups.length).toBe(2);
    const title = groups[0].querySelector('.baps-command-menu__section-title')!;
    expect(groups[0].getAttribute('aria-labelledby')).toBe(title.id);
    expect(list.querySelectorAll('[role="option"]').length).toBe(4);
    const first = list.querySelector('[role="option"]')!;
    expect(input.getAttribute('aria-activedescendant')).toBe(first.id);
    expect(Array.from(first.querySelectorAll('kbd')).map((k) => k.textContent)).toEqual(['⌘', 'N']);
    expect(el.querySelector('.baps-command-menu__item--stacked baps-avatar')).not.toBeNull();
  });

  it('arrow keys skip disabled rows and wrap; Enter selects', async () => {
    const { f, el, input, key } = await render();
    key('ArrowDown');
    const active = () => el.querySelector('#' + input.getAttribute('aria-activedescendant'))?.textContent;
    expect(active()).toContain('Download seva report');
    expect(scroll).toHaveBeenCalledWith({ block: 'nearest' });
    key('ArrowDown');
    expect(active()).toContain('Nilesh Patel');
    key('ArrowDown');
    expect(active()).toContain('Create sabha');
    key('ArrowUp');
    key('Enter');
    expect(f.componentInstance.picked.map((i) => i.id)).toEqual(['np']);
  });

  it('filters case-insensitively and shows the empty state', async () => {
    const { el, type } = await render();
    type('SEVA');
    expect(el.querySelectorAll('[role="option"]').length).toBe(1);
    expect(el.querySelectorAll('[role="group"]').length).toBe(1);
    type('zzz');
    expect(el.querySelectorAll('[role="option"]').length).toBe(0);
    expect(el.querySelector('[role="status"]')?.textContent).toContain('No results found');
  });

  it('imageUrl leads the row with a square logo, before an avatar', async () => {
    const f = TestBed.createComponent(Host);
    f.componentInstance.sections = [
      { id: 'apps', items: [{ id: 'g', label: 'Google', imageUrl: 'data:,', avatarLabel: 'G' }] },
    ];
    f.detectChanges();
    const row = (f.nativeElement as HTMLElement).querySelector('[role="option"]')!;
    const img = row.querySelector('img.baps-command-menu__image')!;
    expect(img.getAttribute('alt')).toBe('');
    expect(row.querySelector('baps-avatar')).toBeNull();
  });

  it('a disabled row ignores clicks', async () => {
    const { f, el } = await render();
    (el.querySelectorAll('[role="option"]')[1] as HTMLElement).click();
    expect(f.componentInstance.picked).toEqual([]);
  });
});

describe('filterCommandSections', () => {
  it('keeps the original sections when the query is blank', () => {
    expect(filterCommandSections(SECTIONS, '  ').map((s) => s.id)).toEqual(['actions', 'people']);
  });
});
