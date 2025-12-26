/**
 * KATA 09: Promise.race and Promise.any
 *
 * Promise.race: Returns whatever settles first (resolve OR reject)
 * Promise.any: Returns first successful resolution, ignores failures
 *
 * These are useful for timeouts, caching, racing multiple sources.
 *
 * Your task: Implement each function in 02-race-any.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay } from '../../src/lib/helpers';
import {
  withTimeout,
  firstSuccessful,
  fetchFromFirstAvailable,
  raceWithCache,
  getFirstResult,
} from './02-race-any';

// ============ TESTS (do not modify) ============

describe('Kata 09: Promise.race and Promise.any', () => {
  describe('withTimeout', () => {
    test('should return value before timeout', async () => {
      const fast = Promise.resolve('done');
      await expect(withTimeout(fast, 100)).resolves.toBe('done');
    });

    test('should return null on timeout', async () => {
      const slow = new Promise((resolve) => setTimeout(() => resolve('done'), 200));
      await expect(withTimeout(slow, 50)).resolves.toBe(null);
    });

    test('should handle rejected promises before timeout', async () => {
      const error = Promise.reject(new Error('failed'));
      await expect(withTimeout(error, 100)).resolves.toBe(null);
    });
  });

  describe('firstSuccessful', () => {
    test('should return first successful promise', async () => {
      const promises = [
        delay(50).then(() => Promise.reject(new Error('fail1'))),
        delay(10).then(() => Promise.resolve('first')),
        delay(30).then(() => Promise.resolve('second')),
      ];
      await expect(firstSuccessful(promises)).resolves.toBe('first');
    });

    test('should return null if all reject', async () => {
      const promises = [
        Promise.reject(new Error('fail1')),
        Promise.reject(new Error('fail2')),
      ];
      await expect(firstSuccessful(promises)).resolves.toBe(null);
    });
  });

  describe('fetchFromFirstAvailable', () => {
    test('should fetch from first available server', async () => {
      const servers = [
        async () => { await delay(50); throw new Error('server1 down'); },
        async () => { await delay(20); return 'data from server 2'; },
        async () => { await delay(100); return 'data from server 3'; },
      ];
      await expect(fetchFromFirstAvailable(servers)).resolves.toBe('data from server 2');
    });

    test('should return null if all servers fail', async () => {
      const servers = [
        async () => { throw new Error('server1 down'); },
        async () => { throw new Error('server2 down'); },
      ];
      await expect(fetchFromFirstAvailable(servers)).resolves.toBe(null);
    });
  });

  describe('raceWithCache', () => {
    test('should return cached value if available', async () => {
      const getCached = async () => 'cached';
      const fetchFresh = async () => { await delay(100); return 'fresh'; };
      await expect(raceWithCache(getCached, fetchFresh)).resolves.toBe('cached');
    });

    test('should fetch fresh if cache misses', async () => {
      const getCached = async () => null;
      const fetchFresh = async () => 'fresh';
      await expect(raceWithCache(getCached, fetchFresh)).resolves.toBe('fresh');
    });

    test('should race cache and fetch', async () => {
      const getCached = async () => { await delay(100); return 'cached'; };
      const fetchFresh = async () => 'fresh';
      await expect(raceWithCache(getCached, fetchFresh)).resolves.toBe('fresh');
    });
  });

  describe('getFirstResult', () => {
    test('should return first resolved promise', async () => {
      const promises = [
        delay(30).then(() => Promise.resolve('slow')),
        delay(10).then(() => Promise.resolve('fast')),
      ];
      const result = await getFirstResult(promises);
      expect(result.settledFirst).toBe('resolved');
      expect(result.value).toBe('fast');
    });

    test('should return first rejected promise', async () => {
      const promises = [
        delay(30).then(() => Promise.reject(new Error('slow error'))),
        delay(10).then(() => Promise.reject(new Error('fast error'))),
      ];
      const result = await getFirstResult(promises);
      expect(result.settledFirst).toBe('rejected');
      expect(result.reason).toBeInstanceOf(Error);
    });
  });
});
