import { isAxiosError } from 'axios';

export const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_BYTES = 72;

export function passwordErrorKey(password: string, confirmation: string) {
  if (password.length < MIN_PASSWORD_LENGTH) return 'auth.register.passwordTooShort';
  if (new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES) return 'auth.register.passwordTooLong';
  if (password !== confirmation) return 'auth.register.passwordMismatch';
  return null;
}

export function registerErrorKey(error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 422) return 'auth.register.emailTaken';
  if (status === 400) return 'auth.register.invalidData';
  return 'auth.register.unexpectedError';
}
