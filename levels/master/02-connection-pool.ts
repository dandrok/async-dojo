/**
 * KATA 12: Connection Pool
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

export class ConnectionPool<T> {
  private resources: T[] = [];
  private inUse = new Set<T>();
  private waiting: Array<(resource: T) => void> = [];

  constructor(
    private factory: () => Promise<T>,
    private maxSize: number
  ) {}

  async acquire(): Promise<T> {
    // TODO: Check for idle resource first
    // TODO: If none and under max, create new
    // TODO: If at max, wait for someone to release
    throw new Error('Not implemented');
  }

  async release(resource: T): Promise<void> {
    // TODO: If someone is waiting, give to them
    // TODO: Otherwise, add to idle resources
    throw new Error('Not implemented');
  }

  get available(): number {
    // TODO: Return count of idle resources
    throw new Error('Not implemented');
  }

  get inUseCount(): number {
    // TODO: Return count of in-use resources
    throw new Error('Not implemented');
  }

  async close(): Promise<void> {
    // TODO: Clear all resources and waiting queue
    throw new Error('Not implemented');
  }
}
