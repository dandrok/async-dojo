/**
 * KATA 08: Promise.allSettled
 *
 * Promise.all() fails fast if any promise rejects.
 * Promise.allSettled() waits for ALL promises to settle (resolve OR reject)
 * and returns results for each.
 *
 * Use allSettled when you want to handle all results, even partial failures.
 *
 * Your task: Implement each function in 01-all-settled.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay, flakyOperation } from '../../src/lib/helpers';
import {
  getSuccessfulValues,
  getErrorMessages,
  getSettledSummary,
  tryFallbacks,
  processBatchWithErrors,
} from './01-all-settled';

// ============ TESTS (do not modify) ============

describe('Kata 08: Promise.allSettled', () => {
  describe('getSuccessfulValues', () => {
    test('should get only successful values', async () => {
      const promises = [
        Promise.resolve(1),
        Promise.reject(new Error('fail')),
        Promise.resolve(3),
      ];
      await expect(getSuccessfulValues(promises)).resolves.toEqual([1, 3]);
    });

    test('should handle all failures', async () => {
      const promises = [
        Promise.reject(new Error('fail1')),
        Promise.reject(new Error('fail2')),
      ];
      await expect(getSuccessfulValues(promises)).resolves.toEqual([]);
    });

    test('should handle all successes', async () => {
      const promises = [
        Promise.resolve('a'),
        Promise.resolve('b'),
        Promise.resolve('c'),
      ];
      await expect(getSuccessfulValues(promises)).resolves.toEqual(['a', 'b', 'c']);
    });
  });

  describe('getErrorMessages', () => {
    test('should extract error messages', async () => {
      const promises = [
        Promise.reject(new Error('error 1')),
        Promise.resolve('success'),
        Promise.reject(new Error('error 2')),
      ];
      const errors = await getErrorMessages(promises);
      expect(errors).toEqual(['error 1', 'error 2']);
    });
  });

  describe('getSettledSummary', () => {
    test('should count successes and failures', async () => {
      const promises = [
        Promise.resolve(1),
        Promise.reject(new Error('fail')),
        Promise.resolve(2),
        Promise.reject(new Error('fail2')),
      ];
      const summary = await getSettledSummary(promises);
      expect(summary).toEqual({
        success: 2,
        failed: 2,
        values: [1, 2],
      });
    });
  });

  describe('tryFallbacks', () => {
    test('should return first successful result', async () => {
      const sources = [
        Promise.reject(new Error('fail1')),
        Promise.reject(new Error('fail2')),
        Promise.resolve('success'),
        Promise.resolve('unused'),
      ];
      await expect(tryFallbacks(sources)).resolves.toBe('success');
    });

    test('should return null if all fail', async () => {
      const sources = [
        Promise.reject(new Error('fail1')),
        Promise.reject(new Error('fail2')),
      ];
      await expect(tryFallbacks(sources)).resolves.toBe(null);
    });
  });

  describe('processBatchWithErrors', () => {
    test('should process all and separate successes from failures', async () => {
      const items = [1, 2, 3, 4];
      const processor = async (n: number) => {
        await delay(10);
        if (n % 2 === 0) throw new Error(`Even number: ${n}`);
      };

      const result = await processBatchWithErrors(items, processor);

      expect(result.successful).toEqual([1, 3]);
      expect(result.failed).toHaveLength(2);
      expect(result.failed[0]?.item).toBe(2);
      expect(result.failed[1]?.item).toBe(4);
    });
  });
});
