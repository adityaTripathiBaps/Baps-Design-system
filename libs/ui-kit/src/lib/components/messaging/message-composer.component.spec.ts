import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsMessageComposer, type BapsMessageComposerVariant, bapsApplyMessageFormat } from './message-composer.component';

@Component({
  imports: [BapsMessageComposer],
  template: `<baps-message-composer [variant]="variant" (send)="sent = $event" (attach)="attached = true" />`,
})
class HostComponent {
  variant: BapsMessageComposerVariant = 'simple';
  sent?: string;
  attached = false;
}

describe('bapsApplyMessageFormat', () => {
  it('wraps the selection and keeps it selected', () => {
    expect(bapsApplyMessageFormat('Jai Swaminarayan', 4, 16, 'bold')).toEqual({ value: 'Jai **Swaminarayan**', selectionStart: 6, selectionEnd: 18 });
    expect(bapsApplyMessageFormat('sabha', 0, 5, 'italic').value).toBe('_sabha_');
    expect(bapsApplyMessageFormat('roster', 0, 6, 'link').value).toBe('[roster](https://)');
  });

  it('prefixes every selected line for lists', () => {
    expect(bapsApplyMessageFormat('Rice\nDal', 0, 8, 'bulleted-list').value).toBe('- Rice\n- Dal');
    expect(bapsApplyMessageFormat('Note\nRice\nDal', 7, 13, 'numbered-list').value).toBe('Note\n1. Rice\n2. Dal');
  });
});

describe('BapsMessageComposer', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const qa = (sel: string) => Array.from(fixture.nativeElement.querySelectorAll(sel)) as HTMLElement[];
  const textarea = () => q('textarea') as HTMLTextAreaElement;
  const sendButton = () => q('.baps-message-composer__send button') as HTMLButtonElement;
  const type = (value: string) => {
    textarea().value = value;
    textarea().dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };

  const create = (variant: BapsMessageComposerVariant) => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.variant = variant;
    fixture.detectChanges();
  };

  it('simple: named field, Send disabled until there is text, Enter sends and clears', () => {
    create('simple');
    expect(textarea().getAttribute('aria-label')).toBe('Message');
    expect(textarea().placeholder).toBe('Send a message');
    expect(sendButton().disabled).toBe(true);
    expect(q('.baps-message-composer__tools')).toBeNull();
    type('  Jai Swaminarayan  ');
    expect(sendButton().disabled).toBe(false);
    textarea().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.sent).toBe('Jai Swaminarayan');
    expect(textarea().value).toBe('');
  });

  it('Shift + Enter does not send', () => {
    create('simple');
    type('Line one');
    textarea().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true }));
    expect(fixture.componentInstance.sent).toBeUndefined();
  });

  it('toolbar: named attach, emoji and mention buttons', () => {
    create('toolbar');
    const names = qa('.baps-message-composer__tools button').map((b) => b.getAttribute('aria-label'));
    expect(names).toEqual(['Attach a file', 'Add emoji', 'Mention someone']);
    (q('.baps-message-composer__tools button') as HTMLButtonElement).click();
    expect(fixture.componentInstance.attached).toBe(true);
  });

  it('formatting: a labelled group whose Bold wraps the selection', () => {
    create('formatting');
    const group = q('[aria-label="Formatting"]');
    expect(group.getAttribute('role')).toBe('group');
    type('Annakut');
    textarea().setSelectionRange(0, 7);
    (q('[aria-label="Formatting"] button[aria-label="Bold"]') as HTMLButtonElement).click();
    expect(textarea().value).toBe('**Annakut**');
  });
});
