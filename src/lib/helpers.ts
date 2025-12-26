/**
 * Helper utilities for async katas
 * These mock real-world async operations you'll work with
 */

// ============ TIME HELPERS ============

/**
 * Creates a Promise that resolves after a specified delay
 * @param ms - Milliseconds to wait
 * @returns A Promise that resolves after the delay
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Creates a Promise that rejects after a specified delay
 * @param ms - Milliseconds to wait before rejecting
 * @param reason - The rejection reason
 */
export function delayReject(ms: number, reason: unknown = 'Timeout'): Promise<never> {
  return new Promise((_, reject) => setTimeout(() => reject(reason), ms));
}

// ============ MOCK API HELPERS ============

/**
 * Simulates fetching data from an API
 * @param data - The data to "fetch"
 * @param delayMs - Simulated network delay (default: 100ms)
 */
export function fetchFromAPI<T>(data: T, delayMs = 100): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), delayMs));
}

/**
 * Simulates a failing API call
 * @param error - The error to throw
 * @param delayMs - Simulated network delay before failing (default: 100ms)
 */
export function fetchFromAPIFails<T>(error: Error, delayMs = 100): Promise<T> {
  return new Promise((_, reject) => setTimeout(() => reject(error), delayMs));
}

/**
 * Simulates fetching user data from a database
 */
export async function fetchUser(id: number): Promise<{ id: number; name: string; email: string }> {
  await delay(100);
  return { id, name: `User ${id}`, email: `user${id}@example.com` };
}

/**
 * Simulates fetching posts for a user
 */
export async function fetchUserPosts(userId: number): Promise<Array<{ id: number; userId: number; title: string }>> {
  await delay(150);
  return [
    { id: 1, userId, title: `First post by user ${userId}` },
    { id: 2, userId, title: `Second post by user ${userId}` },
  ];
}

/**
 * Simulates fetching comments for a post
 */
export async function fetchPostComments(postId: number): Promise<Array<{ id: number; postId: number; text: string }>> {
  await delay(100);
  return [
    { id: 1, postId, text: `Great post ${postId}!` },
    { id: 2, postId, text: `Very insightful` },
  ];
}

// ============ FLAKY OPERATION HELPERS ============

/**
 * Simulates an unreliable operation that randomly succeeds or fails
 * @param successRate - Probability of success (0-1), default 0.7
 */
export function flakyOperation<T>(value: T, successRate = 0.7): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < successRate ? resolve(value) : reject(new Error('Random failure'));
    }, 50);
  });
}

/**
 * Simulates an operation with a timeout
 */
export function operationWithTimeout<T>(
  operation: Promise<T>,
  timeoutMs: number,
  timeoutError = new Error('Operation timed out')
): Promise<T> {
  return Promise.race([
    operation,
    delayReject(timeoutMs, timeoutError),
  ]);
}

// ============ COUNTER HELPER ============

/**
 * Creates a counter that tracks how many times it's been awaited
 * Useful for testing execution order and timing
 */
export function createCounter(): {
  getCount: () => number;
  incrementAfter: (ms: number) => Promise<void>;
  reset: () => void;
} {
  let count = 0;

  return {
    getCount: () => count,
    incrementAfter: (ms: number) =>
      new Promise<void>((resolve) => setTimeout(() => {
        count++;
        resolve();
      }, ms)),
    reset: () => {
      count = 0;
    },
  };
}

// ============ SEQUENCE TRACKER ============

/**
 * Tracks the order in which async operations complete
 */
export function createSequenceTracker(): {
  getSequence: () => string[];
  track: (name: string, delayMs: number) => Promise<void>;
  reset: () => void;
} {
  const sequence: string[] = [];

  return {
    getSequence: () => [...sequence],
    track: (name: string, delayMs: number) =>
      new Promise<void>((resolve) => setTimeout(() => {
        sequence.push(name);
        resolve();
      }, delayMs)),
    reset: () => {
      sequence.length = 0;
    },
  };
}
