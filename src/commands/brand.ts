/**
 * rsnc brand info|perks|leaderboard
 */

import { Command } from 'commander';
import { get, post } from '../lib/client.js';
import { readConfig, writeConfig } from '../lib/config.js';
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

  brand
    .command('switch')
    .description('Switch active brand context')
    .argument('<brandId>', 'Brand wallet address to switch to')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        // Validate brand exists via agent
        await post('/api/v1/brands/switch', { brandId });
        // Persist to config
        const config = readConfig();
        config.activeBrandId = brandId;
        writeConfig(config);
        printAuto({ success: true, activeBrandId: brandId }, { json: opts.json, title: 'Brand switched' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  brand
    .command('current')
    .description('Show currently active brand')
    .option('--json', 'Output as JSON')
    .action((_opts) => {
      const config = readConfig();
      const brandId = config.activeBrandId;
      if (brandId) {
        printAuto({ activeBrandId: brandId }, { json: _opts.json, title: 'Active brand' });
      } else {
        printAuto({ activeBrandId: null, message: 'No active brand set. Use: rsnc brand switch <brandId>' }, { json: _opts.json, title: 'Active brand' });
      }
    });
}
