import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsCloseButton } from './close-button.component';
import { BapsUtilityButton } from './utility-button.component';

@Component({
  imports: [BapsUtilityButton, BapsCloseButton],
  template: `
    <baps-utility-button id="u" icon="copy" tooltip="Copy receipt number" (click)="clicks = clicks + 1" />
    <baps-utility-button id="t" icon="edit" tooltip="Edit seva" color="tertiary" size="xs" brand="sampark" />
    <baps-utility-button id="a" icon="download" tooltip="Download sabha notes" href="/notes.pdf" />
    <baps-utility-button id="ad" icon="download" tooltip="Download sabha notes" href="/notes.pdf" [disabled]="true" />
    <baps-close-button id="c" />
    <baps-close-button id="cd" theme="dark" size="lg" label="Close video" />
    <baps-close-button id="cx" size="xs" />
  `,
})
class HostComponent {
  clicks = 0;
}

describe('BapsUtilityButton', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('defaults to a secondary sm native button named by its tooltip, 20px icon', () => {
    expect(el('#u').className.split(' ').sort()).toEqual(['baps-utility-button--secondary', 'baps-utility-button--sm']);
    const button = el('#u button');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Copy receipt number');
    expect(el('#u baps-icon').style.getPropertyValue('--baps-icon-size')).toBe('20px');
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('tertiary xs uses a 16px icon and the brand class', () => {
    expect(el('#t').classList.contains('baps-utility-button--tertiary')).toBe(true);
    expect(el('#t').classList.contains('baps-sampark')).toBe(true);
    expect(el('#t baps-icon').style.getPropertyValue('--baps-icon-size')).toBe('16px');
  });

  it('href renders a named link; a disabled link renders a disabled button', () => {
    const link = el('#a a');
    expect(link.getAttribute('href')).toBe('/notes.pdf');
    expect(link.getAttribute('aria-label')).toBe('Download sabha notes');
    expect(el('#a button')).toBeNull();
    expect(el('#ad a')).toBeNull();
    expect((el('#ad button') as HTMLButtonElement).disabled).toBe(true);
    expect(el('#ad').classList.contains('baps-utility-button--disabled')).toBe(true);
  });
});

describe('BapsCloseButton', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('defaults to light sm, labelled "Close", 20px X', () => {
    expect(el('#c').className.split(' ').sort()).toEqual(['baps-close-button--light', 'baps-close-button--sm']);
    expect(el('#c button').getAttribute('aria-label')).toBe('Close');
    expect(el('#c baps-icon').style.getPropertyValue('--baps-icon-size')).toBe('20px');
  });

  it('dark lg takes a custom label and a 24px X; xs a 16px X', () => {
    expect(el('#cd').classList.contains('baps-close-button--dark')).toBe(true);
    expect(el('#cd button').getAttribute('aria-label')).toBe('Close video');
    expect(el('#cd baps-icon').style.getPropertyValue('--baps-icon-size')).toBe('24px');
    expect(el('#cx baps-icon').style.getPropertyValue('--baps-icon-size')).toBe('16px');
  });
});
