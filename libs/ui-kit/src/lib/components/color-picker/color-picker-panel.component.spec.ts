import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { formatColor, hslToRgb, parseColor, rgbToHsl } from './color-math';
import { BapsColorPickerPanel } from './color-picker-panel.component';
import { BapsColorSlider } from './color-slider.component';
import { BapsColorSwatches, swatchName } from './color-swatches.component';

const SWATCHES = ['#5f78b8', '#873030', '#2f855a'];

@Component({
  imports: [BapsColorSwatches, BapsColorSlider, BapsColorPickerPanel, FormsModule],
  template: `
    <baps-color-swatches [colors]="swatches" [addable]="true" ariaLabel="Saved colours" [(ngModel)]="saved" (add)="added = added + 1" />
    <baps-color-slider channel="alpha" [(ngModel)]="alphaValue" />
    <baps-color-picker-panel mode="minimal" [(ngModel)]="color" [(alpha)]="alpha" />
  `,
})
class Host {
  swatches = SWATCHES;
  saved: string | null = SWATCHES[0];
  alphaValue = 40;
  color: string | null = '#5f78b8';
  alpha = 100;
  added = 0;
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  return { fixture, el, host: fixture.componentInstance, settle };
}

describe('color maths', () => {
  it('round-trips HSL and reads the format fields', () => {
    const hsl = rgbToHsl({ r: 95, g: 120, b: 184 });
    expect(hslToRgb(hsl.h, hsl.s, hsl.l)).toEqual({ r: 95, g: 120, b: 184 });
    expect(formatColor('#5f78b8', 'hsl')).toBe('223, 39%, 55%');
    expect(formatColor('#5f78b8', 'rgb')).toBe('95, 120, 184');
    expect(formatColor('#5f78b8', 'hex')).toBe('5F78B8');
    expect(parseColor('0, 100%, 50%', 'hsl')).toBe('#ff0000');
    expect(parseColor('fff', 'hex')).toBe('#ffffff');
    expect(parseColor('300, 0, 0', 'rgb')).toBeNull();
  });

  it('names a token swatch after the token', () => {
    expect(swatchName('var(--color-mybky-blue-600)')).toBe('mybky blue 600');
  });
});

describe('BapsColorSwatches', () => {
  it('is a radio group with a roving tab stop on the selected swatch', async () => {
    const { el } = await render();
    const radios = [...el.querySelectorAll<HTMLButtonElement>('baps-color-swatches [role="radio"]')];
    expect(el.querySelector('baps-color-swatches [role="radiogroup"]')?.getAttribute('aria-label')).toBe('Saved colours');
    expect(radios.map((r) => r.getAttribute('aria-checked'))).toEqual(['true', 'false', 'false']);
    expect(radios.map((r) => r.tabIndex)).toEqual([0, -1, -1]);
  });

  it('moves and selects with arrows, Home and End, wrapping', async () => {
    const { el, host, settle } = await render();
    const first = el.querySelector<HTMLButtonElement>('baps-color-swatches [role="radio"]');
    first?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await settle();
    expect(host.saved).toBe(SWATCHES[2]);
    first?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await settle();
    expect(host.saved).toBe(SWATCHES[2]);
    first?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await settle();
    expect(host.saved).toBe(SWATCHES[1]);
  });

  it('emits add from the Add button', async () => {
    const { el, host } = await render();
    el.querySelector<HTMLButtonElement>('.baps-color-swatches__add')?.click();
    expect(host.added).toBe(1);
  });
});

describe('BapsColorSlider', () => {
  it('is a native range slider with a spoken value', async () => {
    const { el, host, settle } = await render();
    const input = el.querySelector<HTMLInputElement>('baps-color-slider input');
    expect(input?.type).toBe('range');
    expect(input?.max).toBe('100');
    expect(input?.getAttribute('aria-label')).toBe('Transparency');
    expect(input?.getAttribute('aria-valuetext')).toBe('40% opacity');
    if (!input) throw new Error('no slider');
    input.value = '75';
    input.dispatchEvent(new Event('input'));
    await settle();
    expect(host.alphaValue).toBe(75);
  });
});

describe('BapsColorPickerPanel', () => {
  it('draws the minimal picker: hue and transparency sliders, format, value and opacity', async () => {
    const { el } = await render();
    const panel = el.querySelector('baps-color-picker-panel');
    const names = [...(panel?.querySelectorAll('[aria-label]') ?? [])].map((n) => n.getAttribute('aria-label'));
    expect(names).toEqual(['Colour picker', 'Hue', 'Transparency', 'Colour format', 'Hex colour', 'Opacity, percent']);
    expect(panel?.querySelector<HTMLInputElement>('input[aria-label="Hex colour"]')?.value).toBe('5F78B8');
  });

  it('switches the value field to HSL and parses typed HSL back to hex', async () => {
    const { el, host, settle } = await render();
    const format = el.querySelector<HTMLSelectElement>('select[aria-label="Colour format"]');
    if (!format) throw new Error('no format select');
    format.value = 'hsl';
    format.dispatchEvent(new Event('change'));
    await settle();
    const field = el.querySelector<HTMLInputElement>('input[aria-label="HSL colour"]');
    expect(field?.value).toBe('223, 39%, 55%');
    if (!field) throw new Error('no field');
    field.value = '120, 100%, 25%';
    field.dispatchEvent(new Event('change'));
    await settle();
    expect(host.color).toBe('#008000');
  });

  it('marks an unparsable value invalid and keeps the colour', async () => {
    const { el, host, settle } = await render();
    const field = el.querySelector<HTMLInputElement>('input[aria-label="Hex colour"]');
    if (!field) throw new Error('no field');
    field.value = 'seva';
    field.dispatchEvent(new Event('change'));
    await settle();
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(host.color).toBe('#5f78b8');
  });

  it('moves the hue and clamps typed opacity', async () => {
    const { el, host, settle } = await render();
    const hue = el.querySelector<HTMLInputElement>('baps-color-picker-panel input[aria-label="Hue"]');
    const opacity = el.querySelector<HTMLInputElement>('input[aria-label="Opacity, percent"]');
    if (!hue || !opacity) throw new Error('missing field');
    hue.value = '0';
    hue.dispatchEvent(new Event('input'));
    opacity.value = '140';
    opacity.dispatchEvent(new Event('change'));
    await settle();
    expect(host.color).toBe('#b85f5f');
    expect(host.alpha).toBe(100);
  });

  it('shows the eye dropper only where the browser has EyeDropper', async () => {
    const { el } = await render();
    expect(el.querySelector('.baps-color-picker-panel__dropper')).toBeNull();
  });
});
