/**
 * rsnc auth login|logout|status
 */

import { Command } from 'commander';
import { readConfig, writeConfig, deleteConfig, getConfigPath, hasCredentials } from '../lib/config.js';
import { printSuccess, printError, printPretty } from '../lib/output.js';
import { DEFAULT_ENDPOINT } from '../types.js';

export function registerAuthCommand(program: Command): void {
  const auth = program.command('auth').description('Manage authentication credentials');

  auth
    .command('login')
    .description('Store API key credentials')
    .requiredOption('--key-id <keyId>', 'Agent key ID')
    .requiredOption('--secret <secret>', 'Agent key secret')
    .option('--endpoint <url>', 'API endpoint URL', DEFAULT_ENDPOINT)
    .action((opts) => {
      writeConfig({
        keyId: opts.keyId,
        secret: opts.secret,
        endpoint: opts.endpoint,
      });
      printSuccess(`Credentials saved to ${getConfigPath()}`);
    });

  auth
    .command('logout')
    .description('Remove stored credentials')
    .action(() => {
      deleteConfig();
      printSuccess('Credentials removed');
    });

  auth
    .command('status')
    .description('Show current authentication status')
    .action(() => {
      const config = readConfig();
      printPretty(
        {
          authenticated: hasCredentials(),
          keyId: config.keyId || '(not set)',
          endpoint: config.endpoint || DEFAULT_ENDPOINT,
          configPath: getConfigPath(),
        },
        'Auth Status',
      );
    });
}
