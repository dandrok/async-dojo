/**
 * KATA 13: Async Coordination Patterns
 *
 * Implement common async coordination patterns:
 * - Semaphore: Limit concurrent access to a resource
 * - Barrier: Wait for multiple tasks to reach a point before continuing
 * - AsyncLock: Ensure only one task runs critical section at a time
 *
 * Your task: Implement the classes in 03-coordination.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay } from '../../src/lib/helpers';
import { Semaphore, Barrier, AsyncLock, CountdownLatch } from './03-coordination';

// ============ TESTS (do not modify) ============

describe('Kata 13: Async Coordination Patterns', () => {
  describe('Semaphore', () => {
    test('should limit concurrent operations', async () => {
      const sem = new Semaphore(2);
      let concurrent = 0;
      let maxConcurrent = 0;

      const tasks = Array.from({ length: 5 }, (_, i) =>
        sem.run(async () => {
          concurrent++;
          maxConcurrent = Math.max(maxConcurrent, concurrent);
          await delay(50);
          concurrent--;
          return i;
        })
      );

      await Promise.all(tasks);

      expect(maxConcurrent).toBe(2);
    });

    test('should acquire and release permits', async () => {
      const sem = new Semaphore(2);

      await sem.acquire();
      await sem.acquire();

      expect(sem.available).toBe(0);

      let released = false;
      const acquirePromise = sem.acquire().then(() => {
        released = true;
      });

      await delay(20);
      expect(released).toBe(false);

      await sem.release();
      await delay(10);
      expect(released).toBe(true);

      await sem.release();
    });
  });

  describe('Barrier', () => {
    test('should wait for all parties', async () => {
      const barrier = new Barrier(3);
      const results: number[] = [];

      const task = async (id: number, delayMs: number) => {
        await delay(delayMs);
        results.push(id);
        await barrier.wait();
        results.push(id + 100);
      };

      await Promise.all([
        task(1, 50),
        task(2, 10),
        task(3, 30),
      ]);

      expect(results).toEqual([2, 3, 1, 101, 102, 103]);
    });

    test('should be reusable after reset', async () => {
      const barrier = new Barrier(2);

      await Promise.all([barrier.wait(), barrier.wait()]);

      barrier.reset();

      await Promise.all([barrier.wait(), barrier.wait()]);
    });
  });

  describe('AsyncLock', () => {
    test('should only allow one holder at a time', async () => {
      const lock = new AsyncLock();
      let concurrent = 0;
      let maxConcurrent = 0;

      const tasks = Array.from({ length: 5 }, () =>
        lock.run(async () => {
          concurrent++;
          maxConcurrent = Math.max(maxConcurrent, concurrent);
          await delay(30);
          concurrent--;
        })
      );

      await Promise.all(tasks);

      expect(maxConcurrent).toBe(1);
    });

    test('should queue waiting tasks', async () => {
      const lock = new AsyncLock();
      const order: number[] = [];

      const task = async (id: number, delayMs: number) => {
        await lock.run(async () => {
          order.push(id);
          await delay(delayMs);
        });
      };

      await Promise.all([
        task(1, 50),
        task(2, 20),
        task(3, 10),
      ]);

      expect(order).toEqual([1, 2, 3]);
    });

    test('should track locked state', async () => {
      const lock = new AsyncLock();

      expect(lock.isLocked).toBe(false);

      await lock.acquire();

      expect(lock.isLocked).toBe(true);

      await lock.release();

      expect(lock.isLocked).toBe(false);
    });
  });

  describe('CountdownLatch', () => {
    test('should wait for countdown to zero', async () => {
      const latch = new CountdownLatch(3);
      let completed = false;

      // Start waiting
      const waitPromise = latch.await().then(() => {
        completed = true;
      });

      await delay(30);
      expect(completed).toBe(false);
      expect(latch.remaining).toBe(3);

      await latch.countDown();
      expect(latch.remaining).toBe(2);

      await latch.countDown();
      expect(latch.remaining).toBe(1);

      expect(completed).toBe(false);

      await latch.countDown();
      await waitPromise;

      expect(completed).toBe(true);
      expect(latch.remaining).toBe(0);
    });

    test('should handle multiple waiters', async () => {
      const latch = new CountdownLatch(2);
      const results: number[] = [];

      const waiters = Array.from({ length: 5 }, (_, i) =>
        latch.await().then(() => results.push(i))
      );

      await delay(20);
      expect(results).toHaveLength(0);

      await latch.countDown();
      await latch.countDown();

      await Promise.all(waiters);

      expect(results).toHaveLength(5);
    });
  });
});
