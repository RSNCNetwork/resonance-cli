/**
 * rsnc manage event-create|event-update|perk-create|perk-update
 */

import { Command } from 'commander';
import { post, patch } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerManageCommand(program: Command): void {
  const manage = program.command('manage').description('Program management (auth + canManageProgram)');

  manage
    .command('event-create')
    .description('Create a reward event')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--event-type <type>', 'Event type')
    .requiredOption('--points <n>', 'Points awarded')
    .option('--description <desc>', 'Event description')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post(`/api/v1/brands/${encodeURIComponent(opts.brandId)}/events`, {
          eventType: opts.eventType,
          points: Number(opts.points),
          description: opts.description,
        });
        printAuto(data, { json: opts.json, title: 'Event Created' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  manage
    .command('event-update')
    .description('Update a reward event')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--event-id <eventId>', 'Event identifier')
    .option('--points <n>', 'New points value')
    .option('--active <bool>', 'Enable or disable event')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const body: Record<string, unknown> = {};
        if (opts.points) body.points = Number(opts.points);
        if (opts.active !== undefined) body.active = opts.active === 'true';
        const data = await patch(
          `/api/v1/brands/${encodeURIComponent(opts.brandId)}/events/${encodeURIComponent(opts.eventId)}`,
          body,
        );
        printAuto(data, { json: opts.json, title: 'Event Updated' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  manage
    .command('perk-create')
    .description('Create a perk collection')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--name <name>', 'Perk name')
    .requiredOption('--cost <n>', 'Point cost')
    .option('--description <desc>', 'Perk description')
    .option('--category <category>', 'Perk category')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post(`/api/v1/brands/${encodeURIComponent(opts.brandId)}/perks`, {
          name: opts.name,
          cost: Number(opts.cost),
          description: opts.description,
          category: opts.category,
        });
        printAuto(data, { json: opts.json, title: 'Perk Created' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  manage
    .command('perk-update')
    .description('Update a perk collection')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--collection-id <id>', 'Perk collection identifier')
    .option('--cost <n>', 'New point cost')
    .option('--active <bool>', 'Enable or disable perk')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const body: Record<string, unknown> = {};
        if (opts.cost) body.cost = Number(opts.cost);
        if (opts.active !== undefined) body.active = opts.active === 'true';
        const data = await patch(
          `/api/v1/brands/${encodeURIComponent(opts.brandId)}/perks/${encodeURIComponent(opts.collectionId)}`,
          body,
        );
        printAuto(data, { json: opts.json, title: 'Perk Updated' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
