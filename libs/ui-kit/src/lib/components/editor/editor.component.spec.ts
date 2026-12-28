import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { Editor } from 'primeng/editor';
import { BapsEditor, BAPS_EDITOR_BUBBLE_BUTTONS, bubbleButtonOn, editorLimitHint } from './editor.component';

/**
 * The wrapper's own surface: which toolbar it draws, the "n / max" count, the
 * state classes the skin keys off, the attach output, and the value carried
 * back to the form. Quill itself is PrimeNG's concern and is not exercised.
 *
 * Expected noise: PrimeNG's lazy `import('quill')` fails under Jest (Quill
 * ships ESM that Jest does not transform), and PrimeNG logs "Cannot use
 * import statement outside a module" instead of throwing. Nothing here
 * depends on Quill having loaded; Storybook covers the live editor.
 */
@Component({
  imports: [BapsEditor, ReactiveFormsModule],
  template: `<baps-editor [formControl]="control" [toolbar]="toolbar()" [maxLength]="max()" [invalid]="invalid()" (attach)="attached = attached + 1" />`,
})
class Host {
  readonly control = new FormControl<string | null>(null);
  readonly toolbar = signal<'default' | 'compact'>('default');
  readonly max = signal<number | undefined>(200);
  readonly invalid = signal(false);
  attached = 0;
}

async function setup(init: (h: Host) => void = () => undefined): Promise<ComponentFixture<Host>> {
  await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
  const fixture = TestBed.createComponent(Host);
  init(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture;
}

const el = (f: ComponentFixture<Host>): HTMLElement => f.nativeElement.querySelector('baps-editor');
const editor = (f: ComponentFixture<Host>): BapsEditor =>
  f.debugElement.query((d) => d.componentInstance instanceof BapsEditor).componentInstance;
const labels = (f: ComponentFixture<Host>): string[] =>
  Array.from(el(f).querySelectorAll<HTMLElement>('.p-editor-toolbar [aria-label]')).map((b) => b.getAttribute('aria-label') ?? '');

describe('BapsEditor', () => {
  it('draws the full Figma bar by default', async () => {
    const f = await setup();
    expect(labels(f)).toEqual([
      'Bold', 'Italic', 'Underline', 'Strikethrough',
      'Font size', 'Font colour',
      'Align left', 'Align centre', 'Align right',
      'Bulleted list', 'Numbered list',
      'Attach file',
    ]);
  });

  it('draws the compact bar', async () => {
    const f = await setup((h) => h.toolbar.set('compact'));
    expect(labels(f)).toEqual([
      'Bold', 'Italic', 'Underline', 'Font size', 'Font colour', 'Alignment', 'Bulleted list', 'Attach file',
    ]);
  });

  it('counts text, not HTML, and hides the count without maxLength', async () => {
    const f = await setup();
    editor(f).onText({ htmlValue: '<p><b>Hello</b></p>', textValue: 'Hello\n', delta: {}, source: 'user' });
    f.detectChanges();
    expect(el(f).querySelector('.baps-editor__count')?.textContent?.trim()).toBe('5 / 200');
    expect(f.componentInstance.control.value).toBe('<p><b>Hello</b></p>');

    f.componentInstance.max.set(undefined);
    f.detectChanges();
    expect(el(f).querySelector('.baps-editor__count')).toBeNull();
  });

  it('sets the state classes the skin keys off', async () => {
    const f = await setup((h) => {
      h.invalid.set(true);
      h.control.disable();
    });
    expect(el(f).classList).toContain('baps-editor--invalid');
    expect(el(f).classList).toContain('baps-editor--disabled');
  });

  it('emits attach from the attach button', async () => {
    const f = await setup();
    el(f).querySelector<HTMLButtonElement>('.baps-editor__attach')?.click();
    expect(f.componentInstance.attached).toBe(1);
  });
});

@Component({
  imports: [BapsEditor],
  template: `<baps-editor ariaLabel="Sabha notes" toolbar="advanced" size="md" [floatingToolbar]="true" [bubbleMenu]="true" [characterLimit]="10" />`,
})
class UntitledHost {}

describe('BapsEditor Untitled options', () => {
  async function untitled() {
    await TestBed.configureTestingModule({ imports: [UntitledHost] }).compileComponents();
    const fixture = TestBed.createComponent(UntitledHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-editor');
    const ed: BapsEditor = fixture.debugElement.query((d) => d.componentInstance instanceof BapsEditor).componentInstance;
    return { fixture, host, ed };
  }

  it('draws the advanced bar: font first, link and image before attach', async () => {
    const { host } = await untitled();
    const names = Array.from(host.querySelectorAll('.p-editor-toolbar [aria-label]')).map((b) => b.getAttribute('aria-label'));
    expect(names[0]).toBe('Font');
    expect(names.slice(-3)).toEqual(['Link', 'Insert image', 'Attach file']);
  });

  it('sets the size, floating and overlay classes', async () => {
    const { host } = await untitled();
    expect(host.classList).toContain('baps-editor--md');
    expect(host.classList).toContain('baps-editor--floating');
    expect(host.classList).toContain('baps-editor--overlay');
  });

  it('shows characters left, then over the limit, without blocking input', async () => {
    const { fixture, host, ed } = await untitled();
    const hint = () => host.querySelector('.baps-editor__hint');
    expect(hint()?.textContent?.trim()).toBe('10 characters left');
    // Through PrimeNG's output, so the template listener marks the view dirty.
    const prime = fixture.debugElement.query(By.directive(Editor)).componentInstance as Editor;
    prime.onTextChange.emit({ htmlValue: '<p>Jai Swaminarayan</p>', textValue: 'Jai Swaminarayan\n', delta: {}, source: 'user' });
    fixture.detectChanges();
    expect(hint()?.textContent?.trim()).toBe('6 characters over the limit');
    expect(hint()?.classList).toContain('baps-editor__hint--over');
  });

  it('places the bubble over a selection, formats it, and hides it without one', async () => {
    const { fixture, host, ed } = await untitled();
    const formats: Record<string, unknown> = { bold: true };
    const quill = {
      container: { offsetLeft: 0, offsetTop: 40 } as HTMLElement,
      getSelection: () => ({ index: 0, length: 5 }),
      getBounds: () => ({ left: 10, top: 8, width: 40 }),
      getFormat: () => ({ ...formats }),
      format: jest.fn((name: string, value: unknown) => (formats[name] = value)),
      getModule: () => ({}),
      getLength: () => 1,
      on: jest.fn(),
    };
    ed.onInit({ editor: { ...quill, root: document.createElement('div') } });
    expect(quill.on).toHaveBeenCalledWith('editor-change', expect.any(Function));
    ed.syncBubble({ index: 0, length: 5 });
    fixture.detectChanges();
    const bubble = host.querySelector<HTMLElement>('.baps-editor__bubble');
    expect(bubble?.style.left).toBe('30px');
    expect(bubble?.style.top).toBe('48px');
    expect(bubble?.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('.baps-editor__bubble-button--on')?.getAttribute('title')).toBe('Bold');

    (host.querySelector('.baps-editor__bubble-button[title="Bold"]') as HTMLButtonElement).click();
    expect(quill.format).toHaveBeenCalledWith('bold', false, 'user');

    ed.syncBubble(null);
    fixture.detectChanges();
    expect(host.querySelector('.baps-editor__bubble')).toBeNull();
  });
});

describe('editor helpers', () => {
  it('reads align left as no align format', () => {
    const [, , , left, centre] = BAPS_EDITOR_BUBBLE_BUTTONS;
    expect(bubbleButtonOn(left, {})).toBe(true);
    expect(bubbleButtonOn(centre, { align: 'center' })).toBe(true);
    expect(bubbleButtonOn(left, { align: 'center' })).toBe(false);
  });

  it('words the limit hint', () => {
    expect(editorLimitHint(100, 99)).toBe('1 character left');
    expect(editorLimitHint(100, 101)).toBe('1 character over the limit');
  });
});
