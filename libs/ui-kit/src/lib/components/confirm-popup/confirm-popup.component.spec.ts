import { Component, ViewChild, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ConfirmationService } from 'primeng/api';
import { BapsConfirmationService } from '../confirm-dialog/confirmation.service';
import { BapsConfirmPopup } from './confirm-popup.component';

@Component({
  standalone: true,
  imports: [BapsConfirmPopup],
  template: `
    <button id="trigger" type="button">Delete</button>
    <baps-confirm-popup
      [key]="key()"
      [brand]="brand()"
      [styleClass]="styleClass()"
    />
  `,
})
class Host {
  @ViewChild(BapsConfirmPopup) readonly popup!: BapsConfirmPopup;
  readonly key = signal<string | undefined>(undefined);
  readonly brand = signal<'mybky' | 'sampark'>('mybky');
  readonly styleClass = signal<string | undefined>(undefined);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.autoDetectChanges();
  await fixture.whenStable();
  // The popup provides its own PrimeNG ConfirmationService; spy on that one.
  const prime = fixture.debugElement
    .query(By.directive(BapsConfirmPopup))
    .injector.get(ConfirmationService);
  const confirm = jest.spyOn(prime, 'confirm');
  const close = jest.spyOn(prime, 'close');
  const target = fixture.nativeElement.querySelector('#trigger') as HTMLElement;
  return { fixture, confirm, close, target, service: TestBed.inject(BapsConfirmationService) };
}

describe('BapsConfirmPopup', () => {
  it('relays a targeted confirmation to its private PrimeNG service', async () => {
    const { confirm, target, service } = await setup();
    const accept = jest.fn();

    service.confirm({
      target,
      message: 'Remove this member?',
      accept,
      acceptSeverity: 'danger',
      rejectLabel: 'Keep',
    });

    expect(confirm).toHaveBeenCalledTimes(1);
    const sent = confirm.mock.calls[0][0];
    expect(sent.target).toBe(target);
    expect(sent.message).toBe('Remove this member?');
    expect(sent.rejectLabel).toBe('Keep');
    expect(sent.acceptButtonProps).toEqual({ severity: 'danger' });
    expect(sent.rejectButtonProps).toBeUndefined();
    sent.accept?.();
    expect(accept).toHaveBeenCalled();
  });

  it('ignores a confirmation without a target (that one is for the dialog)', async () => {
    const { confirm, service } = await setup();
    service.confirm({ message: 'Dialog only' });
    expect(confirm).not.toHaveBeenCalled();
  });

  it('only takes confirmations whose key matches its own', async () => {
    const { fixture, confirm, target, service } = await setup();
    fixture.componentInstance.key.set('row-actions');
    await fixture.whenStable();

    service.confirm({ target, message: 'No key' });
    service.confirm({ target, key: 'other', message: 'Wrong key' });
    expect(confirm).not.toHaveBeenCalled();

    service.confirm({ target, key: 'row-actions', message: 'Mine' });
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(confirm.mock.calls[0][0].message).toBe('Mine');
  });

  it('closes when the service closes', async () => {
    const { close, service } = await setup();
    service.close();
    expect(close).toHaveBeenCalled();
  });

  it('stops listening once destroyed', async () => {
    const { fixture, confirm, target, service } = await setup();
    fixture.destroy();
    service.confirm({ target, message: 'After destroy' });
    expect(confirm).not.toHaveBeenCalled();
  });

  it('carries the Sampark scope on its styleClass, once, only for Sampark', async () => {
    const { fixture } = await setup();
    const host = fixture.componentInstance;

    host.styleClass.set('my-popup');
    await fixture.whenStable();
    expect(host.popup.resolvedStyleClass).toBe('my-popup');

    host.brand.set('sampark');
    await fixture.whenStable();
    expect(host.popup.resolvedStyleClass).toBe('my-popup baps-ds-sampark');

    host.styleClass.set('baps-ds-sampark my-popup');
    await fixture.whenStable();
    expect(host.popup.resolvedStyleClass).toBe('baps-ds-sampark my-popup');
  });
});
