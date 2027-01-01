import assert from 'node:assert/strict';
import test from 'node:test';
import { getAuthErrors } from '../src/lib/auth-validation.ts';

test('invalid credentials return both field messages without throwing', () => {
  assert.deepEqual(getAuthErrors('invalid', 'short'), {
    email: 'Please enter a valid email address',
    password: 'Password must be at least 6 characters',
  });
});

test('sign-in accepts a six-character password without confirmation', () => {
  assert.deepEqual(getAuthErrors('user@example.com', 'abcdef'), {});
});

test('sign-up requires a matching confirmation, including when it is empty', () => {
  for (const confirmation of ['', 'different']) {
    assert.deepEqual(getAuthErrors('user@example.com', 'abcdef', confirmation), {
      confirmPassword: 'Passwords do not match',
    });
  }
  assert.deepEqual(getAuthErrors('user@example.com', 'abcdef', 'abcdef'), {});
});

test('sign-up reports schema errors before checking confirmation', () => {
  assert.deepEqual(getAuthErrors('user@example.com', 'short', 'different'), {
    password: 'Password must be at least 6 characters',
  });
});
