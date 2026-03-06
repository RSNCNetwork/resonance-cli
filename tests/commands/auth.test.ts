import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Command } from 'commander';
import { registerAuthCommand } from '../../src/commands/auth.js';
import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const TEST_HOME = join(tmpdir(), `rsnc-auth-test-${Date.now()}`);

describe('auth command', () => {
  let program: Command;

  beforeEach(() => {
    mkdirSync(TEST_HOME, { recursive: true });
    process.env.HOME = TEST_HOME;
    process.env.USERPROFILE = TEST_HOME;
    program = new Command();
    program.exitOverride();
    registerAuthCommand(program);
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    try {
      rmSync(TEST_HOME, { recursive: true, force: true });
    } catch { /* */ }
    vi.restoreAllMocks();
  });

  it('registers login, logout, status subcommands', () => {
    const authCmd = program.commands.find((c) => c.name() === 'auth');
    expect(authCmd).toBeDefined();
    const subs = authCmd!.commands.map((c) => c.name());
    expect(subs).toContain('login');
    expect(subs).toContain('logout');
    expect(subs).toContain('status');
  });

  it('login requires --key-id and --secret', () => {
    expect(() => {
      program.parse(['auth', 'login'], { from: 'user' });
    }).toThrow();
  });

  it('status runs without error', async () => {
    await program.parseAsync(['auth', 'status'], { from: 'user' });
  });

  it('logout runs without error', async () => {
    await program.parseAsync(['auth', 'logout'], { from: 'user' });
  });
});
