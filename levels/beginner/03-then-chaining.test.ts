/**
 * KATA 03: Promise Chaining with .then()
 *
 * .then() allows you to transform values and chain async operations.
 * Each .then() receives the previous promise's resolved value.
 *
 * Your task: Implement each function in 03-then-chaining.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay, fetchUser, fetchUserPosts } from '../../src/lib/helpers';
import {
  doubleValue,
  transformValue,
  toUpperCaseAsync,
  formatShout,
  delayThenReturn,
  fetchUserPostCount,
} from './03-then-chaining';

// ============ TESTS (do not modify) ============

describe('Kata 03: Promise Chaining with .then()', () => {
  describe('doubleValue', () => {
    test('should double a positive number', async () => {
      await expect(doubleValue(5)).resolves.toBe(10);
    });

    test('should double a negative number', async () => {
      await expect(doubleValue(-3)).resolves.toBe(-6);
    });

    test('should handle zero', async () => {
      await expect(doubleValue(0)).resolves.toBe(0);
    });
  });

  describe('transformValue', () => {
    test('should apply all transformations in order', async () => {
      await expect(transformValue(4)).resolves.toBe(54);
    });

    test('should work with different values', async () => {
      await expect(transformValue(10)).resolves.toBe(90);
    });
  });

  describe('toUpperCaseAsync', () => {
    test('should convert to uppercase', async () => {
      await expect(toUpperCaseAsync('hello')).resolves.toBe('HELLO');
    });

    test('should handle already uppercase', async () => {
      await expect(toUpperCaseAsync('WORLD')).resolves.toBe('WORLD');
    });

    test('should handle mixed case', async () => {
      await expect(toUpperCaseAsync('HeLLo WoRLd')).resolves.toBe('HELLO WORLD');
    });
  });

  describe('formatShout', () => {
    test('should trim, uppercase, and add exclamation', async () => {
      await expect(formatShout('  hello  ')).resolves.toBe('HELLO!');
    });

    test('should handle multiple words', async () => {
      await expect(formatShout('  good morning  ')).resolves.toBe('GOOD MORNING!');
    });
  });

  describe('delayThenReturn', () => {
    test('should delay then return the value', async () => {
      const start = Date.now();
      const result = await delayThenReturn('done', 100);
      const elapsed = Date.now() - start;

      expect(result).toBe('done');
      expect(elapsed).toBeGreaterThanOrEqual(100);
    });
  });

  describe('fetchUserPostCount', () => {
    test('should fetch user posts and return count', async () => {
      const count = await fetchUserPostCount(1);
      expect(count).toBe(2);
    });
  });
});
