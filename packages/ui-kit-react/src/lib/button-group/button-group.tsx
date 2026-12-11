import type { HTMLAttributes, ReactElement, Ref } from 'react';

export type BapsButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  ref?: Ref<HTMLDivElement>;
};

/**
 * Joins BapsButton children into one bar: inner corners squared, shared
 * borders collapsed. The buttons keep their own brand, severity and size.
 * Give the group an aria-label when its purpose is not obvious from the labels.
 */
export function BapsButtonGroup({
  className,
  ref,
  ...nativeProps
}: BapsButtonGroupProps): ReactElement {
  return (
    <div
      role="group"
      {...nativeProps}
      ref={ref}
      className={['baps-button-group', className].filter(Boolean).join(' ')}
    />
  );
}

BapsButtonGroup.displayName = 'BapsButtonGroup';
