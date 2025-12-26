/**
 * KATA 11: Async Queue
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { delay } from '../src/lib/helpers';

export class AsyncQueue {
  private queue: Array<() => Promise<unknown>> = [];
  private running = false;

  async add<T>(task: () => Promise<T>): Promise<T> {
    // TODO: Add task to queue and start processing if not running
    // TODO: Return a promise that resolves when the task completes
    throw new Error('Not implemented');
  }

  private async process(): Promise<void> {
    // TODO: Process tasks from queue one at a time
    throw new Error('Not implemented');
  }

  get size(): number {
    // TODO: Return number of tasks waiting in queue
    throw new Error('Not implemented');
  }

  get isProcessing(): boolean {
    // TODO: Return true if queue is currently running
    throw new Error('Not implemented');
  }

  async drain(): Promise<void> {
    // TODO: Wait for all tasks to complete
    throw new Error('Not implemented');
  }

  clear(): void {
    // TODO: Clear all pending tasks
    throw new Error('Not implemented');
  }
}

export class PriorityQueue {
  // TODO: Implement priority queue
  // Tasks should be processed by priority (lower number = higher priority)
  async add<T>(task: () => Promise<T>, priority: number): Promise<T> {
    throw new Error('Not implemented');
  }

  get size(): number {
    throw new Error('Not implemented');
  }

  async drain(): Promise<void> {
    throw new Error('Not implemented');
  }
}
