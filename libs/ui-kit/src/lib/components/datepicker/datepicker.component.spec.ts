import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DatePicker } from 'primeng/datepicker';
import { SharedModule } from 'primeng/api';
import { BapsDatepicker } from './datepicker.component';

/**
 * Pins the three things this wrapper is actually responsible for, all of
 * which are invisible to the type system:
 *
 * 1. Brand host classes. `.baps-ds-sampark` is not decorative — the
 *    pre-existing calendar skin in _select-sampark.scss scopes itself to
 *    `:is(.baps-ds-sampark, baps-select.baps-sampark)`, an :is() list that
 *    cannot see a `baps-datepicker` host. Drop that class and a per-instance
 *    Sampark datepicker silently renders the MyBKY skin. That is exactly the
 *    bug select.component.spec.ts was written for, one component over.
 * 2. Portal scope. The panel appends to <body> and escapes every ancestor
 *    scope, so the class has to ride on the panel itself.
 * 3. Accessible name. An unnamed combobox is the control's default a11y
 *    failure; `ariaLabel` falls back to `placeholder`.
 */
@Component({
  imports: [BapsDatepicker],
  template: `
    <baps-datepicker
      [brand]="brand"
      [panelStyleClass]="panelStyleClass"
      [ariaLabel]="ariaLabel"
      [placeholder]="placeholder"
    />
  `,
})
class Host {
  brand: 'mybky' | 'sampark' = 'mybky';
  panelStyleClass?: string;
  ariaLabel?: string;
  placeholder?: string;
}

async function render(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  await fixture.whenStable();
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

function instanceOf(fixture: Awaited<ReturnType<typeof render>>): BapsDatepicker {
  return fixture.debugElement.query(By.directive(BapsDatepicker))
    .componentInstance as BapsDatepicker;
}

function hostOf(fixture: Awaited<ReturnType<typeof render>>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector('baps-datepicker')!;
}

describe('BapsDatepicker brand scoping', () => {
  it('emits no brand class for the default mybky brand', async () => {
    const host = hostOf(await render());
    expect(host.classList.contains('baps-sampark')).toBe(false);
    expect(host.classList.contains('baps-ds-sampark')).toBe(false);
  });

  it('emits both scope classes for brand="sampark"', async () => {
    const host = hostOf(await render({ brand: 'sampark' }));
    expect(host.classList.contains('baps-sampark')).toBe(true);
    // Without this one the _select-sampark.scss calendar rules never match.
    expect(host.classList.contains('baps-ds-sampark')).toBe(true);
  });

  it('toggles the scope classes when brand changes at runtime', async () => {
    // The test env is zoneless; a signal input schedules change detection
    // the way a consuming app would, where a mutated plain property + a
    // forced detectChanges() would only trip NG0100.
    @Component({
      imports: [BapsDatepicker],
      template: `<baps-datepicker [brand]="brand()" />`,
    })
    class SignalHost {
      readonly brand = signal<'mybky' | 'sampark'>('sampark');
    }

    const fixture = TestBed.createComponent(SignalHost);
    await fixture.whenStable();
    const host = (fixture.nativeElement as HTMLElement).querySelector('baps-datepicker')!;
    expect(host.classList.contains('baps-ds-sampark')).toBe(true);

    fixture.componentInstance.brand.set('mybky');
    await fixture.whenStable();
    expect(host.classList.contains('baps-ds-sampark')).toBe(false);
  });
});

describe('BapsDatepicker portaled panel scope', () => {
  it('adds baps-ds-sampark to the panel for brand="sampark"', async () => {
    expect(instanceOf(await render({ brand: 'sampark' })).resolvedPanelStyleClass).toBe(
      'baps-datepicker-panel baps-ds-sampark',
    );
  });

  it('adds only the kit panel class for the mybky brand', async () => {
    expect(instanceOf(await render()).resolvedPanelStyleClass).toBe('baps-datepicker-panel');
  });

  it('preserves a consumer panelStyleClass alongside the scope class', async () => {
    const fixture = await render({ brand: 'sampark', panelStyleClass: 'my-panel' });
    expect(instanceOf(fixture).resolvedPanelStyleClass).toBe('my-panel baps-datepicker-panel baps-ds-sampark');
  });

  it('does not double-append when the consumer already set the scope class', async () => {
    const fixture = await render({ brand: 'sampark', panelStyleClass: 'baps-ds-sampark' });
    expect(instanceOf(fixture).resolvedPanelStyleClass).toBe('baps-ds-sampark baps-datepicker-panel');
  });
});

describe('BapsDatepicker accessible name', () => {
  it('uses an explicit ariaLabel', async () => {
    const fixture = await render({ ariaLabel: 'Event date', placeholder: 'Pick one' });
    expect(instanceOf(fixture).resolvedAriaLabel).toBe('Event date');
  });

  it('falls back to the placeholder when no ariaLabel is given', async () => {
    const fixture = await render({ placeholder: 'Pick one' });
    expect(instanceOf(fixture).resolvedAriaLabel).toBe('Pick one');
  });

  it('stays undefined when neither is given, rather than emitting an empty label', async () => {
    expect(instanceOf(await render()).resolvedAriaLabel).toBeUndefined();
  });
});

describe('BapsDatepicker form control', () => {
  it('writes through the CVA and clears back to null', async () => {
    const dp = instanceOf(await render());
    const changes: unknown[] = [];
    dp.registerOnChange((v) => changes.push(v));

    const range = [new Date(2025, 0, 10), new Date(2025, 1, 20)];
    dp.writeValue(range);
    expect(dp.value).toBe(range);

    // In range mode ngModel already holds the tuple when onSelect fires,
    // so the wrapper must forward `value`, not the clicked day.
    dp.onDateSelect(new Date(2025, 1, 20));
    expect(changes.at(-1)).toBe(range);

    dp.onDateClear();
    expect(dp.value).toBeNull();
    expect(changes.at(-1)).toBeNull();
  });

  // The button bar's Clear runs PrimeNG onClearButtonClick, which emits
  // onClearClick, NOT onClear (that is the input's x icon). The wrapper only
  // listened to onClear, so the form kept the old date.
  it('reports null to the form when the button-bar Clear is used', async () => {
    const fixture = await render();
    const dp = instanceOf(fixture);
    const changes: unknown[] = [];
    dp.registerOnChange((v) => changes.push(v));
    dp.writeValue(new Date(2025, 0, 10));

    const prime = fixture.debugElement.query(By.directive(DatePicker))
      .componentInstance as DatePicker;
    prime.onClearButtonClick(new MouseEvent('click'));

    expect(changes.at(-1)).toBeNull();
    expect(dp.value).toBeNull();
  });

  it('mirrors setDisabledState onto the disabled input', async () => {
    const dp = instanceOf(await render());
    dp.setDisabledState(true);
    expect(dp.disabled).toBe(true);
  });
});

describe('BapsDatepicker time inputs', () => {
  it('forwards timeOnly and hourFormat to PrimeNG, defaults unchanged', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    expect(inner.timeOnly).toBe(false);
    expect(inner.hourFormat).toBe('24');
    fixture.componentRef.setInput('timeOnly', true);
    fixture.componentRef.setInput('hourFormat', '12');
    fixture.detectChanges();
    expect(inner.timeOnly).toBe(true);
    expect(inner.hourFormat).toBe('12');
  });

  it('forwards defaultDate to PrimeNG (AT-068)', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    const date = new Date(2026, 0, 15);
    fixture.componentRef.setInput('defaultDate', date);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    expect(inner.defaultDate).toBe(date);
  });

  it('leaves PrimeNG on the current month when defaultDate is unset', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    expect(inner.defaultDate).toBeUndefined();
    expect(inner.currentMonth).toBe(new Date().getMonth());
  });
});

@Component({
  imports: [BapsDatepicker, SharedModule],
  template: `
    <baps-datepicker [showIcon]="true" iconDisplay="input">
      <ng-template pTemplate="inputicon" let-clickCallBack="clickCallBack"><i class="custom-icon"></i></ng-template>
    </baps-datepicker>
  `,
})
class TemplateHost {}

describe('BapsDatepicker template forwarding', () => {
  it('forwards a consumer pTemplate="inputicon" to the inner p-datepicker', () => {
    const fixture = TestBed.createComponent(TemplateHost);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as unknown as { _inputIconTemplate?: unknown };
    expect(inner._inputIconTemplate).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelector('.custom-icon')).not.toBeNull();
  });
});

describe('BapsDatepicker AT-081 pass-throughs', () => {
  it('forwards keepInvalid, default off as in PrimeNG', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    expect(inner.keepInvalid).toBe(false);
    fixture.componentRef.setInput('keepInvalid', true);
    fixture.detectChanges();
    expect(inner.keepInvalid).toBe(true);
  });

  it('re-emits PrimeNG onShow as shown', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    const seen: unknown[] = [];
    fixture.componentInstance.shown.subscribe((e) => seen.push(e));
    const event = document.createElement('div');
    inner.onShow.emit(event);
    expect(seen).toEqual([event]);
  });

  it('exposes the inner PrimeNG DatePicker as datePicker', () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const inner = fixture.debugElement.query(By.directive(DatePicker)).componentInstance as DatePicker;
    expect(fixture.componentInstance.datePicker).toBe(inner);
  });
});

describe('BapsDatepicker time-only host class', () => {
  it('marks the host baps-datepicker-time-only only when timeOnly is set', async () => {
    const fixture = TestBed.createComponent(BapsDatepicker);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('baps-datepicker-time-only')).toBe(false);
    fixture.componentRef.setInput('timeOnly', true);
    fixture.detectChanges();
    expect(host.classList.contains('baps-datepicker-time-only')).toBe(true);
  });
});
