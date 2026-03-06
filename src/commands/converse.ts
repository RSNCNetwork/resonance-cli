/**
 * rsnc converse "natural language query"
 */

import { Command } from 'commander';
import { post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerConverseCommand(program: Command): void {
  program
    .command('converse')
    .description('Ask a natural language question (auth + pro/enterprise tier)')
    .argument('<query>', 'Natural language query')
    .option('--user-id <userId>', 'User ID for context')
    .option('--brand-id <brandId>', 'Brand ID for context')
    .option('--json', 'Output as JSON')
    .action(async (query, opts) => {
      try {
        const body: Record<string, unknown> = { query };
        if (opts.userId || opts.brandId) {
          body.context = {
            userId: opts.userId,
            brandId: opts.brandId,
          };
        }
        const data = await post('/api/v1/converse', body);
        printAuto(data, { json: opts.json, title: 'Converse' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
