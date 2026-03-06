import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Command } from 'commander';
import { registerNetworkCommand } from '../../src/commands/network.js';

// Mock client
vi.mock('../../src/lib/client.js', () => ({
  get: vi.fn().mockResolvedValue({ name: 'Resonance Network' }),
  authGet: vi.fn().mockResolvedValue({}),
  post: vi.fn().mockResolvedValue({}),
  patch: vi.fn().mockResolvedValue({}),
}));

describe('network command', () => {
  let program: Command;

  beforeEach(() => {
    program = new Command();
    program.exitOverride();
    registerNetworkCommand(program);
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('registers all subcommands', () => {
    const netCmd = program.commands.find((c) => c.name() === 'network');
    expect(netCmd).toBeDefined();
    const subs = netCmd!.commands.map((c) => c.name());
    expect(subs).toContain('info');
    expect(subs).toContain('stats');
    expect(subs).toContain('brands');
    expect(subs).toContain('check');
    expect(subs).toContain('rankings');
  });

  it('info runs without error', async () => {
    await program.parseAsync(['network', 'info'], { from: 'user' });
  });

  it('stats runs without error', async () => {
    await program.parseAsync(['network', 'stats'], { from: 'user' });
  });

  it('brands runs with options', async () => {
    await program.parseAsync(['network', 'brands', '--category', 'retail', '--limit', '5'], { from: 'user' });
  });

  it('check requires a query argument', () => {
    expect(
      program.parseAsync(['network', 'check'], { from: 'user' })
    ).rejects.toThrow();
  });
});
