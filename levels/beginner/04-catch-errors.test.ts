/**
 * KATA 04: Error Handling with .catch()
 *
 * .catch() handles rejected promises. It's the error handling counterpart to .then()
 *
 * Your task: Implement each function in 04-catch-errors.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import {
  safeGetValue,
  defaultToZero,
  didReject,
  getWithFallback,
  safeJsonParse,
} from './04-catch-errors';

// ============ TESTS (do not modify) ============

describe('Kata 04: Error Handling with .catch()', () => {
  describe('safeGetValue', () => {
    test('should return the value when promise resolves', async () => {
      const promise = Promise.resolve('success');
      await expect(safeGetValue(promise)).resolves.toBe('success');
    });

    test('should return error message when promise rejects', async () => {
      const promise = Promise.reject(new Error('failed'));
      await expect(safeGetValue(promise)).resolves.toBe('Error: failed');
    });
  });

  describe('defaultToZero', () => {
    test('should return the number when promise resolves', async () => {
      const promise = Promise.resolve(42);
      await expect(defaultToZero(promise)).resolves.toBe(42);
    });

    test('should return 0 when promise rejects', async () => {
      const promise = Promise.reject(new Error('oops'));
      await expect(defaultToZero(promise)).resolves.toBe(0);
    });
  });

  describe('didReject', () => {
    test('should return false when promise resolves', async () => {
      const promise = Promise.resolve('value');
      await expect(didReject(promise)).resolves.toBe(false);
    });

    test('should return true when promise rejects', async () => {
      const promise = Promise.reject(new Error('error'));
      await expect(didReject(promise)).resolves.toBe(true);
    });
  });

  describe('getWithFallback', () => {
    test('should return the value when promise resolves', async () => {
      const promise = Promise.resolve('actual');
      await expect(getWithFallback(promise, 'fallback')).resolves.toBe('actual');
    });

    test('should return fallback when promise rejects', async () => {
      const promise = Promise.reject(new Error('error'));
      await expect(getWithFallback(promise, 'fallback')).resolves.toBe('fallback');
    });
  });

  describe('safeJsonParse', () => {
    test('should parse valid JSON', async () => {
      await expect(safeJsonParse('{"name":"Alice"}')).resolves.toEqual({ name: 'Alice' });
    });

    test('should parse array', async () => {
      await expect(safeJsonParse('[1,2,3]')).resolves.toEqual([1, 2, 3]);
    });

    test('should return null for invalid JSON', async () => {
      await expect(safeJsonParse('{invalid}')).resolves.toBe(null);
    });

    test('should return null for empty string', async () => {
      await expect(safeJsonParse('')).resolves.toBe(null);
    });
  });
});
