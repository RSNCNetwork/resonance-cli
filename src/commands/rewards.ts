/**
 * rsnc rewards track|bulk
 */

import { Command } from 'commander';
import { readFileSync } from 'node:fs';
import { post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerRewardsCommand(program: Command): void {
  const rewards = program.command('rewards').description('Rewards event tracking (auth required)');

  rewards
    .command('track')
    .description('Track a single reward event')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--event-type <eventType>', 'Event type')
    .requiredOption('--user-id <userId>', 'User identifier')
    .option('--metadata <json>', 'Event metadata as JSON string')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const body: Record<string, unknown> = {
          brandId: opts.brandId,
          eventType: opts.eventType,
          userId: opts.userId,
        };
        if (opts.metadata) {
          body.metadata = JSON.parse(opts.metadata);
        }
        const data = await post('/api/v1/events', body);
        printAuto(data, { json: opts.json, title: 'Event Tracked' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  rewards
    .command('bulk')
    .description('Track multiple events from a JSON file')
    .requiredOption('--file <path>', 'Path to JSON file with events array')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const raw = readFileSync(opts.file, 'utf-8');
        const body = JSON.parse(raw);
        const data = await post('/api/v1/events/bulk', body);
        printAuto(data, { json: opts.json, title: 'Bulk Events' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
