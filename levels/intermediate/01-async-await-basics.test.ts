/**
 * KATA 05: async/await Basics
 *
 * async/await is syntactic sugar over Promises that makes async code
 * look and behave more like synchronous code.
 *
 * An async function ALWAYS returns a Promise.
 * await pauses execution until a Promise settles.
 *
 * Your task: Implement each function in 01-async-await-basics.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay, fetchUser, fetchUserPosts } from '../../src/lib/helpers';
import {
  waitAndSayDone,
  getUserName,
  getUserPostCount,
  waitSequence,
  isGreaterThanTen,
  fetchUserEmail,
} from './01-async-await-basics';

// ============ TESTS (do not modify) ============

describe('Kata 05: async/await Basics', () => {
  describe('waitAndSayDone', () => {
    test('should wait and return "done"', async () => {
      const start = Date.now();
      const result = await waitAndSayDone(100);
      const elapsed = Date.now() - start;

      expect(result).toBe('done');
      expect(elapsed).toBeGreaterThanOrEqual(100);
    });
  });

  describe('getUserName', () => {
    test('should fetch and return user name', async () => {
      const name = await getUserName(1);
      expect(name).toBe('User 1');
    });

    test('should work with different user IDs', async () => {
      const name = await getUserName(42);
      expect(name).toBe('User 42');
    });
  });

  describe('getUserPostCount', () => {
    test('should fetch user and posts, return count', async () => {
      const count = await getUserPostCount(1);
      expect(count).toBe(2);
    });
  });

  describe('waitSequence', () => {
    test('should wait for all delays in sequence', async () => {
      const start = Date.now();
      const total = await waitSequence(50, 50, 50);
      const elapsed = Date.now() - start;

      expect(total).toBe(150);
      expect(elapsed).toBeGreaterThanOrEqual(150);
    });

    test('should handle empty array', async () => {
      await expect(waitSequence()).resolves.toBe(0);
    });

    test('should handle single delay', async () => {
      const total = await waitSequence(100);
      expect(total).toBe(100);
    });
  });

  describe('isGreaterThanTen', () => {
    test('should return true for values greater than 10', async () => {
      await expect(isGreaterThanTen(15)).resolves.toBe(true);
    });

    test('should return false for 10', async () => {
      await expect(isGreaterThanTen(10)).resolves.toBe(false);
    });

    test('should return false for values less than 10', async () => {
      await expect(isGreaterThanTen(5)).resolves.toBe(false);
    });
  });

  describe('fetchUserEmail', () => {
    test('should fetch and return user email', async () => {
      const email = await fetchUserEmail(1);
      expect(email).toBe('user1@example.com');
    });
  });
});
