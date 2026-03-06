/**
 * rsnc brand info|perks|leaderboard
 */

import { Command } from 'commander';
import { get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerBrandCommand(program: Command): void {
  const brand = program.command('brand').description('Brand information commands');

  brand
    .command('info')
    .description('Get brand details')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/brands/${encodeURIComponent(brandId)}`);
        printAuto(data, { json: opts.json, title: `Brand: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  brand
    .command('perks')
    .description('List brand perks')
    .argument('<brandId>', 'Brand identifier')
    .option('--category <category>', 'Filter by category')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/brands/${encodeURIComponent(brandId)}/perks`, {
          category: opts.category,
        });
        printAuto(data, { json: opts.json, title: `Perks: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  brand
    .command('leaderboard')
    .description('Get brand leaderboard')
    .argument('<brandId>', 'Brand identifier')
    .option('--metric <metric>', 'Ranking metric')
    .option('--period <period>', 'Time period')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/brands/${encodeURIComponent(brandId)}/leaderboard`, {
          metric: opts.metric,
          period: opts.period,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: `Leaderboard: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
