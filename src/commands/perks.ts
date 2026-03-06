/**
 * rsnc perks browse|redeem
 */

import { Command } from 'commander';
import { get, post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerPerksCommand(program: Command): void {
  const perks = program.command('perks').description('Perk browsing and redemption');

  perks
    .command('browse')
    .description('Browse available perks')
    .option('--category <category>', 'Filter by category')
    .option('--max-price <n>', 'Maximum point cost')
    .option('--brand-id <brandId>', 'Filter by brand')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/perks', {
          category: opts.category,
          maxPrice: opts.maxPrice,
          brandId: opts.brandId,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: 'Available Perks' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  perks
    .command('redeem')
    .description('Redeem a perk (auth required)')
    .requiredOption('--perk-id <perkId>', 'Perk identifier')
    .requiredOption('--user-id <userId>', 'User identifier')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/perks/redeem', {
          perkId: opts.perkId,
          userId: opts.userId,
          brandId: opts.brandId,
        });
        printAuto(data, { json: opts.json, title: 'Perk Redeemed' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
