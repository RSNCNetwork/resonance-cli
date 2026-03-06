import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock client to prevent actual HTTP calls
vi.mock('../../src/lib/client.js', () => ({
  get: vi.fn().mockResolvedValue({}),
  authGet: vi.fn().mockResolvedValue({}),
  post: vi.fn().mockResolvedValue({}),
  patch: vi.fn().mockResolvedValue({}),
  apiRequest: vi.fn().mockResolvedValue({}),
}));

import { createProgram } from '../../src/index.js';

describe('CLI program', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('creates a program with name "rsnc"', () => {
    const program = createProgram();
    expect(program.name()).toBe('rsnc');
  });

  it('has version set', () => {
    const program = createProgram();
    expect(program.version()).toBe('1.0.0');
  });

  it('registers 15 command groups', () => {
    const program = createProgram();
    const commands = program.commands.map((c) => c.name());
    expect(commands).toContain('auth');
    expect(commands).toContain('network');
    expect(commands).toContain('brand');
    expect(commands).toContain('user');
    expect(commands).toContain('rewards');
    expect(commands).toContain('perks');
    expect(commands).toContain('analytics');
    expect(commands).toContain('manage');
    expect(commands).toContain('commerce');
    expect(commands).toContain('intel');
    expect(commands).toContain('onboard');
    expect(commands).toContain('agent');
    expect(commands).toContain('netintel');
    expect(commands).toContain('growth');
    expect(commands).toContain('converse');
  });

  it('all command groups have descriptions', () => {
    const program = createProgram();
    for (const cmd of program.commands) {
      expect(cmd.description()).toBeDefined();
      expect(cmd.description().length).toBeGreaterThan(0);
    }
  });
});
