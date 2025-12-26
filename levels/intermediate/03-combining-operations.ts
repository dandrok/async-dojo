/**
 * KATA 07: Combining Async Operations
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { delay, fetchUser } from '../../src/lib/helpers';

export async function fetchMultipleUserNames(userIds: number[]): Promise<string[]> {
  // TODO: Fetch all users in parallel using Promise.all
  throw new Error('Not implemented');
}

export async function fetchMultipleUsers(userIds: number[]): Promise<Array<{ id: number; name: string; email: string }>> {
  // TODO: Fetch all users in parallel
  throw new Error('Not implemented');
}

export async function fetchUsersSequentially(userIds: number[]): Promise<string[]> {
  // TODO: Fetch users one at a time using for...of
  throw new Error('Not implemented');
}

export async function rateLimit<T, R>(
  items: T[],
  fn: (item: T) => Promise<R>,
  concurrency: number
): Promise<R[]> {
  // TODO: Implement rate limiting
  // Start up to 'concurrency' operations at once
  // When one finishes, start the next
  throw new Error('Not implemented');
}

export async function asyncMap<T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> {
  // TODO: Map items through async function in parallel
  throw new Error('Not implemented');
}

export async function asyncFilter<T>(items: T[], predicate: (item: T) => Promise<boolean>): Promise<T[]> {
  // TODO: Filter items using async predicate
  throw new Error('Not implemented');
}
