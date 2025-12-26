/**
 * KATA 04: Error Handling with .catch()
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

export function safeGetValue(promise: Promise<string>): Promise<string> {
  // TODO: Return "Error: <message>" on rejection, value on resolve
  throw new Error('Not implemented');
}

export function defaultToZero(promise: Promise<number>): Promise<number> {
  // TODO: Return 0 on rejection, the number on resolve
  throw new Error('Not implemented');
}

export function didReject(promise: Promise<unknown>): Promise<boolean> {
  // TODO: Return true if rejects, false if resolves
  throw new Error('Not implemented');
}

export function getWithFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  // TODO: Return fallback on rejection, value on resolve
  throw new Error('Not implemented');
}

export function safeJsonParse(jsonString: string): Promise<unknown | null> {
  // TODO: Wrap JSON.parse in a promise
  // Return null if parsing fails
  throw new Error('Not implemented');
}
