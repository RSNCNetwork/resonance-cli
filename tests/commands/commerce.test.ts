import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Command } from 'commander';
import { registerCommerceCommand } from '../../src/commands/commerce.js';

vi.mock('../../src/lib/client.js', () => ({
  get: vi.fn().mockResolvedValue({ deals: [] }),
  authGet: vi.fn().mockResolvedValue({}),
  post: vi.fn().mockResolvedValue({}),
  patch: vi.fn().mockResolvedValue({}),
}));

describe('commerce command', () => {
  let program: Command;

  beforeEach(() => {
    program = new Command();
    program.exitOverride();
    registerCommerceCommand(program);
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('registers all subcommands', () => {
    const cmd = program.commands.find((c) => c.name() === 'commerce');
    const subs = cmd!.commands.map((c) => c.name());
    expect(subs).toContain('route');
    expect(subs).toContain('stack');
    expect(subs).toContain('deals');
    expect(subs).toContain('compare');
    expect(subs).toContain('compare-cashback');
  });

  it('route requires intent argument', () => {
    expect(
      program.parseAsync(['commerce', 'route'], { from: 'user' })
    ).rejects.toThrow();
  });

  it('route runs with intent', async () => {
    await program.parseAsync(['commerce', 'route', 'running shoes'], { from: 'user' });
  });

  it('compare requires --brand-ids', () => {
    expect(
      program.parseAsync(['commerce', 'compare'], { from: 'user' })
    ).rejects.toThrow();
  });

  it('deals runs with intent and options', async () => {
    await program.parseAsync(['commerce', 'deals', 'shoes', '--limit', '5'], { from: 'user' });
  });
});
