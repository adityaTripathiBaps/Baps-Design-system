'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
} from 'react';

/** One command typed into BapsTerminal; call `respond` to print the answer. */
export interface BapsTerminalCommand {
  command: string;
  respond(response: string): void;
}

export interface BapsTerminalProps {
  welcomeMessage?: string;
  /** Text before the cursor, e.g. `kit $`. */
  prompt?: string;
  /** Called on Enter. `respond` may be called later, for async answers. */
  onCommandSubmit?: (event: BapsTerminalCommand) => void;
  /** Name of the prompt input. Default "Command". */
  ariaLabel?: string;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

interface Entry {
  text: string;
  response?: string;
}

/**
 * PrimeNG Terminal's markup and behaviour: a history of commands with their
 * responses above a prompt input. Clicking anywhere focuses the input; a new
 * response scrolls the terminal to the bottom.
 */
export function BapsTerminal({
  welcomeMessage,
  prompt,
  onCommandSubmit,
  ariaLabel = 'Command',
  className,
  brand = 'mybky',
}: BapsTerminalProps): ReactElement {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [command, setCommand] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const answered = useRef(false);

  useEffect(() => {
    if (answered.current && box.current) {
      box.current.scrollTop = box.current.scrollHeight;
      answered.current = false;
    }
  }, [entries]);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    const index = entries.length;
    setEntries((list) => [...list, { text: command }]);
    setCommand('');
    onCommandSubmit?.({
      command,
      respond: (response) => {
        answered.current = true;
        setEntries((list) =>
          list.map((entry, i) => (i === index ? { ...entry, response } : entry)),
        );
      },
    });
  };

  return createElement(
    'baps-terminal',
    null,
    <div
      ref={box}
      className={['p-terminal p-component', brand === 'sampark' && 'baps-sampark', className]
        .filter(Boolean)
        .join(' ')}
      onClick={() => input.current?.focus()}
    >
      {welcomeMessage && <div className="p-terminal-welcome-message">{welcomeMessage}</div>}
      <div className="p-terminal-command-list">
        {entries.map((entry, i) => (
          <div className="p-terminal-command" key={i}>
            <span className="p-terminal-prompt-label">{prompt}</span>
            <span className="p-terminal-command-value">{entry.text}</span>
            <div className="p-terminal-command-response" aria-live="polite">
              {entry.response}
            </div>
          </div>
        ))}
      </div>
      <div className="p-terminal-prompt">
        <span className="p-terminal-prompt-label">{prompt}</span>
        <input
          ref={input}
          type="text"
          className="p-terminal-prompt-value"
          autoComplete="off"
          aria-label={ariaLabel}
          value={command}
          onChange={(e) => setCommand(e.currentTarget.value)}
          onKeyDown={onKeyDown}
        />
      </div>
    </div>,
  );
}
