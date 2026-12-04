import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { InputMask } from 'primeng/inputmask';
import { BapsInputMask } from './input-mask.component';

@Component({
  imports: [BapsInputMask, ReactiveFormsModule],
  template: `<baps-input-mask mask="999-99-9999" inputId="ssn" slotChar="#" [unmask]="true" [formControl]="control" [brand]="brand()" />`,
})
class Host {
  readonly control = new FormControl<string | null>(null, Validators.required);
  readonly brand = signal<'mybky' | 'sampark'>('mybky');
}

async function render(configure: (h: Host) => void = () => undefined) {
  const f = TestBed.createComponent(Host);
  configure(f.componentInstance);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}
const wrapper = (f: Awaited<ReturnType<typeof render>>) =>
  f.debugElement.query(By.directive(BapsInputMask)).componentInstance as any;

describe('BapsInputMask', () => {
  it('forwards the mask inputs to PrimeNG', async () => {
    const f = await render();
    const p = f.debugElement.query(By.directive(InputMask)).componentInstance as any;
    expect(p.mask).toBe('999-99-9999');
    expect(p.slotChar).toBe('#');
    expect(p.unmask).toBe(true);
    expect(f.nativeElement.querySelector('input#ssn')).toBeTruthy();
  });

  it('reports typed values to the form', async () => {
    const f = await render();
    wrapper(f).onModel('123456789');
    expect(f.componentInstance.control.value).toBe('123456789');
  });

  it('follows the form error on Sampark', async () => {
    const f = await render((h) => h.brand.set('sampark'));
    f.componentInstance.control.markAsTouched();
    f.detectChanges();
    expect(wrapper(f).resolvedInvalid).toBe(true);
  });

  it('emits inputKeydown, and the deprecated keydown, for a key in the field', async () => {
    const f = await render();
    const w = wrapper(f);
    const seen: string[] = [];
    w.inputKeydown.subscribe(() => seen.push('inputKeydown'));
    w.keydown.subscribe(() => seen.push('keydown'));
    const input = f.nativeElement.querySelector('input#ssn') as HTMLInputElement;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true }));
    expect(seen).toEqual(['inputKeydown', 'keydown']);
  });

  // Pins why `keydown` is deprecated. Delete with the output in the next major.
  it('a host (keydown) binding gets both the deprecated output and the native event', async () => {
    @Component({
      imports: [BapsInputMask],
      template: `<baps-input-mask mask="999" inputId="k" (keydown)="count = count + 1" />`,
    })
    class KeydownHost {
      count = 0;
    }
    const f = TestBed.createComponent(KeydownHost);
    f.detectChanges();
    await f.whenStable();
    const input = f.nativeElement.querySelector('input#k') as HTMLInputElement;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true }));
    expect(f.componentInstance.count).toBe(2);
  });

  it('follows the form disabled state', async () => {
    const f = await render();
    f.componentInstance.control.disable();
    f.detectChanges();
    expect(wrapper(f).disabled).toBe(true);
  });
});
