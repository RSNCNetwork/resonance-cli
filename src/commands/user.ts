/**
 * rsnc user balance|stats|portfolio
 */

import { Command } from 'commander';
import { authGet } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerUserCommand(program: Command): void {
  const user = program.command('user').description('User account commands (auth required)');

  user
    .command('balance')
    .description('Get user balance for a brand')
    .argument('<userId>', 'User identifier')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (userId, brandId, opts) => {
      try {
        const data = await authGet(
          `/api/v1/users/${encodeURIComponent(userId)}/brands/${encodeURIComponent(brandId)}/balance`,
        );
        printAuto(data, { json: opts.json, title: 'User Balance' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  user
    .command('stats')
    .description('Get user stats for a brand')
    .argument('<userId>', 'User identifier')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (userId, brandId, opts) => {
      try {
        const data = await authGet(
          `/api/v1/users/${encodeURIComponent(userId)}/brands/${encodeURIComponent(brandId)}/stats`,
        );
        printAuto(data, { json: opts.json, title: 'User Stats' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  user
    .command('portfolio')
    .description('Get user portfolio across all brands')
    .argument('<userId>', 'User identifier')
    .option('--json', 'Output as JSON')
    .action(async (userId, opts) => {
      try {
        const data = await authGet(`/api/v1/users/${encodeURIComponent(userId)}/portfolio`);
        printAuto(data, { json: opts.json, title: 'User Portfolio' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
