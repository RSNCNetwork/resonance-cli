/**
 * rsnc analytics network|brand|events|perks|health
 */

import { Command } from 'commander';
import { get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerAnalyticsCommand(program: Command): void {
  const analytics = program.command('analytics').description('Analytics and reporting');

  analytics
    .command('network')
    .description('Network-wide analytics')
    .option('--period <period>', 'Time period (e.g. 7d, 30d)')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/analytics/network', { period: opts.period });
        printAuto(data, { json: opts.json, title: 'Network Analytics' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  analytics
    .command('brand')
    .description('Brand analytics')
    .argument('<brandId>', 'Brand identifier')
    .option('--period <period>', 'Time period')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/analytics/brands/${encodeURIComponent(brandId)}`, {
          period: opts.period,
        });
        printAuto(data, { json: opts.json, title: `Brand Analytics: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  analytics
    .command('events')
    .description('Event performance analytics')
    .argument('<brandId>', 'Brand identifier')
    .option('--period <period>', 'Time period')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/analytics/brands/${encodeURIComponent(brandId)}/events`, {
          period: opts.period,
        });
        printAuto(data, { json: opts.json, title: `Event Performance: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  analytics
    .command('perks')
    .description('Perk analytics')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/analytics/brands/${encodeURIComponent(brandId)}/perks`);
        printAuto(data, { json: opts.json, title: `Perk Analytics: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  analytics
    .command('health')
    .description('Brand health metrics')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/analytics/brands/${encodeURIComponent(brandId)}/health`);
        printAuto(data, { json: opts.json, title: `Brand Health: ${brandId}` });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
