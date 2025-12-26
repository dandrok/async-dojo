/**
 * KATA 10: Advanced Retry Patterns
 *
 * Real-world systems need robust retry logic:
 * - Exponential backoff (wait longer between retries)
 * - Jitter (add randomness to avoid thundering herd)
 * - Max attempts
 * - Different strategies for different error types
 *
 * Your task: Implement each function in 03-retry-patterns.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay } from '../../src/lib/helpers';
import { retryWithBackoff, retryWithJitter, retryOnSpecificErrors, CircuitBreaker } from './03-retry-patterns';

// ============ TESTS (do not modify) ============

describe('Kata 10: Advanced Retry Patterns', () => {
  describe('retryWithBackoff', () => {
    test('should succeed on first try', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        return 'success';
      };

      await expect(retryWithBackoff(fn, 3)).resolves.toBe('success');
      expect(attempts).toBe(1);
    });

    test('should retry with backoff and succeed', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        if (attempts < 3) throw new Error('fail');
        return 'success';
      };

      const start = Date.now();
      await expect(retryWithBackoff(fn, 5)).resolves.toBe('success');
      const elapsed = Date.now() - start;

      expect(attempts).toBe(3);
      // Should wait ~100ms + ~200ms = ~300ms minimum
      expect(elapsed).toBeGreaterThanOrEqual(300);
    });

    test('should throw after max attempts', async () => {
      const fn = async () => {
        throw new Error('always fails');
      };

      await expect(retryWithBackoff(fn, 3)).rejects.toThrow('always fails');
    });
  });

  describe('retryWithJitter', () => {
    test('should add randomness to backoff', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        if (attempts < 3) throw new Error('fail');
        return 'success';
      };

      const start = Date.now();
      await retryWithJitter(fn, 5, 50);
      const elapsed = Date.now() - start;

      expect(attempts).toBe(3);
      // With jitter: 50+random + 100+random = at least 150ms
      expect(elapsed).toBeGreaterThanOrEqual(150);
    });
  });

  describe('retryOnSpecificErrors', () => {
    test('should retry only on retryable errors', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        if (attempts === 1) throw new Error('ECONNREFUSED');
        if (attempts === 2) throw new Error('ENOTFOUND');
        return 'success';
      };

      await expect(retryOnSpecificErrors(fn, 5, ['ECONNREFUSED', 'ENOTFOUND']))
        .resolves.toBe('success');
      expect(attempts).toBe(3);
    });

    test('should fail immediately on non-retryable errors', async () => {
      let attempts = 0;
      const fn = async () => {
        attempts++;
        throw new Error('EBADF'); // not retryable
      };

      await expect(retryOnSpecificErrors(fn, 5, ['ECONNREFUSED']))
        .rejects.toThrow('EBADF');
      expect(attempts).toBe(1);
    });
  });

  describe('CircuitBreaker', () => {
    test('should open circuit after threshold failures', async () => {
      const cb = new CircuitBreaker(2, 1000);

      const failingFn = async () => {
        throw new Error('service down');
      };

      // First failure
      await expect(cb.execute(failingFn)).rejects.toThrow();
      expect(cb.isOpen()).toBe(false);

      // Second failure - opens circuit
      await expect(cb.execute(failingFn)).rejects.toThrow();
      expect(cb.isOpen()).toBe(true);

      // Circuit is open - immediate failure
      await expect(cb.execute(failingFn)).rejects.toThrow('Circuit open');
    });

    test('should close circuit after cooldown', async () => {
      const cb = new CircuitBreaker(2, 100);

      const failingFn = async () => {
        throw new Error('service down');
      };

      // Open the circuit
      await expect(cb.execute(failingFn)).rejects.toThrow();
      await expect(cb.execute(failingFn)).rejects.toThrow();
      expect(cb.isOpen()).toBe(true);

      // Wait for cooldown
      await delay(150);

      // Circuit should be closed now
      expect(cb.isOpen()).toBe(false);
    });

    test('should reset successfully', async () => {
      const cb = new CircuitBreaker(2, 1000);

      const failingFn = async () => {
        throw new Error('service down');
      };

      // Open the circuit
      await expect(cb.execute(failingFn)).rejects.toThrow();
      await expect(cb.execute(failingFn)).rejects.toThrow();

      cb.reset();
      expect(cb.isOpen()).toBe(false);
    });
  });
});
