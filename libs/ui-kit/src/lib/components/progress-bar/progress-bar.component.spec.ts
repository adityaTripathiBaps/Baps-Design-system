import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsProgressBar, type BapsProgressBarLabelLayout } from './progress-bar.component';

/**
 * There is almost no TypeScript in this component — the entire brand and
 * severity mechanism *is* the host class map, and every one of those classes
 * is the left-hand side of a CSS rule that exists only in this file's
 * `styles`. That makes the failure mode uniquely quiet: drop or rename a
 * binding and the bar still renders, still animates, still reports the right
 * value — it just silently reverts to the default blue MyBKY fill. No error,
 * no missing element, nothing a smoke test would notice.
 *
 * `baps-progressbar-has-value` is the one with teeth beyond colour: its rule
 * is what grows the 8px track to 20px so the label fits. Lose the class and
 * the percentage is clipped by PrimeNG's `overflow: hidden` at every width
 * under both brands — the exact bug the component's own comment records.
 *
 * §40: both brands asserted.
 */
@Component({
  imports: [BapsProgressBar],
  template: `
    <baps-progressbar
      [value]="value"
      [showValue]="showValue"
      [severity]="severity"
      [brand]="brand"
      [styleClass]="styleClass"
      [mode]="mode"
      [ariaLabel]="ariaLabel"
    />
  `,
})
class Host {
  mode: 'determinate' | 'indeterminate' = 'determinate';
  ariaLabel?: string;
  value = 40;
  showValue = false;
  severity?: 'success' | 'info' | 'warning' | 'error';
  brand: 'mybky' | 'sampark' = 'mybky';
  styleClass?: string;
}

async function hostClasses(overrides: Partial<Host> = {}): Promise<DOMTokenList> {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  await fixture.whenStable();
  fixture.detectChanges();
  await fixture.whenStable();
  return (fixture.nativeElement as HTMLElement).querySelector('baps-progressbar')!.classList;
}

const SEVERITY_CLASSES = [
  'baps-progressbar-success',
  'baps-progressbar-info',
  'baps-progressbar-warning',
  'baps-progressbar-error',
];

describe('BapsProgressBar label sizing class', () => {
  it('adds baps-progressbar-has-value when showValue is on', async () => {
    // Without this the 10px label is clipped by the 8px track.
    expect((await hostClasses({ showValue: true })).contains('baps-progressbar-has-value')).toBe(
      true,
    );
  });

  it('leaves the thin bar untouched when showValue is off', async () => {
    expect((await hostClasses({ showValue: false })).contains('baps-progressbar-has-value')).toBe(
      false,
    );
  });

  it('toggles the class when showValue flips at runtime', async () => {
    @Component({
      imports: [BapsProgressBar],
      template: `<baps-progressbar [value]="50" [showValue]="showValue()" />`,
    })
    class SignalHost {
      readonly showValue = signal(false);
    }

    const fixture = TestBed.createComponent(SignalHost);
    await fixture.whenStable();
    const host = (fixture.nativeElement as HTMLElement).querySelector('baps-progressbar')!;
    expect(host.classList.contains('baps-progressbar-has-value')).toBe(false);

    fixture.componentInstance.showValue.set(true);
    await fixture.whenStable();
    expect(host.classList.contains('baps-progressbar-has-value')).toBe(true);
  });
});

describe('BapsProgressBar severity classes', () => {
  it.each([
    ['success', 'baps-progressbar-success'],
    ['info', 'baps-progressbar-info'],
    ['warning', 'baps-progressbar-warning'],
    ['error', 'baps-progressbar-error'],
  ] as const)('emits severity %s -> .%s', async (severity, expected) => {
    const classes = await hostClasses({ severity });
    expect(classes.contains(expected)).toBe(true);
    // Exactly one severity class — overlapping fills would be a coin toss
    // decided by source order in the stylesheet.
    expect(SEVERITY_CLASSES.filter((c) => classes.contains(c))).toEqual([expected]);
  });

  it('emits no severity class when severity is unset (default blue/maroon fill)', async () => {
    const classes = await hostClasses({ severity: undefined });
    expect(SEVERITY_CLASSES.some((c) => classes.contains(c))).toBe(false);
  });
});

describe('BapsProgressBar brand scoping', () => {
  it('emits no host class for the default mybky brand', async () => {
    expect((await hostClasses({ brand: 'mybky' })).contains('baps-sampark')).toBe(false);
  });

  it('emits .baps-sampark for brand="sampark"', async () => {
    expect((await hostClasses({ brand: 'sampark' })).contains('baps-sampark')).toBe(true);
  });

  it('keeps the severity class alongside the brand class (the rules compose)', async () => {
    // Every Sampark severity rule is
    // `:is(.baps-sampark, …) .baps-progressbar-<sev>` — both classes have to
    // be on the same host or the Sampark severity fill never applies.
    const classes = await hostClasses({ brand: 'sampark', severity: 'error' });
    expect(classes.contains('baps-sampark')).toBe(true);
    expect(classes.contains('baps-progressbar-error')).toBe(true);
  });

  it('toggles the host class when brand changes at runtime', async () => {
    @Component({
      imports: [BapsProgressBar],
      template: `<baps-progressbar [value]="50" [brand]="brand()" />`,
    })
    class SignalHost {
      readonly brand = signal<'mybky' | 'sampark'>('sampark');
    }

    const fixture = TestBed.createComponent(SignalHost);
    await fixture.whenStable();
    const host = (fixture.nativeElement as HTMLElement).querySelector('baps-progressbar')!;
    expect(host.classList.contains('baps-sampark')).toBe(true);

    fixture.componentInstance.brand.set('mybky');
    await fixture.whenStable();
    expect(host.classList.contains('baps-sampark')).toBe(false);
  });
});

describe('BapsProgressBar styleClass passthrough', () => {
  it('normalises an unset styleClass to an empty string', () => {
    // PrimeNG's styleClass is typed string | undefined but the wrapper
    // guarantees a string so the binding never renders "undefined".
    const component = TestBed.createComponent(BapsProgressBar).componentInstance;
    expect(component.computedStyleClass).toBe('');
  });

  it('passes a consumer styleClass through untouched', () => {
    const component = TestBed.createComponent(BapsProgressBar).componentInstance;
    component.styleClass = 'my-bar';
    expect(component.computedStyleClass).toBe('my-bar');
  });
});

/**
 * PrimeNG puts `role="progressbar"` on the `<p-progressbar>` host itself and
 * binds `attr.aria-valuenow` unconditionally. Two axe findings follow from
 * that, and both are fixed from this wrapper rather than from PrimeNG:
 *
 * - `aria-progressbar-name` — the role has no accessible name at all.
 * - `aria-valid-attr-value` / `aria-allowed-attr` — an indeterminate bar still
 *   advertises a numeric position it does not have.
 *
 * The wrapper binds the same attributes on the same element, so these tests
 * exist to prove the template binding actually WINS over PrimeNG's host
 * binding. That is not obvious, and if Angular ever resolved it the other way
 * the attributes would silently revert to PrimeNG's.
 */
describe('BapsProgressBar accessibility', () => {
  const bar = async (overrides: Partial<Host> = {}) => {
    const fixture = TestBed.createComponent(Host);
    Object.assign(fixture.componentInstance, overrides);
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector('p-progressbar')!;
  };

  it('names the progressbar role from ariaLabel', async () => {
    const el = await bar({ ariaLabel: 'Upload progress' });
    expect(el.getAttribute('role')).toBe('progressbar');
    expect(el.getAttribute('aria-label')).toBe('Upload progress');
  });

  it('sets no aria-label when none is supplied, rather than an empty one', async () => {
    const el = await bar();
    // An empty string would still read as "no name" to axe while looking set.
    expect(el.getAttribute('aria-label')).toBeNull();
  });

  it('advertises a position in determinate mode', async () => {
    const el = await bar({ value: 40 });
    expect(el.getAttribute('aria-valuenow')).toBe('40');
    expect(el.getAttribute('aria-valuemin')).toBe('0');
    expect(el.getAttribute('aria-valuemax')).toBe('100');
  });

  // Pins a LIMIT, not a feature. An indeterminate bar should advertise no
  // position, and this wrapper cannot make that happen:
  //
  //   [attr.aria-valuenow] on <p-progressbar>  -> PrimeNG's own host binding
  //                                               wins; measured "40"
  //   [value]="undefined" when indeterminate   -> PrimeNG renders "NaN", worse
  //
  // So the attribute stays. The test asserts that rather than the behaviour we
  // want, so the day PrimeNG fixes it this fails and tells us to delete it.
  // PrimeNG 21 binds aria-level="40%" (not allowed on role=progressbar, and
  // not an integer). The wrapper strips it after each check; if this fails,
  // axe reports aria-allowed-attr + aria-valid-attr-value on every bar again.
  it('drops the invalid aria-level PrimeNG writes', async () => {
    const el = await bar({ value: 40 });
    expect(el.hasAttribute('aria-level')).toBe(false);
  });

  it('still advertises a position in indeterminate mode — a PrimeNG limit', async () => {
    const el = await bar({ mode: 'indeterminate', value: 40 });
    expect(el.getAttribute('aria-valuenow')).toBe('40');
  });
});

describe('BapsProgressBar labelLayout', () => {
  @Component({
    imports: [BapsProgressBar],
    template: `<baps-progressbar [value]="value()" [labelLayout]="layout()" [label]="label()" ariaLabel="Upload" />`,
  })
  class LayoutHost {
    readonly value = signal(39.6);
    readonly layout = signal<BapsProgressBarLabelLayout | undefined>(undefined);
    readonly label = signal<string | undefined>(undefined);
  }

  async function render(init: (h: LayoutHost) => void) {
    const fixture = TestBed.createComponent(LayoutHost);
    init(fixture.componentInstance);
    fixture.detectChanges();
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-progressbar');
    return { host, caption: host.querySelector('.baps-progressbar__caption') };
  }

  it('renders no outside label by default', async () => {
    const { host, caption } = await render(() => undefined);
    expect(caption).toBeNull();
    expect(host.className).not.toContain('baps-progressbar--');
  });

  it('compact shows the rounded value and sets the layout class', async () => {
    const { host, caption } = await render((h) => h.layout.set('compact'));
    expect(host.classList).toContain('baps-progressbar--compact');
    expect(caption?.textContent).toBe('40%');
  });

  it('detailed uses the given label text', async () => {
    const { host, caption } = await render((h) => {
      h.layout.set('detailed');
      h.label.set('40% uploaded...');
    });
    expect(host.classList).toContain('baps-progressbar--detailed');
    expect(caption?.textContent).toBe('40% uploaded...');
  });

  it('top-floating draws a bubble at the end of the fill instead of a caption', async () => {
    const { host, caption } = await render((h) => h.layout.set('top-floating'));
    const bubble = host.querySelector('.baps-progressbar__bubble') as HTMLElement;
    expect(host.classList).toContain('baps-progressbar--top-floating');
    expect(caption).toBeNull();
    expect(bubble.textContent).toBe('40%');
    expect(bubble.style.left).toBe('39.6%');
    expect(bubble.getAttribute('aria-hidden')).toBe('true');
  });

  it('bottom-floating keeps the bubble on the track for values past 100', async () => {
    const { host } = await render((h) => {
      h.layout.set('bottom-floating');
      h.value.set(130);
    });
    const bubble = host.querySelector('.baps-progressbar__bubble') as HTMLElement;
    expect(host.classList).toContain('baps-progressbar--bottom-floating');
    expect(bubble.style.left).toBe('100%');
  });
});
