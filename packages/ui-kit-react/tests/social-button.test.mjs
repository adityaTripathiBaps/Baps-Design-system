import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { BapsSocialButton, SOCIAL_LOGOS } from '../dist/index.js';

test('BapsSocialButton maps props to the canonical host contract', () => {
  const ref = { current: null };
  const element = BapsSocialButton({
    social: 'twitter',
    theme: 'color',
    iconOnly: true,
    rootClassName: 'consumer',
    ref,
  });

  assert.equal(element.type, 'baps-social-button');
  assert.equal(
    element.props.className,
    'baps-social-button--twitter baps-social-button--color baps-social-button--icon-only consumer',
  );
  const button = element.props.children;
  assert.equal(button.type, 'button');
  assert.equal(button.props.type, 'button');
  assert.equal(button.props.ref, ref);
  assert.equal(button.props['aria-label'], 'Sign in with Twitter');
  const [logo, label] = button.props.children;
  assert.equal(logo.props['aria-hidden'], 'true');
  assert.equal(logo.props.dangerouslySetInnerHTML.__html, SOCIAL_LOGOS['x-gray']);
  assert.ok(!label);
});

test('BapsSocialButton defaults to brand with the provider label', () => {
  const element = BapsSocialButton({ social: 'facebook' });
  const [logo, label] = element.props.children.props.children;
  assert.equal(element.props.className, 'baps-social-button--facebook baps-social-button--brand');
  assert.equal(logo.props.dangerouslySetInnerHTML.__html, SOCIAL_LOGOS['facebook-white']);
  assert.equal(label.props.children, 'Sign in with Facebook');
  assert.equal(element.props.children.props['aria-label'], undefined);
});

test('the React logo map is a byte copy of the Angular one', () => {
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.equal(
    read('../src/lib/social-button/social-logos.ts'),
    read('../../../libs/ui-kit/src/lib/components/social-button/social-logos.ts'),
  );
});

test('BapsSocialButton gray is Untitled\'s name for color: same grey logo, own class', () => {
  const element = BapsSocialButton({ social: 'google', theme: 'gray' });
  assert.equal(element.props.className, 'baps-social-button--google baps-social-button--gray');
  const [logo] = element.props.children.props.children;
  assert.equal(logo.props.dangerouslySetInnerHTML.__html, SOCIAL_LOGOS['google-gray']);
});

test('BapsSocialButton size md adds its class; lg (default) adds none', () => {
  assert.match(BapsSocialButton({ social: 'apple', size: 'md' }).props.className, /\bbaps-social-button--md\b/);
  assert.doesNotMatch(BapsSocialButton({ social: 'apple' }).props.className, /--md|--lg/);
});

test('BapsSocialButton href renders an anchor; disabled drops the href', () => {
  const link = BapsSocialButton({ social: 'google', href: '/auth/google', iconOnly: true }).props.children;
  assert.equal(link.type, 'a');
  assert.equal(link.props.href, '/auth/google');
  assert.equal(link.props.type, undefined);
  assert.equal(link.props['aria-label'], 'Sign in with Google');
  assert.equal(link.props.className, 'baps-social-button__button');
  const off = BapsSocialButton({ social: 'google', href: '/auth/google', disabled: true }).props.children;
  assert.equal(off.props.href, undefined);
  assert.equal(off.props['aria-disabled'], true);
  assert.equal(off.props.disabled, undefined);
});
