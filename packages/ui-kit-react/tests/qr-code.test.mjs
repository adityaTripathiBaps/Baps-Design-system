import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { BapsQrCode, getQrCodePath } from '../dist/index.js';

test('the React encoder is a byte copy of the Angular one', () => {
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.equal(
    read('../src/lib/qr-code/qr-encoder.ts'),
    read('../../../libs/ui-kit/src/lib/components/qr-code/qr-encoder.ts'),
  );
});

test('BapsQrCode renders md default: a 21-unit path, decorative, four handles, no scan', () => {
  const element = BapsQrCode({ value: 'HELLO' });
  assert.equal(element.type, 'baps-qr-code');
  assert.equal(element.props.className, 'baps-qr-code--md baps-qr-code--default');
  const [svg, logo, scan, ...handles] = element.props.children;
  assert.equal(svg.props.viewBox, '0 0 21 21');
  assert.equal(svg.props['aria-hidden'], 'true');
  assert.equal(svg.props.children.props.d, getQrCodePath('HELLO').d);
  assert.equal(logo.props.className, 'baps-qr-code__logo');
  assert.equal(scan, null);
  assert.equal(handles.length, 4);
});

test('BapsQrCode lg + primary + scan + label + brand', () => {
  const element = BapsQrCode({
    value: 'https://www.baps.org',
    size: 'lg',
    color: 'primary',
    scan: true,
    brand: 'sampark',
    'aria-label': 'QR code for baps.org',
  });
  assert.equal(element.props.className, 'baps-qr-code--lg baps-qr-code--primary baps-sampark');
  const [svg, , scan] = element.props.children;
  assert.equal(svg.props.role, 'img');
  assert.equal(svg.props['aria-label'], 'QR code for baps.org');
  assert.equal(scan.props.className, 'baps-qr-code__scan');
});
