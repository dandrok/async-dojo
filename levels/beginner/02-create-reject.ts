/**
 * KATA 02: Creating and Rejecting Promises
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

export function createRejectedPromise(error: Error): Promise<never> {
  // TODO: Return a Promise that rejects with the provided error
  throw new Error('Not implemented');
}

export function rejectWithTypeError(message: string): Promise<never> {
  // TODO: Return a Promise that rejects with a TypeError containing the message
  throw new Error('Not implemented');
}

export function rejectIfNegative(value: number): Promise<number> {
  // TODO: If value is negative, reject with "Negative value: <value>"
  // TODO: Otherwise, resolve with the value
  throw new Error('Not implemented');
}

export function checkAccess(role: string): Promise<{ accessGranted: boolean }> {
  // TODO: If role is "admin", resolve with { accessGranted: true }
  // TODO: Otherwise, reject with "Access denied"
  throw new Error('Not implemented');
}
