import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { readConfig, writeConfig, deleteConfig, hasCredentials, getConfigPath } from '../../src/lib/config.js';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// Override HOME to use a temp directory for tests
const TEST_HOME = join(tmpdir(), `rsnc-test-${Date.now()}`);
const ORIGINAL_HOME = process.env.HOME;
const ORIGINAL_USERPROFILE = process.env.USERPROFILE;

describe('config', () => {
  beforeEach(() => {
    mkdirSync(TEST_HOME, { recursive: true });
    process.env.HOME = TEST_HOME;
    process.env.USERPROFILE = TEST_HOME;
  });

  afterEach(() => {
    process.env.HOME = ORIGINAL_HOME;
    process.env.USERPROFILE = ORIGINAL_USERPROFILE;
    try {
      rmSync(TEST_HOME, { recursive: true, force: true });
    } catch {
      // Ignore cleanup errors
    }
  });

  it('readConfig returns empty object when no config exists', () => {
    const config = readConfig();
    expect(config).toEqual({});
  });

  it('getConfigPath returns a path string', () => {
    const path = getConfigPath();
    expect(typeof path).toBe('string');
    expect(path).toContain('.rsnc');
    expect(path).toContain('config.json');
  });

  it('hasCredentials returns false when no config exists', () => {
    expect(hasCredentials()).toBe(false);
  });
});
