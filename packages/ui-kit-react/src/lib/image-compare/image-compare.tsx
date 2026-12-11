'use client';

import {
  createElement,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';

export interface BapsImageCompareProps {
  /** The image underneath, shown right of the handle. Usually an `<img>`. */
  left?: ReactNode;
  /** The image on top, revealed left of the handle. Usually an `<img>`. */
  right?: ReactNode;
  /** Name of the slider. Ignored when `ariaLabelledby` is set. Default "Compare images". */
  ariaLabel?: string;
  ariaLabelledby?: string;
  tabIndex?: number;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

/**
 * PrimeNG ImageCompare's markup and behaviour: two stacked images and a range
 * input. The input's value is written to --p-imagecompare-scope-x, which
 * image-compare.css turns into the top image's clip (mirrored under RTL).
 */
export function BapsImageCompare({
  left,
  right,
  ariaLabel = 'Compare images',
  ariaLabelledby,
  tabIndex,
  className,
  brand = 'mybky',
}: BapsImageCompareProps): ReactElement {
  const [value, setValue] = useState(50);
  return createElement(
    'baps-image-compare',
    className ? { className } : null,
    <div
      className={brand === 'sampark' ? 'p-imagecompare baps-sampark' : 'p-imagecompare'}
      tabIndex={tabIndex}
      style={{ '--p-imagecompare-scope-x': `${value}%` } as CSSProperties}
    >
      {left}
      {right}
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.currentTarget.value))}
        className="p-imagecompare-slider"
        aria-label={ariaLabelledby ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledby}
      />
    </div>,
  );
}
