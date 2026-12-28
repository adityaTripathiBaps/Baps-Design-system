import {
  createElement,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import { BapsButton } from '../button/button.js';
import { BapsTab, BapsTabList, BapsTabPanel, BapsTabPanels, BapsTabs } from '../tabs/tabs.js';

export type BapsCodeSnippetBrand = 'mybky' | 'sampark';
export type BapsCodeSnippetTheme = 'light' | 'dark';

export interface BapsCodeSnippetFile {
  name: string;
  code: string;
}

export type BapsCodeSnippetProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Single block; ignored when files has two or more entries. */
  code?: string;
  /** One tab per file or language. */
  files?: BapsCodeSnippetFile[];
  lineNumbers?: boolean;
  copyable?: boolean;
  copyLabel?: string;
  /** Collapse to this many lines behind Show more. */
  maxLines?: number;
  theme?: BapsCodeSnippetTheme;
  /** Called with the text that reached the clipboard. */
  onCopied?: (text: string) => void;
  brand?: BapsCodeSnippetBrand;
  ref?: Ref<HTMLElement>;
};

const linesOf = (code: string): string[] => code.replace(/\n$/, '').split('\n');

/** Plain-text code block with copy, line numbers, show more and tabs; same host contract as Angular. */
export function BapsCodeSnippet({
  code = '',
  files,
  lineNumbers = true,
  copyable = true,
  copyLabel = 'Copy code',
  maxLines,
  theme = 'light',
  onCopied,
  brand = 'mybky',
  className,
  style,
  'aria-label': ariaLabel,
  ref,
  ...nativeProps
}: BapsCodeSnippetProps): ReactElement {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const tabbed = !!files && files.length > 1;
  const current = files?.[active]?.code ?? files?.[0]?.code ?? code;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current);
    } catch {
      return;
    }
    setCopied(true);
    onCopied?.(current);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const body = (text: string, label: string | undefined, index: number) => (
    <>
      <div className="baps-code-snippet__body">
        <pre
          className="baps-code-snippet__pre"
          role="region"
          tabIndex={0}
          id={`${baseId}-${index}`}
          aria-label={ariaLabel || label || 'Code'}
        >
          <code className="baps-code-snippet__code">
            {linesOf(text).map((line, i) => (
              <span key={i} className="baps-code-snippet__line">
                {line}
              </span>
            ))}
          </code>
        </pre>
        {copyable && (
          <BapsButton
            className="baps-code-snippet__copy"
            icon={copied ? 'check' : 'copy'}
            size="small"
            variant="ghost"
            severity="secondary"
            brand={brand}
            aria-label={copied ? 'Copied' : copyLabel}
            onClick={copy}
          />
        )}
      </div>
      {!!maxLines && linesOf(text).length > maxLines && (
        <div className="baps-code-snippet__toggle">
          <BapsButton
            label={expanded ? 'Show less' : 'Show more'}
            icon={expanded ? 'angle-up' : 'angle-down'}
            iconPosition="right"
            size="small"
            variant="ghost"
            severity="secondary"
            brand={brand}
            onClick={() => setExpanded(!expanded)}
          />
        </div>
      )}
    </>
  );

  return createElement(
    'baps-code-snippet',
    {
      ...nativeProps,
      ref,
      className:
        [
          theme === 'dark' && 'baps-code-snippet--dark baps-dark',
          !lineNumbers && 'baps-code-snippet--plain',
          maxLines && !expanded && 'baps-code-snippet--collapsed',
          brand === 'sampark' && 'baps-sampark',
          className,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
      style: maxLines ? { ...style, '--baps-code-snippet-max-lines': maxLines } : style,
    },
    tabbed ? (
      <BapsTabs value={String(active)} onValueChange={(v) => setActive(Number(v))} brand={brand}>
        <BapsTabList>
          {files.map((file, i) => (
            <BapsTab key={i} value={String(i)}>
              {file.name}
            </BapsTab>
          ))}
        </BapsTabList>
        <BapsTabPanels>
          {files.map((file, i) => (
            <BapsTabPanel key={i} value={String(i)}>
              {body(file.code, file.name, i)}
            </BapsTabPanel>
          ))}
        </BapsTabPanels>
      </BapsTabs>
    ) : (
      body(current, files?.[0]?.name, 0)
    ),
    <span className="baps-code-snippet__status" aria-live="polite">
      {copied ? 'Copied' : ''}
    </span>,
  );
}

BapsCodeSnippet.displayName = 'BapsCodeSnippet';
