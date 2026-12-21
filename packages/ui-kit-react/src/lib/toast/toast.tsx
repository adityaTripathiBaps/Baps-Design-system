import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
  useEffect,
  useRef,
  type CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';
import { BapsIcon } from '../icon/icon.js';
import type { BapsIconName } from '../generated/icon-set.js';

export type BapsToastSeverity = 'success' | 'info' | 'warn' | 'error';
export type BapsToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center' | 'center';

export interface BapsToastMessage {
  id?: string;
  severity?: BapsToastSeverity;
  summary?: ReactNode;
  detail?: ReactNode;
  life?: number;
  sticky?: boolean;
  closable?: boolean;
}

interface ToastContextType {
  show: (message: BapsToastMessage | BapsToastMessage[]) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider or BapsToast component must be rendered');
  }
  return context;
}

export interface BapsToastProps {
  position?: BapsToastPosition;
  brand?: 'mybky' | 'sampark';
  baseZIndex?: number;
  autoZIndex?: boolean;
  /**
   * Collapse a message already on screen instead of showing it twice.
   * Matched on severity, summary and detail — what the reader hears.
   * Off by default, so nothing existing changes.
   */
  preventDuplicates?: boolean;
  children?: ReactNode; // If used as a provider wrapper
}

const joinClassNames = (...names: Array<string | false | null | undefined>): string =>
  names.filter(Boolean).join(' ');

let toastIdCounter = 0;

export function BapsToastProvider({
  position = 'top-right',
  brand = 'mybky',
  baseZIndex = 0,
  autoZIndex = true,
  preventDuplicates = false,
  children
}: BapsToastProps) {
  const [messages, setMessages] = useState<(BapsToastMessage & { id: string })[]>([]);

  const show = useCallback((messageOrMessages: BapsToastMessage | BapsToastMessage[]) => {
    const newMessages = Array.isArray(messageOrMessages) ? messageOrMessages : [messageOrMessages];

    setMessages(prev => {
      const queued = prev.concat();
      for (const msg of newMessages) {
        // The container is a live region, so a duplicate is not a repeated
        // pixel — it is the same sentence read out twice. A retry loop
        // announcing the same failure on every attempt is the case this
        // exists for. Matched on what the reader actually hears: severity,
        // summary and detail. Angular's baps-toast has had this since it was
        // written; React did not, and its own docs page documented a `key`
        // that did nothing.
        if (
          preventDuplicates &&
          queued.some(
            seen =>
              seen.severity === msg.severity &&
              seen.summary === msg.summary &&
              seen.detail === msg.detail,
          )
        ) {
          continue;
        }
        queued.push({ ...msg, id: msg.id || `toast-${toastIdCounter++}` });
      }
      return queued;
    });
  }, [preventDuplicates]);

  const clear = useCallback(() => {
    setMessages([]);
  }, []);

  const removeMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  const contextValue = { show, clear };

  // PrimeNG writes the container's placement inline (fixed, 20px from the
  // named edges); React has no PrimeNG, so it does the same here.
  const edge = '20px';
  const placement: CSSProperties = {
    position: 'fixed',
    top: position.startsWith('top') ? edge : position === 'center' ? '50%' : undefined,
    bottom: position.startsWith('bottom') ? edge : undefined,
    left: position.endsWith('left') ? edge : position.endsWith('center') ? '50%' : undefined,
    right: position.endsWith('right') ? edge : undefined,
    zIndex: autoZIndex ? baseZIndex + 1000 : baseZIndex,
  };

  const toastContainer = (
    <div
      className={joinClassNames(
        'p-toast p-component',
        // One position class only. `p-toast-top-right` used to be baked into
        // the line above as well, so every container carried two of them and
        // the stylesheet placed it by rule order rather than by the prop —
        // position="bottom-center" rendered top right.
        `p-toast-${position}`,
        brand === 'sampark' && 'baps-toast-sampark baps-ds-sampark'
      )}
      style={placement}
      data-baps-framework="react"
    >
      {messages.map((msg) => (
        <ToastItem
          key={msg.id}
          message={msg}
          onRemove={removeMessage}
        />
      ))}
    </div>
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {typeof document !== 'undefined' && createPortal(toastContainer, document.body)}
    </ToastContext.Provider>
  );
}

// Global reference for standalone <BapsToast /> usage without provider
export const Toast = BapsToastProvider;

/* PrimeNG's severity icons, drawn from the kit's own glyph set (the old
   `pi pi-*` classes needed PrimeIcons, which ui-kit-react does not load). */
const SEVERITY_ICON: Record<BapsToastSeverity, { name: BapsIconName; primeng: string }> = {
  success: { name: 'check', primeng: 'check' },
  info: { name: 'info-circle', primeng: 'info-circle' },
  warn: { name: 'alert-triangle', primeng: 'exclamation-triangle' },
  error: { name: 'close-circle', primeng: 'times-circle' },
};

function ToastItem({
  message,
  onRemove,
}: {
  message: BapsToastMessage & { id: string };
  onRemove: (id: string) => void;
}) {
  const { id, severity = 'info', summary, detail, life = 3000, sticky = false, closable = true } = message;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // The timer pauses while the pointer is over the message, as PrimeNG's
  // does, so a reader is not cut off mid-sentence (WCAG 2.2.1).
  const start = useCallback(() => {
    if (sticky) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onRemove(id), life);
  }, [sticky, life, onRemove, id]);
  const pause = () => clearTimeout(timer.current);

  useEffect(() => {
    start();
    return () => clearTimeout(timer.current);
  }, [start]);

  const icon = SEVERITY_ICON[severity];

  return (
    <div
      className={joinClassNames(
        'p-toast-message',
        `p-toast-message-${severity}`
      )}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      onMouseEnter={pause}
      onMouseLeave={start}
    >
      <div className="p-toast-message-content">
        <BapsIcon
          name={icon.name}
          size={20}
          className="p-toast-message-icon"
          data-p-icon={icon.primeng}
        />
        <div className="p-toast-message-text">
          {summary && <div className="p-toast-summary">{summary}</div>}
          {detail && <div className="p-toast-detail">{detail}</div>}
        </div>
        {closable && (
          <div>
            <button
              type="button"
              className="p-toast-close-button"
              onClick={() => onRemove(id)}
              aria-label="Close"
            >
              <BapsIcon name="x" size={16} className="p-toast-close-icon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
