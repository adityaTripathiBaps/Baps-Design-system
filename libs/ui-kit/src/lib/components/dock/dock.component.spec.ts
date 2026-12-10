import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SharedModule } from 'primeng/api';
import { BapsDock } from './dock.component';

@Component({
  imports: [BapsDock, SharedModule],
  template: `<baps-dock [model]="model" ariaLabel="Apps" position="left">
    <ng-template pTemplate="item" let-item
      ><img class="custom" [alt]="item.label"
    /></ng-template>
  </baps-dock>`,
})
class Host {
  model = [{ label: 'Finder' }, { label: 'Photos', routerLink: '/photos' }];
}

describe('BapsDock', () => {
  it('draws every item from the template, routerLink items included', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('[role="menu"]')?.getAttribute('aria-label')).toBe(
      'Apps',
    );
    expect(el.querySelector('.p-dock-left')).not.toBeNull();
    expect(
      Array.from(el.querySelectorAll('img.custom')).map((i) =>
        i.getAttribute('alt'),
      ),
    ).toEqual(['Finder', 'Photos']);
  });
});
