/**
 * CLI configuration — reads/writes ~/.rsnc/config.json.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import type { CLIConfig } from '../types.js';

const CONFIG_DIR = join(homedir(), '.rsnc');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

/**
 * Read the current CLI configuration.
 */
export function readConfig(): CLIConfig {
  try {
    if (!existsSync(CONFIG_FILE)) return {};
    const raw = readFileSync(CONFIG_FILE, 'utf-8');
    return JSON.parse(raw) as CLIConfig;
  } catch {
    return {};
  }
}

/**
 * Write the CLI configuration to disk.
 */
export function writeConfig(config: CLIConfig): void {
  if (!existsSync(CONFIG_DIR)) {
    mkdirSync(CONFIG_DIR, { recursive: true });
  }
  writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2) + '\n', 'utf-8');
}

/**
 * Delete the CLI configuration file.
 */
export function deleteConfig(): void {
  try {
    if (existsSync(CONFIG_FILE)) {
      unlinkSync(CONFIG_FILE);
    }
  } catch {
    // Ignore errors
  }
}

/**
 * Check if credentials are configured.
 */
export function hasCredentials(): boolean {
  const config = readConfig();
  return Boolean(config.keyId && config.secret);
}

/**
 * Get the config file path (for display purposes).
 */
export function getConfigPath(): string {
  return CONFIG_FILE;
}
