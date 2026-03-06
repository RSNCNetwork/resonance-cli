/**
 * rsnc network info|stats|brands|check|rankings
 */

import { Command } from 'commander';
import { get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerNetworkCommand(program: Command): void {
  const network = program.command('network').description('Network discovery commands');

  network
    .command('info')
    .description('Get network information')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/network/info');
        printAuto(data, { json: opts.json, title: 'Network Info' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  network
    .command('stats')
    .description('Get network statistics')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/network/stats');
        printAuto(data, { json: opts.json, title: 'Network Stats' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  network
    .command('brands')
    .description('List brands on the network')
    .option('--category <category>', 'Filter by category')
    .option('--limit <n>', 'Max results', '20')
    .option('--offset <n>', 'Offset for pagination')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/brands', {
          category: opts.category,
          limit: opts.limit,
          offset: opts.offset,
        });
        printAuto(data, { json: opts.json, title: 'Brands' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  network
    .command('check')
    .description('Check if a brand exists')
    .argument('<query>', 'Brand name or domain to check')
    .option('--json', 'Output as JSON')
    .action(async (query, opts) => {
      try {
        const data = await get('/api/v1/brands/check', { query });
        printAuto(data, { json: opts.json, title: 'Brand Check' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  network
    .command('rankings')
    .description('Get brand rankings')
    .option('--category <category>', 'Filter by category')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/brands/rankings', {
          category: opts.category,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: 'Brand Rankings' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
