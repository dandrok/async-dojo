/**
 * KATA 12: Connection Pool
 *
 * Implement a pool of reusable async resources (like database connections).
 * The pool should:
 * - Maintain a maximum number of resources
 * - Reuse idle resources when available
 * - Create new resources up to max when needed
 * - Wait if all resources are in use
 *
 * Your task: Implement the ConnectionPool class in 02-connection-pool.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import { delay } from '../../src/lib/helpers';
import { ConnectionPool } from './02-connection-pool';

// ============ TESTS (do not modify) ============

describe('Kata 12: Connection Pool', () => {
  test('should create new resource when pool is empty', async () => {
    let created = 0;
    const pool = new ConnectionPool(
      async () => {
        created++;
        await delay(10);
        return { id: created };
      },
      3
    );

    const conn = await pool.acquire();

    expect(created).toBe(1);
    expect(conn).toEqual({ id: 1 });

    await pool.close();
  });

  test('should reuse idle resources', async () => {
    const pool = new ConnectionPool(
      async () => {
        await delay(10);
        return { id: Math.random() };
      },
      3
    );

    const conn1 = await pool.acquire();
    const conn1Id = conn1.id;
    await pool.release(conn1);

    const conn2 = await pool.acquire();

    expect(conn2.id).toBe(conn1Id);

    await pool.close();
  });

  test('should not exceed max size', async () => {
    let created = 0;
    const pool = new ConnectionPool(
      async () => {
        created++;
        return { id: created };
      },
      2
    );

    const conn1 = await pool.acquire();
    const conn2 = await pool.acquire();

    // Create a third acquisition that will wait
    const conn3Promise = pool.acquire();

    await delay(20); // Let everything process

    expect(created).toBe(2); // Should not create third yet

    await pool.release(conn1);
    const conn3 = await conn3Promise;

    expect(created).toBe(2); // Still only 2 created
    expect(conn3).toBe(conn1); // Reused the first connection

    await pool.close();
  });

  test('should track available and in-use count', async () => {
    const pool = new ConnectionPool(
      async () => ({ id: 1 }),
      3
    );

    expect(pool.available).toBe(0);
    expect(pool.inUseCount).toBe(0);

    const conn1 = await pool.acquire();

    expect(pool.available).toBe(0);
    expect(pool.inUseCount).toBe(1);

    await pool.release(conn1);

    expect(pool.available).toBe(1);
    expect(pool.inUseCount).toBe(0);

    await pool.close();
  });

  test('should handle concurrent acquisitions', async () => {
    let created = 0;
    const pool = new ConnectionPool(
      async () => {
        created++;
        await delay(10);
        return { id: created };
      },
      2
    );

    // Acquire 2 connections
    const conn1 = await pool.acquire();
    const conn2 = await pool.acquire();

    expect(pool.inUseCount).toBe(2);

    // Try to acquire 3 more (will wait)
    const results = await Promise.all([
      pool.acquire().then(c => ({ id: c.id, waited: true })),
      pool.acquire().then(c => ({ id: c.id, waited: true })),
      pool.acquire().then(c => ({ id: c.id, waited: true })),
    ]);

    // All should eventually succeed
    expect(results).toHaveLength(3);

    await pool.close();
  });

  test('should close all resources', async () => {
    let created = 0;
    const pool = new ConnectionPool(
      async () => {
        created++;
        return { id: created };
      },
      3
    );

    await pool.acquire();
    await pool.acquire();
    await pool.acquire();

    expect(created).toBe(3);

    await pool.close();

    expect(pool.available).toBe(0);
    expect(pool.inUseCount).toBe(0);
  });
});
