/**
 * KATA 05: async/await Basics
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

import { delay, fetchUser, fetchUserPosts } from '../src/lib/helpers';

export async function waitAndSayDone(ms: number): Promise<string> {
  // TODO: Use await with delay(), then return "done"
  throw new Error('Not implemented');
}

export async function getUserName(userId: number): Promise<string> {
  // TODO: Use await to fetch the user, then return the name
  throw new Error('Not implemented');
}

export async function getUserPostCount(userId: number): Promise<number> {
  // TODO: Fetch user, then fetch posts, return count
  throw new Error('Not implemented');
}

export async function waitSequence(...delays: number[]): Promise<number> {
  // TODO: Wait for each delay in sequence, sum them up
  throw new Error('Not implemented');
}

export async function isGreaterThanTen(value: number): Promise<boolean> {
  // TODO: Return whether value > 10
  throw new Error('Not implemented');
}

export async function fetchUserEmail(userId: number): Promise<string> {
  // TODO: Fetch user and return email
  throw new Error('Not implemented');
}
