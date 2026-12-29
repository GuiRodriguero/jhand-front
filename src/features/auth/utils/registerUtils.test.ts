import { AxiosError, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { passwordErrorKey, registerErrorKey } from './registerUtils';

describe('passwordErrorKey', () => {
  it('accepts a valid confirmed password', () => {
    expect(passwordErrorKey('a'.repeat(12), 'a'.repeat(12))).toBeNull();
  });

  it('rejects a short password', () => {
    expect(passwordErrorKey('a'.repeat(11), 'a'.repeat(11))).toBe('auth.register.passwordTooShort');
  });

  it('measures the maximum length in bytes, not characters', () => {
    expect(passwordErrorKey('ã'.repeat(37), 'ã'.repeat(37))).toBe('auth.register.passwordTooLong');
  });

  it('rejects a different confirmation', () => {
    expect(passwordErrorKey('a'.repeat(12), 'b'.repeat(12))).toBe('auth.register.passwordMismatch');
  });
});

describe('registerErrorKey', () => {
  it.each([
    [422, 'auth.register.emailTaken'],
    [400, 'auth.register.invalidData'],
    [500, 'auth.register.unexpectedError'],
  ])('maps the status %i to %s', (status, key) => {
    const error = new AxiosError('Failed', undefined, undefined, undefined, { status } as AxiosResponse);

    expect(registerErrorKey(error)).toBe(key);
  });
});
