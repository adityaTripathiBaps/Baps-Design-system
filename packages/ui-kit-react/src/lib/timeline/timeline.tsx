import { createElement, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';

export type BapsTimelineBrand = 'mybky' | 'sampark';
export type BapsTimelineAlign = 'left' | 'right' | 'alternate' | 'top' | 'bottom';

type NativeProps = Omit<HTMLAttributes<HTMLDivElement>, 'content'>;

export type BapsTimelineProps<T> = NativeProps & {
  value: readonly T[];
  /** Vertical: left, right, alternate. Horizontal: top, bottom, alternate. */
  align?: BapsTimelineAlign;
  layout?: 'vertical' | 'horizontal';
  /** PrimeNG's `content` template. */
  content?: (event: T, index: number) => ReactNode;
  /** PrimeNG's `opposite` template: the other side of the line. */
  opposite?: (event: T, index: number) => ReactNode;
  /** PrimeNG's `marker` template: replaces the dot. */
  marker?: (event: T, index: number) => ReactNode;
  brand?: BapsTimelineBrand;
  ref?: Ref<HTMLDivElement>;
};

/** Events in order along a line, using the shared p-timeline markup and BAPS skin. */
export function BapsTimeline<T>({
  value,
  align = 'left',
  layout = 'vertical',
  content,
  opposite,
  marker,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsTimelineProps<T>): ReactElement {
  return createElement(
    'baps-timeline',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <div
      {...nativeProps}
      ref={ref}
      className={[
        'p-component p-timeline',
        `p-timeline-${align}`,
        `p-timeline-${layout}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {value.map((event, i) => (
        <div className="p-timeline-event" key={i}>
          <div className="p-timeline-event-opposite">{opposite?.(event, i)}</div>
          <div className="p-timeline-event-separator">
            {marker ? marker(event, i) : <div className="p-timeline-event-marker" />}
            {i < value.length - 1 && <div className="p-timeline-event-connector" />}
          </div>
          <div className="p-timeline-event-content">{content?.(event, i)}</div>
        </div>
      ))}
    </div>,
  );
}
