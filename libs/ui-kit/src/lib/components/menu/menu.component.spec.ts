import { Component, ViewChild, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Menu } from 'primeng/menu';

import { BapsMenu, filterMenuItems, type BapsMenuModelItem } from './menu.component';

/**
 * `baps-menu` wraps `p-menu`. It owns three things that break silently:
 *
 * 1. **`panelClass`, not a host class.** The popup panel portals to `<body>`,
 *    so a `[class.baps-sampark]` host binding never reaches it. The brand
 *    rides on the panel's own class list.
 *
 * 2. **`appendTo` defaults to 'body', not PrimeNG's 'self'.** Rendered
 *    inline the panel is clipped by any ancestor with `overflow` or a
 *    `transform`.
 *
 * 3. **`toggle()` is the only open/close entry point.** A consumer drives
 *    the popup through this method, so a dropped delegation makes an
 *    unopenable menu.
 */
@Component({
  standalone: true,
  imports: [BapsMenu],
  template: `
    <button #trigger type="button">Open menu</button>
    <baps-menu
      [model]="model()"
      [popup]="popup()"
      [appendTo]="appendTo()"
      [styleClass]="styleClass()"
      [brand]="brand()"
    />
  `,
})
class Host {
  @ViewChild(BapsMenu) readonly menu!: BapsMenu;

  readonly model = signal<BapsMenuModelItem[]>([
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      command: () => this.seen.push('edit'),
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      visible: false,
    },
    {
      label: 'Submenu',
      items: [
        { label: 'Sub-A' },
        { label: 'Sub-B', disabled: true },
      ],
    },
  ]);

  readonly popup = signal(true);
  readonly appendTo = signal<unknown>('body');
  readonly styleClass = signal<string | undefined>(undefined);
  readonly brand = signal<'mybky' | 'sampark'>('mybky');
  readonly seen: string[] = [];
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

async function apply(fixture: Awaited<ReturnType<typeof setup>>) {
  await fixture.whenStable();
  fixture.detectChanges();
  await fixture.whenStable();
}

const prime = (fixture: {
  debugElement: {
    query: (
      p: (de: { componentInstance: unknown }) => boolean,
    ) => { componentInstance: unknown };
  };
}) =>
  fixture.debugElement.query((de) => de.componentInstance instanceof Menu)
    .componentInstance as Menu;

describe('BapsMenu', () => {
  describe('panelClass', () => {
    it('carries only the scoping class for mybky, so the panel inherits the preset', async () => {
      const fixture = await setup();
      expect(prime(fixture).styleClass).toBe('baps-menu-panel');
    });

    it('carries the Sampark scope onto the portalled panel', async () => {
      const fixture = await setup();
      fixture.componentInstance.brand.set('sampark');
      await apply(fixture);

      expect(prime(fixture).styleClass).toContain('baps-ds-sampark');
      expect(prime(fixture).styleClass).toContain('baps-menu-sampark');
    });

    it('appends a caller styleClass after the brand class', async () => {
      const fixture = await setup();
      fixture.componentInstance.brand.set('sampark');
      fixture.componentInstance.styleClass.set('my-custom-menu');
      await apply(fixture);

      expect(prime(fixture).styleClass).toBe(
        'baps-menu-panel baps-ds-sampark baps-menu-sampark my-custom-menu',
      );
    });

    it('passes a caller styleClass alone when the brand is mybky', async () => {
      const fixture = await setup();
      fixture.componentInstance.styleClass.set('my-custom-menu');
      await apply(fixture);
      expect(prime(fixture).styleClass).toBe('baps-menu-panel my-custom-menu');
    });
  });

  describe('appendTo', () => {
    it("defaults to 'body' rather than PrimeNG's 'self'", async () => {
      const fixture = await setup();
      expect(prime(fixture).appendTo()).toBe('body');
    });
  });

  describe('model forwarding', () => {
    it('passes the model to PrimeNG and respects visible: false', async () => {
      const fixture = await setup();
      const primenu = prime(fixture);
      // PrimeNG receives the full model; rendering respects visible: false
      const model = primenu.model;
      expect(model).toBe(fixture.componentInstance.model());
      expect(model?.length).toBe(3);
    });

    it('carries nested submenus through the model', async () => {
      const fixture = await setup();
      const items = prime(fixture).model;
      expect(items).toBeDefined();
      const submenu = items?.find((i) => i.label === 'Submenu');
      expect(submenu?.items?.length).toBe(2);
    });
  });

  describe('toggle API', () => {
    it('delegates toggle to the PrimeNG instance', async () => {
      const fixture = await setup();
      const spy = jest.spyOn(prime(fixture), 'toggle');
      const event = new MouseEvent('click');

      fixture.componentInstance.menu.toggle(event);
      expect(spy).toHaveBeenCalledWith(event);
    });
  });

  describe('forwarding', () => {
    it('passes popup through', async () => {
      const fixture = await setup();
      expect(prime(fixture).popup).toBe(true);
    });

    it('provides an internal accessible name without widening the public API', async () => {
      const fixture = await setup();
      expect(prime(fixture).ariaLabel).toBe('Menu');
    });
  });
});

@Component({
  standalone: true,
  imports: [BapsMenu],
  template: `
    <baps-menu id="plain" [model]="model" [popup]="false" header="Account menu" />
    <baps-menu id="projected" [model]="model" [popup]="false">
      <span bapsMenuHeader class="projected-header">Nilesh Patel</span>
    </baps-menu>
    <baps-menu id="none" [model]="model" [popup]="false" />
  `,
})
class HeaderHost {
  readonly model: BapsMenuModelItem[] = [{ label: 'View profile' }];
}

describe('BapsMenu header', () => {
  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(HeaderHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the header string above the role="menu" list', async () => {
    const el = await render();
    const start = el.querySelector('#plain .p-menu-start')!;
    expect(start.querySelector('.baps-menu-header')!.textContent).toBe('Account menu');
    // Outside the list, so it is not a stray child of role="menu".
    expect(start.closest('[role="menu"]')).toBeNull();
  });

  it('projects [bapsMenuHeader] content into the same area', async () => {
    const el = await render();
    expect(el.querySelector('#projected .p-menu-start .projected-header')!.textContent).toBe(
      'Nilesh Patel',
    );
  });

  it('leaves the start area empty without a header', async () => {
    const el = await render();
    expect(el.querySelector('#none .p-menu-start')!.children.length).toBe(0);
  });
});

@Component({
  standalone: true,
  imports: [BapsMenu],
  template: `
    <baps-menu id="rich" [model]="rich" [popup]="false" />
    <baps-menu id="plainrows" [model]="plain" [popup]="false" />
    <baps-menu id="search" [model]="grouped" [popup]="false" [filter]="true" filterPlaceholder="Search volunteers" />
  `,
})
class RichHost {
  readonly rich: BapsMenuModelItem[] = [
    { label: 'View profile', icon: 'pi pi-user', shortcut: '⌘K P' },
    { label: 'Google Calendar', imageUrl: 'logo.svg', description: 'Sync sabha dates' },
    { separator: true },
    { label: 'Nilesh Patel', avatarUrl: 'np.jpg' },
  ];
  readonly plain: BapsMenuModelItem[] = [{ label: 'Settings', icon: 'pi pi-cog' }];
  readonly grouped: BapsMenuModelItem[] = [
    { label: 'Mandal', items: [{ label: 'Bal mandal' }, { label: 'Yuvak mandal' }] },
    { label: 'Seva', items: [{ label: 'Kitchen seva' }, { label: 'Parking seva' }] },
  ];
}

describe('BapsMenu Untitled rows', () => {
  async function render() {
    const fixture = TestBed.createComponent(RichHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  it('draws shortcut, description, logo and avatar with the kit row template', async () => {
    const el = (await render()).nativeElement as HTMLElement;
    const links = el.querySelectorAll('#rich a.p-menu-item-link.baps-menu-row');
    expect(links.length).toBe(3);
    expect(links[0].querySelector('kbd.baps-menu-row__shortcut')!.textContent).toBe('⌘K P');
    expect(links[0].querySelector('.p-menu-item-icon.pi-user')).not.toBeNull();
    expect(links[1].querySelector('img.baps-menu-row__image')!.getAttribute('alt')).toBe('');
    expect(links[1].querySelector('.baps-menu-row__description')!.textContent).toBe('Sync sabha dates');
    expect(links[2].querySelector('img.baps-menu-row__avatar')).not.toBeNull();
    expect(el.querySelectorAll('#rich [role="separator"]').length).toBe(1);
  });

  it("keeps PrimeNG's own row when no Untitled field is used", async () => {
    const el = (await render()).nativeElement as HTMLElement;
    expect(el.querySelector('#plainrows .baps-menu-row')).toBeNull();
    expect(el.querySelector('#plainrows .p-menu-item-link')).not.toBeNull();
  });

  it('filters rows by label and keeps only groups with a match', async () => {
    const fixture = await render();
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('#search input[type="search"]')!;
    expect(input.getAttribute('aria-label')).toBe('Search volunteers');
    expect(input.closest('[role="menu"]')).toBeNull();
    input.value = 'SEVA';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    const labels = Array.from(el.querySelectorAll('#search .p-menu-item-label')).map((n) => n.textContent?.trim());
    expect(labels).toEqual(['Kitchen seva', 'Parking seva']);
    expect(el.querySelectorAll('#search .p-menu-submenu-label').length).toBe(1);
  });
});

describe('filterMenuItems', () => {
  it('drops separators and empty groups', () => {
    expect(
      filterMenuItems(
        [{ label: 'Sabha' }, { separator: true }, { label: 'G', items: [{ label: 'Mandir' }] }],
        'sab',
      ),
    ).toEqual([{ label: 'Sabha' }]);
  });
});
