/**
 * rsnc agent rewards|claim
 */

import { Command } from 'commander';
import { authGet, post } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerAgentCommand(program: Command): void {
  const agent = program.command('agent').description('Agent reward management (auth required)');

  agent
    .command('rewards')
    .description('View agent rewards')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await authGet('/api/v1/agent/rewards');
        printAuto(data, { json: opts.json, title: 'Agent Rewards' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  agent
    .command('claim')
    .description('Claim an agent reward')
    .requiredOption('--reward-type <type>', 'Reward type to claim')
    .option('--brand-address <addr>', 'Brand wallet address')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const data = await post('/api/v1/agent/rewards/claim', {
          rewardType: opts.rewardType,
          brandAddress: opts.brandAddress,
        });
        printAuto(data, { json: opts.json, title: 'Reward Claimed' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
