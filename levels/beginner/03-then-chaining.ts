/**
 * KATA 03: Promise Chaining with .then()
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { delay, fetchUser, fetchUserPosts } from '../../src/lib/helpers';

export function doubleValue(value: number): Promise<number> {
  // TODO: Use .then() to double the value
  throw new Error('Not implemented');
}

export function transformValue(value: number): Promise<number> {
  // TODO: Chain .then() calls to: double → add 10 → multiply by 3
  throw new Error('Not implemented');
}

export function toUpperCaseAsync(text: string): Promise<string> {
  // TODO: Use .then() to convert text to uppercase
  throw new Error('Not implemented');
}

export function formatShout(text: string): Promise<string> {
  // TODO: Chain: trim → uppercase → add '!'
  throw new Error('Not implemented');
}

export function delayThenReturn<T>(value: T, ms: number): Promise<T> {
  // TODO: Use .then() to wait for delay(ms), then return value
  throw new Error('Not implemented');
}

export function fetchUserPostCount(userId: number): Promise<number> {
  // TODO: Chain fetchUser and fetchUserPosts using .then()
  // Return the count of posts
  throw new Error('Not implemented');
}
