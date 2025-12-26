/**
 * KATA 08: Promise.allSettled
 *
 * Implement your solutions in this file.
 * Run `bun test --watch` to see your progress in real-time.
 */

export function getSuccessfulValues<T>(promises: Promise<T>[]): Promise<T[]> {
  // TODO: Use Promise.allSettled, filter for fulfilled, map values
  throw new Error('Not implemented');
}

export function getErrorMessages(promises: Promise<unknown>[]): Promise<string[]> {
  // TODO: Use Promise.allSettled, filter for rejected, extract error messages
  throw new Error('Not implemented');
}

export function getSettledSummary<T>(promises: Promise<T>[]): Promise<{
  success: number;
  failed: number;
  values: T[];
}> {
  // TODO: Use Promise.allSettled and return summary
  throw new Error('Not implemented');
}

export async function tryFallbacks<T>(sources: Promise<T>[]): Promise<T | null> {
  // TODO: Wait for all to settle, return first successful value
  throw new Error('Not implemented');
}

export async function processBatchWithErrors<T>(
  items: T[],
  processor: (item: T) => Promise<void>
): Promise<{ successful: T[]; failed: Array<{ item: T; error: unknown }> }> {
  // TODO: Process all items, separate successes from failures
  throw new Error('Not implemented');
}
