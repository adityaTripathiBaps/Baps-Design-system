import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SharedModule } from 'primeng/api';
import { MeterGroup } from 'primeng/metergroup';
import { BapsMeterGroup, MeterItem } from './meter-group.component';

const ITEMS: MeterItem[] = [
  { label: 'Apps', value: 16, color: 'red' },
  { label: 'Messages', value: 8, color: 'blue' },
];

@Component({
  imports: [BapsMeterGroup],
  template: `<baps-meter-group ariaLabel="Storage" [value]="items" />`,
})
class Plain {
  items = ITEMS;
}

@Component({
  imports: [BapsMeterGroup, SharedModule],
  template: `
    <baps-meter-group [value]="items" labelPosition="start">
      <ng-template pTemplate="label" let-value let-total="totalPercent">
        <span class="custom-label">{{ value.length }} items, {{ total }}%</span>
      </ng-template>
      <ng-template pTemplate="end"
        ><span class="custom-end">end</span></ng-template
      >
    </baps-meter-group>
  `,
})
class Templated {
  items = ITEMS;
}

@Component({
  imports: [BapsMeterGroup],
  template: `<baps-meter-group brand="sampark" orientation="vertical" [value]="items" />`,
})
class Vertical {
  items = ITEMS;
}

async function render<T>(type: new () => T) {
  const f = TestBed.createComponent(type);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

describe('BapsMeterGroup', () => {
  it('keeps PrimeNG defaults and draws one segment per item', async () => {
    const f = await render(Plain);
    const p = f.debugElement.query(By.directive(MeterGroup))
      .componentInstance as MeterGroup;
    expect(p.min).toBe(0);
    expect(p.max).toBe(100);
    expect(p.orientation).toBe('horizontal');
    expect(p.labelPosition).toBe('end');
    // PrimeNG offers no name for its role="meter"; the wrapper binds one.
    expect(
      f.nativeElement
        .querySelector('[role="meter"]')
        ?.getAttribute('aria-label'),
    ).toBe('Storage');
    expect(f.nativeElement.querySelectorAll('.p-metergroup-meter').length).toBe(
      2,
    );
    expect(f.nativeElement.querySelectorAll('.p-metergroup-label').length).toBe(
      2,
    );
  });

  it('forwards the label template, which PrimeNG reads only from #label', async () => {
    const f = await render(Templated);
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('.custom-label')?.textContent).toBe('2 items, 24%');
    expect(el.querySelector('.p-metergroup-label-list')).toBeNull();
    expect(el.querySelector('.custom-end')).not.toBeNull();
  });

  it('puts the Sampark class on the host, where meter-group.css reads it', async () => {
    const f = await render(Vertical);
    const host: HTMLElement = f.nativeElement.querySelector('baps-meter-group');
    expect(host.classList.contains('baps-sampark')).toBe(true);
  });

  it('drops the height PrimeNG pins on a vertical root at first render', async () => {
    const f = await render(Vertical);
    const root: HTMLElement = f.nativeElement.querySelector('.p-metergroup');
    expect(root.classList.contains('p-metergroup-vertical')).toBe(true);
    expect(root.style.height).toBe('');
  });
});
