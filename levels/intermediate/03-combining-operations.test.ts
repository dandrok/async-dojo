/**
 * KATA 07: Combining Async Operations
 *
 * Often you need to coordinate multiple async operations:
 * - Run them in parallel (for speed)
 * - Run them in sequence (for order)
 * - Combine their results
 *
 * Your task: Implement each function in 03-combining-operations.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay, fetchUser, fetchUserPosts } from '../../src/lib/helpers';
import {
  fetchMultipleUserNames,
  fetchMultipleUsers,
  fetchUsersSequentially,
  rateLimit,
  asyncMap,
  asyncFilter,
} from './03-combining-operations';

// ============ TESTS (do not modify) ============

describe('Kata 07: Combining Async Operations', () => {
  describe('fetchMultipleUserNames', () => {
    test('should fetch multiple users in parallel', async () => {
      const start = Date.now();
      const names = await fetchMultipleUserNames([1, 2, 3]);
      const elapsed = Date.now() - start;

      expect(names).toEqual(['User 1', 'User 2', 'User 3']);
      // Parallel should be ~100ms total, not ~300ms
      expect(elapsed).toBeLessThan(200);
    });
  });

  describe('fetchMultipleUsers', () => {
    test('should fetch all users in parallel', async () => {
      const users = await fetchMultipleUsers([1, 2]);
      expect(users).toHaveLength(2);
      expect(users[0].id).toBe(1);
      expect(users[1].id).toBe(2);
    });
  });

  describe('fetchUsersSequentially', () => {
    test('should fetch users one at a time', async () => {
      const start = Date.now();
      const names = await fetchUsersSequentially([1, 2, 3]);
      const elapsed = Date.now() - start;

      expect(names).toEqual(['User 1', 'User 2', 'User 3']);
      // Sequential should be ~300ms
      expect(elapsed).toBeGreaterThanOrEqual(300);
    });
  });

  describe('rateLimit', () => {
    test('should process with concurrency limit', async () => {
      const items = [1, 2, 3, 4, 5];
      const results = await rateLimit(items, async (n) => {
        await delay(50);
        return n * 2;
      }, 2);

      expect(results).toEqual([2, 4, 6, 8, 10]);
    });

    test('should handle concurrency of 1 (sequential)', async () => {
      const items = [1, 2, 3];
      const start = Date.now();
      const results = await rateLimit(items, async (n) => {
        await delay(50);
        return n;
      }, 1);
      const elapsed = Date.now() - start;

      expect(results).toEqual([1, 2, 3]);
      expect(elapsed).toBeGreaterThanOrEqual(150);
    });
  });

  describe('asyncMap', () => {
    test('should map items through async function', async () => {
      const result = await asyncMap([1, 2, 3], async (n) => {
        await delay(10);
        return n * 2;
      });
      expect(result).toEqual([2, 4, 6]);
    });

    test('should preserve order', async () => {
      const result = await asyncMap([3, 1, 2], async (n) => {
        const delayTime = (3 - n) * 10; // reverse delays
        await delay(delayTime);
        return n;
      });
      expect(result).toEqual([3, 1, 2]); // original order preserved
    });
  });

  describe('asyncFilter', () => {
    test('should filter items using async predicate', async () => {
      const result = await asyncFilter([1, 2, 3, 4, 5], async (n) => {
        await delay(10);
        return n % 2 === 0;
      });
      expect(result).toEqual([2, 4]);
    });

    test('should keep original order', async () => {
      const result = await asyncFilter([5, 2, 8, 1, 6], async (n) => n > 3);
      expect(result).toEqual([5, 8, 6]);
    });
  });
});
