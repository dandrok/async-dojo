/**
 * KATA 11: Async Queue
 *
 * Implement a queue that processes async tasks one at a time.
 * Tasks are added to the queue and processed in order.
 * This is useful for rate limiting, sequential processing, etc.
 *
 * Your task: Implement the AsyncQueue class in 01-async-queue.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay } from '../../src/lib/helpers';
import { AsyncQueue, PriorityQueue } from './01-async-queue';

// ============ TESTS (do not modify) ============

describe('Kata 11: Async Queue', () => {
  describe('AsyncQueue', () => {
    test('should process tasks in order', async () => {
      const queue = new AsyncQueue();
      const results: number[] = [];

      await queue.add(async () => {
        await delay(50);
        results.push(1);
        return 1;
      });

      await queue.add(async () => {
        await delay(10);
        results.push(2);
        return 2;
      });

      await queue.drain();

      expect(results).toEqual([1, 2]);
    });

    test('should process tasks one at a time', async () => {
      const queue = new AsyncQueue();
      let concurrent = 0;
      let maxConcurrent = 0;

      const addTask = async (id: number) => {
        await queue.add(async () => {
          concurrent++;
          maxConcurrent = Math.max(maxConcurrent, concurrent);
          await delay(30);
          concurrent--;
          return id;
        });
      };

      await Promise.all([
        addTask(1),
        addTask(2),
        addTask(3),
        addTask(4),
      ]);

      await queue.drain();

      expect(maxConcurrent).toBe(1);
    });

    test('should return task results', async () => {
      const queue = new AsyncQueue();

      const result1 = queue.add(async () => {
        await delay(20);
        return 'first';
      });

      const result2 = queue.add(async () => {
        await delay(10);
        return 'second';
      });

      await expect(result1).resolves.toBe('first');
      await expect(result2).resolves.toBe('second');
    });

    test('should report size correctly', async () => {
      const queue = new AsyncQueue();

      const task1 = queue.add(async () => {
        await delay(50);
        return 1;
      });

      // Task is running, so size should be 0
      expect(queue.size).toBe(0);

      const task2 = queue.add(async () => {
        return 2;
      });

      const task3 = queue.add(async () => {
        return 3;
      });

      // Two tasks waiting
      expect(queue.size).toBe(2);

      await task1;
      await task2;
      await task3;

      expect(queue.size).toBe(0);
    });

    test('should handle empty queue', async () => {
      const queue = new AsyncQueue();
      await queue.drain();
      expect(queue.size).toBe(0);
    });

    test('should clear pending tasks', async () => {
      const queue = new AsyncQueue();
      const results: number[] = [];

      // Add a slow task
      const task1 = queue.add(async () => {
        await delay(100);
        results.push(1);
        return 1;
      });

      // Add more tasks that will be cleared
      queue.add(async () => {
        results.push(2);
        return 2;
      });

      queue.add(async () => {
        results.push(3);
        return 3;
      });

      await delay(20); // Let first task start
      queue.clear();

      await task1;
      await queue.drain();

      expect(results).toEqual([1]);
      expect(queue.size).toBe(0);
    });
  });

  describe('PriorityQueue', () => {
    test('should process higher priority tasks first', async () => {
      const queue = new PriorityQueue();
      const results: string[] = [];

      // Add low priority tasks first
      const p2 = queue.add(async () => {
        results.push('low');
        return 'low';
      }, 2);

      // Add high priority task
      const p0 = queue.add(async () => {
        results.push('high');
        return 'high';
      }, 0);

      // Add medium priority task
      const p1 = queue.add(async () => {
        results.push('medium');
        return 'medium';
      }, 1);

      await Promise.all([p2, p0, p1]);
      await queue.drain();

      expect(results).toEqual(['high', 'medium', 'low']);
    });

    test('should handle same priority in order', async () => {
      const queue = new PriorityQueue();
      const results: number[] = [];

      await queue.add(async () => { results.push(1); return 1; }, 1);
      await queue.add(async () => { results.push(2); return 2; }, 1);
      await queue.add(async () => { results.push(3); return 3; }, 1);

      await queue.drain();

      expect(results).toEqual([1, 2, 3]);
    });
  });
});
