/**
 * KATA 09: Promise.race and Promise.any
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { delay } from '../src/lib/helpers';

export async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T | null> {
  // TODO: Use Promise.race with delayReject for timeout
  throw new Error('Not implemented');
}

export async function firstSuccessful<T>(promises: Promise<T>[]): Promise<T | null> {
  // TODO: Use Promise.any to get first successful result
  throw new Error('Not implemented');
}

export async function fetchFromFirstAvailable<T>(servers: Array<() => Promise<T>>): Promise<T | null> {
  // TODO: Call all servers, return first successful response
  throw new Error('Not implemented');
}

export async function raceWithCache<T>(
  getCached: () => Promise<T | null>,
  fetchFresh: () => Promise<T>
): Promise<T> {
  // TODO: Race cache with fetch, return cached if available
  throw new Error('Not implemented');
}

export async function getFirstResult<T>(promises: Promise<T>[]): Promise<{
  value: T | null;
  reason: unknown;
  settledFirst: 'resolved' | 'rejected';
}> {
  // TODO: Use Promise.race to get first settled result
  throw new Error('Not implemented');
}
