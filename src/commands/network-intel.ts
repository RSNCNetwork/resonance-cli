/**
 * rsnc netintel flows|trending|suggest-events|suggest-perks
 */

import { Command } from 'commander';
import { get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerNetworkIntelCommand(program: Command): void {
  const netintel = program.command('netintel').description('Network intelligence and suggestions');

  netintel
    .command('flows')
    .description('View network user flows')
    .option('--period <period>', 'Time period')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/network/flows', { period: opts.period });
        printAuto(data, { json: opts.json, title: 'Network Flows' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  netintel
    .command('trending')
    .description('View trending on the network')
    .option('--period <period>', 'Time period')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/network/trending', {
          period: opts.period,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: 'Network Trending' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  netintel
    .command('suggest-events')
    .description('Get event suggestions for a brand')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/brands/${encodeURIComponent(brandId)}/suggestions/events`);
        printAuto(data, { json: opts.json, title: 'Event Suggestions' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  netintel
    .command('suggest-perks')
    .description('Get perk suggestions for a brand')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/brands/${encodeURIComponent(brandId)}/suggestions/perks`);
        printAuto(data, { json: opts.json, title: 'Perk Suggestions' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
