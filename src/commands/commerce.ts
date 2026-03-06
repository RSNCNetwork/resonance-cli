/**
 * rsnc commerce route|stack|deals|compare|compare-cashback
 */

import { Command } from 'commander';
import { get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerCommerceCommand(program: Command): void {
  const commerce = program.command('commerce').description('Commerce routing and deal stacking');

  commerce
    .command('route')
    .description('Route a purchase for best rewards')
    .argument('<intent>', 'Purchase intent')
    .option('--category <category>', 'Product category')
    .option('--purchase-amount <n>', 'Purchase amount')
    .option('--user-id <userId>', 'User ID for personalization')
    .option('--json', 'Output as JSON')
    .action(async (intent, opts) => {
      try {
        const data = await get('/api/v1/commerce/route', {
          intent,
          category: opts.category,
          purchaseAmount: opts.purchaseAmount,
          userId: opts.userId,
        });
        printAuto(data, { json: opts.json, title: 'Purchase Route' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  commerce
    .command('stack')
    .description('Stack deals for a brand purchase')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .requiredOption('--purchase-amount <n>', 'Purchase amount')
    .option('--user-id <userId>', 'User ID for personalization')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/commerce/stack', {
          brandId: opts.brandId,
          purchaseAmount: opts.purchaseAmount,
          userId: opts.userId,
        });
        printAuto(data, { json: opts.json, title: 'Deal Stack' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  commerce
    .command('deals')
    .description('Find best deals')
    .argument('<intent>', 'Search intent')
    .option('--category <category>', 'Product category')
    .option('--user-id <userId>', 'User ID for personalization')
    .option('--budget <n>', 'Budget limit')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (intent, opts) => {
      try {
        const data = await get('/api/v1/deals', {
          intent,
          category: opts.category,
          userId: opts.userId,
          budget: opts.budget,
          limit: opts.limit,
        });
        printAuto(data, { json: opts.json, title: 'Best Deals' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  commerce
    .command('compare')
    .description('Compare brands')
    .requiredOption('--brand-ids <ids>', 'Comma-separated brand IDs')
    .option('--period <period>', 'Time period')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/compare/brands', {
          brandIds: opts.brandIds,
          period: opts.period,
        });
        printAuto(data, { json: opts.json, title: 'Brand Comparison' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  commerce
    .command('compare-cashback')
    .description('Compare cashback rates')
    .requiredOption('--purchase-amount <n>', 'Purchase amount')
    .option('--brand-ids <ids>', 'Comma-separated brand IDs')
    .option('--category <category>', 'Product category')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await get('/api/v1/compare/cashback', {
          purchaseAmount: opts.purchaseAmount,
          brandIds: opts.brandIds,
          category: opts.category,
        });
        printAuto(data, { json: opts.json, title: 'Cashback Comparison' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
