import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsCodeSnippet, type BapsCodeSnippetFile } from './code-snippet.component';

const CODE = 'const a = 1;\n\nconst b = 2;\nconst c = 3;\n';

@Component({
  imports: [BapsCodeSnippet],
  template: `
    <baps-code-snippet
      [code]="code"
      [files]="files()"
      [maxLines]="maxLines()"
      [theme]="theme()"
      (copied)="copiedText = $event"
    />
  `,
})
class Host {
  readonly code = CODE;
  readonly files = signal<BapsCodeSnippetFile[] | undefined>(undefined);
  readonly maxLines = signal<number | undefined>(undefined);
  readonly theme = signal<'light' | 'dark'>('light');
  copiedText = '';
}

function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-code-snippet');
  return { fixture, host };
}

describe('BapsCodeSnippet', () => {
  it('renders one line element per line, keeping blank lines, in a focusable named region', () => {
    const { host } = setup();
    const lines = host.querySelectorAll('.baps-code-snippet__line');
    expect(lines.length).toBe(4);
    expect(lines[1].textContent).toBe('');
    const pre = host.querySelector('pre');
    expect(pre?.getAttribute('role')).toBe('region');
    expect(pre?.getAttribute('tabindex')).toBe('0');
    expect(pre?.getAttribute('aria-label')).toBe('Code');
  });

  it('copies the code, emits it and announces Copied', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { fixture, host } = setup();
    (host.querySelector('button[aria-label="Copy code"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(writeText).toHaveBeenCalledWith(CODE);
    expect(fixture.componentInstance.copiedText).toBe(CODE);
    expect(host.querySelector('[aria-live="polite"]')?.textContent).toBe('Copied');
    expect(host.querySelector('button[aria-label="Copied"]')).not.toBeNull();
  });

  it('collapses beyond maxLines and toggles with Show more', () => {
    const { fixture, host } = setup();
    fixture.componentInstance.maxLines.set(2);
    fixture.detectChanges();
    expect(host.classList).toContain('baps-code-snippet--collapsed');
    expect(host.style.getPropertyValue('--baps-code-snippet-max-lines')).toBe('2');
    const toggle = host.querySelector('.baps-code-snippet__toggle button') as HTMLButtonElement;
    expect(toggle.textContent).toContain('Show more');
    toggle.click();
    fixture.detectChanges();
    expect(host.classList).not.toContain('baps-code-snippet--collapsed');
    expect(toggle.textContent).toContain('Show less');
  });

  it('two or more files become tabs; dark theme puts .baps-dark on the host', () => {
    const { fixture, host } = setup();
    fixture.componentInstance.files.set([
      { name: 'sabha.ts', code: 'a' },
      { name: 'sabha.html', code: 'b\nc' },
    ]);
    fixture.componentInstance.theme.set('dark');
    fixture.detectChanges();
    const tabs = host.querySelectorAll('[role="tab"]');
    expect(Array.from(tabs).map((t) => t.textContent?.trim())).toEqual(['sabha.ts', 'sabha.html']);
    expect(host.querySelectorAll('[role="tabpanel"]').length).toBe(2);
    expect(host.classList).toContain('baps-dark');
  });
});
