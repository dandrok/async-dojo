/**
 * KATA 06: Error Handling with try/catch
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { fetchFromAPI, fetchFromAPIFails, delayReject } from '../../src/lib/helpers';

export async function safeFetch<T>(promise: Promise<T>): Promise<T | null> {
  // TODO: Use try/catch to return data or null
  throw new Error('Not implemented');
}

export async function jsonOrError(jsonString: string): Promise<unknown | string> {
  // TODO: Try JSON.parse, return result or error message
  throw new Error('Not implemented');
}

export async function fetchWithTimeout<T>(promise: Promise<T>): Promise<T | 'timeout'> {
  // TODO: Use Promise.race with delayReject for timeout
  throw new Error('Not implemented');
}

export async function retryThreeTimes<T>(fn: () => Promise<T>): Promise<T | null> {
  // TODO: Try up to 3 times, return result or null
  throw new Error('Not implemented');
}

export async function fetchWithFallback<T>(
  primary: Promise<T>,
  fallback: Promise<T>
): Promise<T> {
  // TODO: Try primary, catch error and try fallback
  throw new Error('Not implemented');
}
