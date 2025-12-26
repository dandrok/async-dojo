/**
 * KATA 06: Error Handling with try/catch
 *
 * With async/await, you use try/catch blocks instead of .catch()
 * This makes error handling look more like synchronous code.
 *
 * Your task: Implement each function in 02-try-catch-errors.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { fetchFromAPI, fetchFromAPIFails } from '../../src/lib/helpers';
import {
  safeFetch,
  jsonOrError,
  fetchWithTimeout,
  retryThreeTimes,
  fetchWithFallback,
} from './02-try-catch-errors';

// ============ TESTS (do not modify) ============

describe('Kata 06: Error Handling with try/catch', () => {
  describe('safeFetch', () => {
    test('should return data when fetch succeeds', async () => {
      const promise = fetchFromAPI('success');
      await expect(safeFetch(promise)).resolves.toBe('success');
    });

    test('should return null when fetch fails', async () => {
      const promise = fetchFromAPIFails(new Error('failed'));
      await expect(safeFetch(promise)).resolves.toBe(null);
    });
  });

  describe('jsonOrError', () => {
    test('should return parsed JSON for valid input', async () => {
      const result = await jsonOrError('{"name":"Alice"}');
      expect(result).toEqual({ name: 'Alice' });
    });

    test('should return error message for invalid JSON', async () => {
      const result = await jsonOrError('{invalid}');
      expect(typeof result).toBe('string');
      expect(result).toContain('Unexpected');
    });
  });

  describe('fetchWithTimeout', () => {
    test('should return data before timeout', async () => {
      const promise = fetchFromAPI('fast', 50);
      await expect(fetchWithTimeout(promise)).resolves.toBe('fast');
    });

    test('should return "timeout" when slow', async () => {
      const slowPromise = new Promise((resolve) => setTimeout(() => resolve('slow'), 200));
      await expect(fetchWithTimeout(slowPromise)).resolves.toBe('timeout');
    });
  });

  describe('retryThreeTimes', () => {
    test('should succeed on first try', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        return fetchFromAPI('success');
      };

      await expect(retryThreeTimes(fn)).resolves.toBe('success');
      expect(attempts).toBe(1);
    });

    test('should retry and eventually succeed', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        if (attempts < 3) throw new Error('not yet');
        return fetchFromAPI('success');
      };

      await expect(retryThreeTimes(fn)).resolves.toBe('success');
      expect(attempts).toBe(3);
    });

    test('should return null after 3 failures', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        throw new Error('always fails');
      };

      await expect(retryThreeTimes(fn)).resolves.toBe(null);
      expect(attempts).toBe(3);
    });
  });

  describe('fetchWithFallback', () => {
    test('should use primary when it succeeds', async () => {
      const primary = fetchFromAPI('primary');
      const fallback = fetchFromAPI('fallback');
      await expect(fetchWithFallback(primary, fallback)).resolves.toBe('primary');
    });

    test('should use fallback when primary fails', async () => {
      const primary = fetchFromAPIFails(new Error('failed'));
      const fallback = fetchFromAPI('fallback');
      await expect(fetchWithFallback(primary, fallback)).resolves.toBe('fallback');
    });

    test('should fail when both fail', async () => {
      const primary = fetchFromAPIFails(new Error('primary failed'));
      const fallback = fetchFromAPIFails(new Error('fallback failed'));
      await expect(fetchWithFallback(primary, fallback)).rejects.toThrow('fallback failed');
    });
  });
});
