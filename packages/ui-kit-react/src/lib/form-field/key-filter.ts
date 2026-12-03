import type { ClipboardEvent, KeyboardEvent } from 'react';

/** PrimeNG KeyFilter's presets (primeng-keyfilter.mjs DEFAULT_MASKS). */
export const BAPS_KEY_FILTER_PRESETS = {
  pint: /^[\d]*$/,
  int: /^[-]?[\d]*$/,
  pnum: /^[\d\.]*$/,
  money: /^[\d\.\s,]*$/,
  num: /^[-]?[\d\.]*$/,
  hex: /^[0-9a-f]*$/i,
  email: /^[a-z0-9_\.\-@]*$/i,
  alpha: /^[a-z_]*$/i,
  alphanum: /^[a-z0-9_]*$/i,
} as const;

export type BapsKeyFilterPreset = keyof typeof BAPS_KEY_FILTER_PRESETS;
export type BapsKeyFilter = BapsKeyFilterPreset | RegExp;

const regexOf = (filter: BapsKeyFilter): RegExp =>
  filter instanceof RegExp ? filter : (BAPS_KEY_FILTER_PRESETS[filter] ?? /./);

/** True when the whole value fits the filter (empty passes): React's `validateOnly`. */
export function matchesKeyFilter(filter: BapsKeyFilter, value: string): boolean {
  return !value || regexOf(filter).test(value);
}

/**
 * Handlers that block keystrokes and pastes not fitting the filter, as
 * PrimeNG pKeyFilter does: a key is tested as `value + key`, a paste char by
 * char (or whole, for a regex with a `{n}` count). Spread them on the input;
 * put your own onKeyDown / onPaste after and call these from it if you need both.
 * `validateOnly` lets every key through (mark the field with matchesKeyFilter);
 * as in PrimeNG, a paste that does not fit is still refused.
 *
 *   <BapsInputText {...keyFilter('int')} />
 */
export function keyFilter(
  filter: BapsKeyFilter,
  { validateOnly = false }: { validateOnly?: boolean } = {},
): {
  onKeyDown: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onPaste: (event: ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
} {
  const regex = regexOf(filter);
  return {
    onKeyDown: (event) => {
      // Printable characters only; shortcuts, navigation and Enter pass.
      if (validateOnly || event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!regex.test((event.currentTarget.value || '') + event.key)) event.preventDefault();
    },
    onPaste: (event) => {
      const text = event.clipboardData.getData('text');
      const ok = /\{[0-9]+\}/.test(regex.toString()) ? regex.test(text) : [...text].every((c) => regex.test(c));
      if (!ok) event.preventDefault();
    },
  };
}
