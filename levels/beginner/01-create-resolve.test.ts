/**
 * KATA 01: Creating and Resolving Promises
 *
 * Understanding the basics: Promises are objects that represent
 * the eventual completion (or failure) of an async operation.
 *
 * Your task: Implement each function in 01-create-resolve.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import {
  createResolvedPromise,
  helloWorld,
  createUser,
  addAsync,
} from './01-create-resolve';

// ============ TESTS (do not modify) ============

describe('Kata 01: Creating and Resolving Promises', () => {
  describe('createResolvedPromise', () => {
    test('should resolve with a string value', async () => {
      const promise = createResolvedPromise('hello');
      await expect(promise).resolves.toBe('hello');
    });

    test('should resolve with a number value', async () => {
      const promise = createResolvedPromise(42);
      await expect(promise).resolves.toBe(42);
    });

    test('should resolve with an object', async () => {
      const obj = { foo: 'bar' };
      const promise = createResolvedPromise(obj);
      await expect(promise).resolves.toEqual(obj);
    });

    test('should resolve with null', async () => {
      const promise = createResolvedPromise(null);
      await expect(promise).resolves.toBe(null);
    });

    test('should resolve with undefined', async () => {
      const promise = createResolvedPromise(undefined);
      await expect(promise).resolves.toBe(undefined);
    });
  });

  describe('helloWorld', () => {
    test('should resolve to "Hello, World!"', async () => {
      await expect(helloWorld()).resolves.toBe('Hello, World!');
    });
  });

  describe('createUser', () => {
    test('should create a user object with the provided name', async () => {
      const user = await createUser('Alice');
      expect(user).toEqual({ name: 'Alice' });
    });

    test('should work with different names', async () => {
      const user = await createUser('Bob');
      expect(user).toEqual({ name: 'Bob' });
    });
  });

  describe('addAsync', () => {
    test('should add two positive numbers', async () => {
      await expect(addAsync(2, 3)).resolves.toBe(5);
    });

    test('should handle negative numbers', async () => {
      await expect(addAsync(-5, 3)).resolves.toBe(-2);
    });

    test('should handle zero', async () => {
      await expect(addAsync(0, 0)).resolves.toBe(0);
    });
  });
});
