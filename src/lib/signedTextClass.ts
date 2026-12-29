export function signedTextClass(value: number | null | undefined) {
  if (value == null || value === 0) return undefined;
  return value > 0 ? 'text-success-content' : 'text-error-content';
}
