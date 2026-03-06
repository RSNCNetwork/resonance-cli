/**
 * Output formatters — JSON, Table, and Pretty display modes.
 */

import chalk from 'chalk';
import Table from 'cli-table3';

/**
 * Print data as raw JSON (for piping to jq).
 */
export function printJSON(data: unknown): void {
  console.log(JSON.stringify(data, null, 2));
}

/**
 * Print data as a formatted table (for arrays of objects).
 */
export function printTable(data: Record<string, unknown>[], columns?: string[]): void {
  if (data.length === 0) {
    console.log(chalk.yellow('No data'));
    return;
  }

  const cols = columns || Object.keys(data[0]);
  const table = new Table({
    head: cols.map((c) => chalk.cyan(c)),
    style: { head: [], border: [] },
  });

  for (const row of data) {
    table.push(cols.map((c) => formatValue(row[c])));
  }

  console.log(table.toString());
}

/**
 * Print data as pretty key-value pairs (for single objects).
 */
export function printPretty(data: Record<string, unknown>, title?: string): void {
  if (title) {
    console.log(chalk.bold.white(`\n${title}`));
    console.log(chalk.gray('─'.repeat(title.length)));
  }

  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined) continue;

    if (typeof value === 'object' && !Array.isArray(value)) {
      console.log(chalk.cyan(`  ${key}:`));
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        console.log(`    ${chalk.gray(k)}: ${formatValue(v)}`);
      }
    } else if (Array.isArray(value)) {
      console.log(chalk.cyan(`  ${key}:`));
      if (value.length === 0) {
        console.log(`    ${chalk.gray('(empty)')}`);
      } else if (typeof value[0] === 'object') {
        printTable(value as Record<string, unknown>[]);
      } else {
        for (const item of value) {
          console.log(`    - ${formatValue(item)}`);
        }
      }
    } else {
      console.log(`  ${chalk.cyan(key)}: ${formatValue(value)}`);
    }
  }

  console.log();
}

/**
 * Auto-detect the best output format based on data shape.
 */
export function printAuto(data: unknown, opts: { json?: boolean; title?: string } = {}): void {
  if (opts.json) {
    printJSON(data);
    return;
  }

  if (Array.isArray(data)) {
    if (data.length > 0 && typeof data[0] === 'object') {
      printTable(data as Record<string, unknown>[]);
    } else {
      printJSON(data);
    }
    return;
  }

  if (typeof data === 'object' && data !== null) {
    printPretty(data as Record<string, unknown>, opts.title);
    return;
  }

  console.log(String(data));
}

/**
 * Print an error message.
 */
export function printError(message: string): void {
  console.error(chalk.red(`Error: ${message}`));
}

/**
 * Print a success message.
 */
export function printSuccess(message: string): void {
  console.log(chalk.green(message));
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return chalk.gray('—');
  if (typeof value === 'boolean') return value ? chalk.green('yes') : chalk.red('no');
  if (typeof value === 'number') return chalk.yellow(String(value));
  if (Array.isArray(value)) return value.map(String).join(', ');
  return String(value);
}
