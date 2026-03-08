#!/usr/bin/env node

/**
 * Resonance CLI — interact with the Resonance Reward Agent from the command line.
 *
 * Usage: rsnc <command> [subcommand] [options]
 */

import { Command } from 'commander';
import { registerAuthCommand } from './commands/auth.js';
import { registerNetworkCommand } from './commands/network.js';
import { registerBrandCommand } from './commands/brand.js';
import { registerUserCommand } from './commands/user.js';
import { registerRewardsCommand } from './commands/rewards.js';
import { registerPerksCommand } from './commands/perks.js';
import { registerAnalyticsCommand } from './commands/analytics.js';
import { registerManageCommand } from './commands/manage.js';
import { registerCommerceCommand } from './commands/commerce.js';
import { registerIntelligenceCommand } from './commands/intelligence.js';
import { registerOnboardCommand } from './commands/onboard.js';
import { registerAgentCommand } from './commands/agent.js';
import { registerNetworkIntelCommand } from './commands/network-intel.js';
import { registerGrowthCommand } from './commands/growth.js';
import { registerConverseCommand } from './commands/converse.js';
import { registerWalletCommand } from './commands/wallet.js';

export function createProgram(): Command {
  const program = new Command();

  program
    .name('rsnc')
    .description('Resonance Network CLI — interact with the Resonance Reward Agent')
    .version('1.0.0');

  // Register all command groups
  registerAuthCommand(program);
  registerNetworkCommand(program);
  registerBrandCommand(program);
  registerUserCommand(program);
  registerRewardsCommand(program);
  registerPerksCommand(program);
  registerAnalyticsCommand(program);
  registerManageCommand(program);
  registerCommerceCommand(program);
  registerIntelligenceCommand(program);
  registerOnboardCommand(program);
  registerAgentCommand(program);
  registerNetworkIntelCommand(program);
  registerGrowthCommand(program);
  registerConverseCommand(program);
  registerWalletCommand(program);

  return program;
}

// Run when executed directly (not when imported as a module for tests)
const isMain = process.argv[1]?.endsWith('rsnc.js') || process.argv[1]?.endsWith('index.js');
if (isMain) {
  const program = createProgram();
  program.parse();
}
