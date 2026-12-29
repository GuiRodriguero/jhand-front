import { AxiosError, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { confirmationErrorKey, passwordErrorKey, registerErrorKey } from './registerUtils';

describe('passwordErrorKey', () => {
  it('accepts a valid password', () => {
    expect(passwordErrorKey('a'.repeat(12))).toBeNull();
  });

  it('rejects a short password', () => {
    expect(passwordErrorKey('a'.repeat(11))).toBe('auth.register.passwordTooShort');
  });

  it('measures the maximum length in bytes, not characters', () => {
    expect(passwordErrorKey('ã'.repeat(37))).toBe('auth.register.passwordTooLong');
  });
});

describe('confirmationErrorKey', () => {
  it('accepts a confirmation equal to the password', () => {
    expect(confirmationErrorKey('secret', 'secret')).toBeNull();
  });

  it('rejects a different confirmation', () => {
    expect(confirmationErrorKey('secret', 'other')).toBe('auth.register.passwordMismatch');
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
