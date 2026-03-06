/**
 * rsnc growth estimate-roi|request-info
 */

import { Command } from 'commander';
import { post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerGrowthCommand(program: Command): void {
  const growth = program.command('growth').description('Growth estimation and info requests');

  growth
    .command('estimate-roi')
    .description('Estimate ROI for joining the network')
    .requiredOption('--industry <industry>', 'Industry type')
    .option('--monthly-customers <n>', 'Monthly active customers')
    .option('--average-order-value <n>', 'Average order value')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/growth/estimate-roi', {
          industry: opts.industry,
          monthlyCustomers: opts.monthlyCustomers ? Number(opts.monthlyCustomers) : undefined,
          averageOrderValue: opts.averageOrderValue ? Number(opts.averageOrderValue) : undefined,
        });
        printAuto(data, { json: opts.json, title: 'ROI Estimate' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  growth
    .command('request-info')
    .description('Request partnership information')
    .requiredOption('--business-name <name>', 'Business name')
    .requiredOption('--contact-email <email>', 'Contact email')
    .option('--website <url>', 'Website URL')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/growth/request-info', {
          businessName: opts.businessName,
          contactEmail: opts.contactEmail,
          website: opts.website,
        });
        printAuto(data, { json: opts.json, title: 'Info Request Submitted' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
