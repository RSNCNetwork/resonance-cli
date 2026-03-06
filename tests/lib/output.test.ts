import { describe, it, expect, vi, beforeEach } from 'vitest';
import { printJSON, printTable, printPretty, printAuto, printError, printSuccess } from '../../src/lib/output.js';

describe('output', () => {
  let consoleSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  describe('printJSON', () => {
    it('prints JSON to stdout', () => {
      printJSON({ key: 'value' });
      expect(consoleSpy).toHaveBeenCalledWith(JSON.stringify({ key: 'value' }, null, 2));
    });

    it('handles arrays', () => {
      printJSON([1, 2, 3]);
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('printTable', () => {
    it('prints table for array of objects', () => {
      printTable([{ name: 'Nike', points: 100 }]);
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('prints message for empty array', () => {
      printTable([]);
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('respects column filter', () => {
      printTable([{ name: 'Nike', points: 100, hidden: true }], ['name', 'points']);
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('printPretty', () => {
    it('prints key-value pairs', () => {
      printPretty({ name: 'Nike', points: 100 });
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('prints with title', () => {
      printPretty({ name: 'Nike' }, 'Brand Info');
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('handles nested objects', () => {
      printPretty({ brand: { name: 'Nike', active: true } });
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('handles arrays', () => {
      printPretty({ tags: ['sports', 'fashion'] });
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('handles empty arrays', () => {
      printPretty({ tags: [] });
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('handles null/undefined values', () => {
      printPretty({ name: null, age: undefined } as unknown as Record<string, unknown>);
      // Should not crash
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('printAuto', () => {
    it('uses JSON mode when --json flag is set', () => {
      printAuto({ name: 'test' }, { json: true });
      expect(consoleSpy).toHaveBeenCalledWith(JSON.stringify({ name: 'test' }, null, 2));
    });

    it('uses table for arrays of objects', () => {
      printAuto([{ name: 'a' }, { name: 'b' }]);
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('uses pretty for single objects', () => {
      printAuto({ name: 'test' }, { title: 'Test' });
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('handles string data', () => {
      printAuto('hello');
      expect(consoleSpy).toHaveBeenCalledWith('hello');
    });

    it('handles simple arrays', () => {
      printAuto([1, 2, 3]);
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('printError', () => {
    it('prints to stderr', () => {
      printError('Something went wrong');
      expect(consoleErrorSpy).toHaveBeenCalled();
    });
  });

  describe('printSuccess', () => {
    it('prints to stdout', () => {
      printSuccess('Done!');
      expect(consoleSpy).toHaveBeenCalled();
    });
  });
});
