import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Command } from 'commander';
import { registerBrandCommand } from '../../src/commands/brand.js';

vi.mock('../../src/lib/client.js', () => ({
  get: vi.fn().mockResolvedValue({ brandId: 'nike', name: 'Nike' }),
  authGet: vi.fn().mockResolvedValue({}),
  post: vi.fn().mockResolvedValue({}),
  patch: vi.fn().mockResolvedValue({}),
}));

describe('brand command', () => {
  let program: Command;

  beforeEach(() => {
    program = new Command();
    program.exitOverride();
    registerBrandCommand(program);
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('registers info, perks, leaderboard subcommands', () => {
    const cmd = program.commands.find((c) => c.name() === 'brand');
    const subs = cmd!.commands.map((c) => c.name());
    expect(subs).toContain('info');
    expect(subs).toContain('perks');
    expect(subs).toContain('leaderboard');
  });

  it('info requires brandId argument', () => {
    expect(
      program.parseAsync(['brand', 'info'], { from: 'user' })
    ).rejects.toThrow();
  });

  it('info runs with brandId', async () => {
    await program.parseAsync(['brand', 'info', 'nike'], { from: 'user' });
  });

  it('perks runs with brandId', async () => {
    await program.parseAsync(['brand', 'perks', 'nike'], { from: 'user' });
  });

  it('leaderboard runs with options', async () => {
    await program.parseAsync(['brand', 'leaderboard', 'nike', '--metric', 'points'], { from: 'user' });
  });
});
