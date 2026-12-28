import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsNavbar } from './navbar.component';

/**
 * Two things about this bar are load-bearing and neither is visible from the
 * markup at a glance.
 *
 * **1. `menuToggle` emits the NEXT requested state, not the current one.**
 * `patterns/app-shell.mdx` flags this as the easy-to-miss binding: the handler
 * is meant to assign `$event` directly, not invert it. `baps-navbar` is a
 * controlled component — it never mutates its own `menuOpen` — so if someone
 * "fixes" the template to emit `menuOpen` instead of `!menuOpen`, every
 * consumer's sidebar quietly stops toggling while the chevron still animates.
 * Both outputs are pinned here, including the fact that repeated clicks with
 * an unchanged `[menuOpen]` keep emitting the same value.
 *
 * **2. `menuButton` gates whether the chevron exists at all.** It is an
 * `@if`, not a CSS `display`, and it defaults to `false`. A consumer wiring
 * `(menuToggle)` without `[menuButton]="true"` gets a handler that can never
 * fire — no error, no warning, just a sidebar that will not open.
 *
 * The host classes are the third piece: they are the only hooks the
 * stylesheet has for the Sampark skin, the light topbar theme, the chevron
 * rotation and the mobile actions row. All four are plain string comparisons
 * that typecheck fine when wrong.
 */
@Component({
  imports: [BapsNavbar],
  template: `
    <baps-navbar
      [brand]="brand()"
      [topbarTheme]="topbarTheme()"
      [menuButton]="menuButton()"
      [menuOpen]="menuOpen()"
      [mobileMenuOpen]="mobileMenuOpen()"
      (menuToggle)="menuEvents.push($event)"
      (mobileMenuToggle)="mobileEvents.push($event)"
    />
  `,
})
class Host {
  // Signals so runtime input changes work under the zoneless test env.
  readonly brand = signal<'mybky' | 'sampark'>('sampark');
  readonly topbarTheme = signal<'indigo' | 'light'>('indigo');
  readonly menuButton = signal(true);
  readonly menuOpen = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly menuEvents: boolean[] = [];
  readonly mobileEvents: boolean[] = [];
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

const chevron = (el: HTMLElement) =>
  el.querySelector<HTMLButtonElement>('.baps-navbar__menu-button');
const mobileButton = (el: HTMLElement) =>
  el.querySelector<HTMLButtonElement>('.baps-navbar__mobile-button')!;
const hostEl = (el: HTMLElement) => el.querySelector('baps-navbar')!;

describe('BapsNavbar', () => {
  describe('menuToggle emits the requested NEXT state', () => {
    it('emits true while closed', async () => {
      const fixture = await setup();
      chevron(fixture.nativeElement)!.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.menuEvents).toEqual([true]);
    });

    it('emits false while open', async () => {
      const fixture = await setup();
      fixture.componentInstance.menuOpen.set(true);
      await fixture.whenStable();
      chevron(fixture.nativeElement)!.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.menuEvents).toEqual([false]);
    });

    it('keeps emitting the same value while [menuOpen] does not change', async () => {
      // The component is controlled — it holds no internal open state, so two
      // clicks without the consumer writing back both request `true`.
      const fixture = await setup();
      chevron(fixture.nativeElement)!.click();
      chevron(fixture.nativeElement)!.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.menuEvents).toEqual([true, true]);
    });

    it('follows the consumer round-trip when the value is written back', async () => {
      const fixture = await setup();
      const host = fixture.componentInstance;
      chevron(fixture.nativeElement)!.click();
      await fixture.whenStable();
      host.menuOpen.set(host.menuEvents[0]); // assign directly, never invert
      await fixture.whenStable();
      chevron(fixture.nativeElement)!.click();
      await fixture.whenStable();
      expect(host.menuEvents).toEqual([true, false]);
    });

    it('mirrors menuOpen into the chevron aria state', async () => {
      const fixture = await setup();
      expect(chevron(fixture.nativeElement)!.getAttribute('aria-expanded')).toBe('false');
      expect(chevron(fixture.nativeElement)!.getAttribute('aria-label')).toBe('Expand menu');
      fixture.componentInstance.menuOpen.set(true);
      await fixture.whenStable();
      expect(chevron(fixture.nativeElement)!.getAttribute('aria-expanded')).toBe('true');
      expect(chevron(fixture.nativeElement)!.getAttribute('aria-label')).toBe('Collapse menu');
    });
  });

  describe('menuButton gating', () => {
    it('does not render the chevron at all by default', async () => {
      @Component({
        imports: [BapsNavbar],
        template: `<baps-navbar brand="sampark" (menuToggle)="fired = true" />`,
      })
      class DefaultHost {
        fired = false;
      }
      const fixture = TestBed.createComponent(DefaultHost);
      await fixture.whenStable();
      fixture.detectChanges();
      await fixture.whenStable();
      expect(chevron(fixture.nativeElement)).toBeNull();
      expect(fixture.componentInstance.fired).toBe(false);
    });

    it('adds and removes the chevron as menuButton flips at runtime', async () => {
      const fixture = await setup();
      expect(chevron(fixture.nativeElement)).not.toBeNull();
      fixture.componentInstance.menuButton.set(false);
      await fixture.whenStable();
      expect(chevron(fixture.nativeElement)).toBeNull();
    });
  });

  describe('mobileMenuToggle', () => {
    it('also emits the requested next state and is always rendered', async () => {
      const fixture = await setup();
      mobileButton(fixture.nativeElement).click();
      await fixture.whenStable();
      fixture.componentInstance.mobileMenuOpen.set(true);
      await fixture.whenStable();
      mobileButton(fixture.nativeElement).click();
      await fixture.whenStable();
      expect(fixture.componentInstance.mobileEvents).toEqual([true, false]);
    });
  });

  describe('host classes (§40 — both brands)', () => {
    it('applies baps-sampark only for brand="sampark"', async () => {
      const fixture = await setup();
      const el = hostEl(fixture.nativeElement);
      expect(el.classList.contains('baps-sampark')).toBe(true);
      fixture.componentInstance.brand.set('mybky');
      await fixture.whenStable();
      expect(el.classList.contains('baps-sampark')).toBe(false);
    });

    it('applies baps-navbar-topbar-light only for topbarTheme="light"', async () => {
      const fixture = await setup();
      const el = hostEl(fixture.nativeElement);
      expect(el.classList.contains('baps-navbar-topbar-light')).toBe(false);
      fixture.componentInstance.topbarTheme.set('light');
      await fixture.whenStable();
      expect(el.classList.contains('baps-navbar-topbar-light')).toBe(true);
    });

    it('tracks menuOpen with baps-navbar-menu-open (the chevron rotation hook)', async () => {
      const fixture = await setup();
      const el = hostEl(fixture.nativeElement);
      expect(el.classList.contains('baps-navbar-menu-open')).toBe(false);
      fixture.componentInstance.menuOpen.set(true);
      await fixture.whenStable();
      expect(el.classList.contains('baps-navbar-menu-open')).toBe(true);
    });

    it('tracks mobileMenuOpen with baps-navbar-mobile-open', async () => {
      const fixture = await setup();
      const el = hostEl(fixture.nativeElement);
      expect(el.classList.contains('baps-navbar-mobile-open')).toBe(false);
      fixture.componentInstance.mobileMenuOpen.set(true);
      await fixture.whenStable();
      expect(el.classList.contains('baps-navbar-mobile-open')).toBe(true);
    });
  });
});

describe('BapsNavbar fixed and mobile-only menu button (spm-ui shell)', () => {
  it('stamps the opt-in host classes', async () => {
    const fixture = TestBed.createComponent(BapsNavbar);
    fixture.componentRef.setInput('fixed', true);
    fixture.componentRef.setInput('menuButton', 'mobile');
    fixture.detectChanges();
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('baps-navbar-fixed')).toBe(true);
    expect(host.classList.contains('baps-navbar-menu-mobile-only')).toBe(true);
    expect(host.querySelector('.baps-navbar__menu-button')).not.toBeNull();
  });

  it('adds neither class by default', async () => {
    const fixture = TestBed.createComponent(BapsNavbar);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('baps-navbar-fixed')).toBe(false);
    expect(host.classList.contains('baps-navbar-menu-mobile-only')).toBe(false);
  });
});

describe('BapsNavbar — header links and second tier (Untitled dual-tier header)', () => {
  @Component({
    imports: [BapsNavbar],
    template: `<baps-navbar
      title="Mandir"
      [links]="links"
      [activeLink]="active()"
      [subLinks]="sub()"
      activeSubLink="Attendance"
      subnavLabel="Sabha pages"
      (linkClick)="clicked.push($event.label)"
    />`,
  })
  class LinksHost {
    links = [{ label: 'Home', href: '#home' }, { label: 'Sabha' }, { label: 'Seva' }];
    active = signal('Sabha');
    sub = signal([{ label: 'This week' }, { label: 'Attendance' }]);
    clicked: string[] = [];
  }

  const setup = () => {
    const fixture = TestBed.createComponent(LinksHost);
    fixture.detectChanges();
    return fixture;
  };

  it('renders links in the bar, an <a> with href and a <button> without, one current', () => {
    const fixture = setup();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('baps-navbar')?.classList.contains('baps-navbar-has-links')).toBe(true);
    const links = Array.from(el.querySelectorAll('nav.baps-navbar .baps-navbar__link')) as HTMLElement[];
    expect(links.map((l) => l.tagName)).toEqual(['A', 'BUTTON', 'BUTTON']);
    expect(links[0].getAttribute('href')).toBe('#home');
    expect(links.filter((l) => l.getAttribute('aria-current') === 'page').map((l) => l.textContent?.trim())).toEqual(['Sabha']);
    links[2].click();
    expect(fixture.componentInstance.clicked).toEqual(['Seva']);
  });

  it('draws the second tier as its own named nav, and nothing when empty', () => {
    const fixture = setup();
    const el = fixture.nativeElement as HTMLElement;
    const subnav = el.querySelector('nav.baps-navbar__subnav') as HTMLElement;
    expect(subnav.getAttribute('aria-label')).toBe('Sabha pages');
    expect(subnav.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Attendance');
    fixture.componentInstance.sub.set([]);
    fixture.detectChanges();
    expect(el.querySelector('.baps-navbar__subnav')).toBeNull();
  });

  it('a bar without links renders no list and no has-links class', () => {
    const fixture = TestBed.createComponent(BapsNavbar);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.baps-navbar__links')).toBeNull();
    expect(el.classList.contains('baps-navbar-has-links')).toBe(false);
  });
});
