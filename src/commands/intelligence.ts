/**
 * rsnc intel persona|recommendations|perk-intel|perk-audience|brand-audience
 */

import { Command } from 'commander';
import { authGet, get } from '../lib/client.js';
import { printAuto, printError } from '../lib/output.js';

export function registerIntelligenceCommand(program: Command): void {
  const intel = program.command('intel').description('Intelligence and user insights');

  intel
    .command('persona')
    .description('Get user persona (auth required)')
    .argument('<userId>', 'User identifier')
    .option('--json', 'Output as JSON')
    .action(async (userId, opts) => {
      try {
        const data = await authGet(`/api/v1/intelligence/users/${encodeURIComponent(userId)}/persona`);
        printAuto(data, { json: opts.json, title: 'User Persona' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  intel
    .command('recommendations')
    .description('Get user recommendations (auth required)')
    .argument('<userId>', 'User identifier')
    .option('--limit <n>', 'Max results')
    .option('--json', 'Output as JSON')
    .action(async (userId, opts) => {
      try {
        const data = await authGet(
          `/api/v1/intelligence/users/${encodeURIComponent(userId)}/recommendations`,
          { limit: opts.limit },
        );
        printAuto(data, { json: opts.json, title: 'Recommendations' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  intel
    .command('perk-intel')
    .description('Get perk intelligence for a brand')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/intelligence/brands/${encodeURIComponent(brandId)}/perks`);
        printAuto(data, { json: opts.json, title: 'Perk Intelligence' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  intel
    .command('perk-audience')
    .description('Get perk audience analysis')
    .argument('<brandId>', 'Brand identifier')
    .argument('<collectionId>', 'Perk collection identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, collectionId, opts) => {
      try {
        const data = await get(
          `/api/v1/intelligence/brands/${encodeURIComponent(brandId)}/perks/${encodeURIComponent(collectionId)}/audience`,
        );
        printAuto(data, { json: opts.json, title: 'Perk Audience' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });

  intel
    .command('brand-audience')
    .description('Get brand audience analysis')
    .argument('<brandId>', 'Brand identifier')
    .option('--json', 'Output as JSON')
    .action(async (brandId, opts) => {
      try {
        const data = await get(`/api/v1/intelligence/brands/${encodeURIComponent(brandId)}/audience`);
        printAuto(data, { json: opts.json, title: 'Brand Audience' });
      } catch (e) {
        printError((e as Error).message);
        process.exitCode = 1;
      }
    });
}
