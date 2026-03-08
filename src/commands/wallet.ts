/**
 * rsnc wallet info|balance|history|create
 */

import { Command } from 'commander';
import { authGet, post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerWalletCommand(program: Command): void {
  const wallet = program.command('wallet').description('Wallet management (auth required)');

  wallet
    .command('info')
    .description('Show wallet info (address, balance)')
    .option('--user-id <userId>', 'User identifier (defaults to authenticated user)')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await authGet('/api/v1/wallet', {
          userId: opts.userId,
        });
        printAuto(data, { json: opts.json, title: 'Wallet Info' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  wallet
    .command('balance')
    .description('Show RSNC balance for a brand')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .option('--user-id <userId>', 'User identifier (defaults to authenticated user)')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await authGet('/api/v1/wallet', {
          userId: opts.userId,
          brandId: opts.brandId,
        });
        printAuto(data, { json: opts.json, title: 'Wallet Balance' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  wallet
    .command('history')
    .description('Show transaction history')
    .option('--user-id <userId>', 'User identifier (defaults to authenticated user)')
    .option('--brand-id <brandId>', 'Brand identifier')
    .option('--limit <n>', 'Number of transactions to show', '20')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await authGet('/api/v1/wallet/transactions', {
          userId: opts.userId,
          brandId: opts.brandId,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: 'Transaction History' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  wallet
    .command('create')
    .description('Create or resolve a wallet for a brand')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .option('--user-id <userId>', 'User identifier (defaults to authenticated user)')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const body: Record<string, unknown> = {
          brandId: opts.brandId,
        };
        if (opts.userId) {
          body.userId = opts.userId;
        }
        const data = await post('/api/v1/wallet/create', body);
        printAuto(data, { json: opts.json, title: 'Wallet Created' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
