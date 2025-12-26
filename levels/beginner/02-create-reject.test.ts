/**
 * KATA 02: Creating and Rejecting Promises
 *
 * Promises can also be rejected when something goes wrong.
 * Understanding rejection is crucial for error handling.
 *
 * Your task: Implement each function in 02-create-reject.ts to make the tests pass.
 */

import { describe, test, expect } from 'bun:test';
import {
  createRejectedPromise,
  rejectWithTypeError,
  rejectIfNegative,
  checkAccess,
} from './02-create-reject';

// ============ TESTS (do not modify) ============

describe('Kata 02: Creating and Rejecting Promises', () => {
  describe('createRejectedPromise', () => {
    test('should reject with the provided error', async () => {
      const error = new Error('Something went wrong');
      const promise = createRejectedPromise(error);
      await expect(promise).rejects.toThrow('Something went wrong');
    });

    test('should reject with a custom error message', async () => {
      const promise = createRejectedPromise(new Error('Custom error'));
      await expect(promise).rejects.toThrow('Custom error');
    });
  });

  describe('rejectWithTypeError', () => {
    test('should reject with a TypeError', async () => {
      const promise = rejectWithTypeError('Invalid type');
      await expect(promise).rejects.toThrow(TypeError);
    });

    test('should include the error message', async () => {
      const promise = rejectWithTypeError('Bad type');
      await expect(promise).rejects.toThrow('Bad type');
    });
  });

  describe('rejectIfNegative', () => {
    test('should resolve positive numbers', async () => {
      await expect(rejectIfNegative(5)).resolves.toBe(5);
    });

    test('should resolve zero', async () => {
      await expect(rejectIfNegative(0)).resolves.toBe(0);
    });

    test('should reject negative numbers', async () => {
      await expect(rejectIfNegative(-1)).rejects.toThrow('Negative value');
    });

    test('should reject with the negative value in message', async () => {
      await expect(rejectIfNegative(-42)).rejects.toThrow('-42');
    });
  });

  describe('checkAccess', () => {
    test('should grant access to admin', async () => {
      await expect(checkAccess('admin')).resolves.toEqual({ accessGranted: true });
    });

    test('should deny access to user', async () => {
      await expect(checkAccess('user')).rejects.toThrow('Access denied');
    });

    test('should deny access to guest', async () => {
      await expect(checkAccess('guest')).rejects.toThrow('Access denied');
    });
  });
});
