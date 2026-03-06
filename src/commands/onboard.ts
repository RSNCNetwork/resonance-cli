/**
 * rsnc onboard brand|keys
 */

import { Command } from 'commander';
import { post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerOnboardCommand(program: Command): void {
  const onboard = program.command('onboard').description('Onboarding (auth + canOnboard)');

  onboard
    .command('brand')
    .description('Onboard a new brand')
    .requiredOption('--brand-address <addr>', 'Brand wallet address')
    .requiredOption('--business-name <name>', 'Business name')
    .requiredOption('--contact-email <email>', 'Contact email')
    .option('--website <url>', 'Website URL')
    .option('--industry <industry>', 'Industry type')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/onboarding/brands', {
          brandAddress: opts.brandAddress,
          businessName: opts.businessName,
          contactEmail: opts.contactEmail,
          website: opts.website,
          industry: opts.industry,
        });
        printAuto(data, { json: opts.json, title: 'Brand Onboarded' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  onboard
    .command('keys')
    .description('Manage API keys for a brand')
    .requiredOption('--action <action>', 'Action: create, revoke, rotate')
    .requiredOption('--brand-id <brandId>', 'Brand identifier')
    .option('--key-id <keyId>', 'Key ID (for revoke/rotate)')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/onboarding/keys', {
          action: opts.action,
          brandId: opts.brandId,
          keyId: opts.keyId,
        });
        printAuto(data, { json: opts.json, title: 'Key Management' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
