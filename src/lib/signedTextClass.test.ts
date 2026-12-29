import { describe, expect, it } from 'vitest';
import { signedTextClass } from './signedTextClass';

describe('signedTextClass', () => {
  it.each([
    [1, 'text-success-content'],
    [-1, 'text-error-content'],
    [0, undefined],
    [null, undefined],
  ])('maps %s to %s', (value, expected) => {
    expect(signedTextClass(value)).toBe(expected);
  });
});
