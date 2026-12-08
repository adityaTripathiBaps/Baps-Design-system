import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsTerminal, BapsTerminalCommand } from './terminal.component';

@Component({
  imports: [BapsTerminal],
  template: `<baps-terminal
    welcomeMessage="Welcome"
    prompt="kit $"
    (commandSubmit)="run($event)"
  />`,
})
class Host {
  seen: string[] = [];
  run(e: BapsTerminalCommand) {
    this.seen.push(e.command);
    e.respond(e.command === 'date' ? 'today' : 'Unknown command: ' + e.command);
  }
}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

function type(f: Awaited<ReturnType<typeof render>>, text: string) {
  const input: HTMLInputElement = f.nativeElement.querySelector('input');
  input.value = text;
  input.dispatchEvent(new Event('input'));
  input.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13 }),
  );
  f.detectChanges();
}

describe('BapsTerminal', () => {
  it('renders the welcome message and prompt, and names the input', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    expect(el.textContent).toContain('Welcome');
    expect(el.querySelector('.p-terminal-prompt-label')?.textContent).toContain(
      'kit $',
    );
    expect(el.querySelector('input')?.getAttribute('aria-label')).toBe(
      'Command',
    );
  });

  it('emits the command and prints the response', async () => {
    const f = await render();
    type(f, 'date');
    expect(f.componentInstance.seen).toEqual(['date']);
    expect(
      f.nativeElement.querySelector('.p-terminal-command-response')
        ?.textContent,
    ).toContain('today');
  });

  it('gives each terminal its own service', async () => {
    const f = await render();
    const g = await render();
    type(f, 'date');
    expect(g.componentInstance.seen).toEqual([]);
  });
});
