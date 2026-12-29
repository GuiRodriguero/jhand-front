import { describe, expect, it } from 'vitest';
import { detectLanguage } from './language';

describe('detectLanguage', () => {
  it('picks the first supported language, ignoring the region', () => {
    expect(detectLanguage(['es-AR', 'pt-BR', 'en-US'])).toBe('pt');
  });

  it('falls back to English', () => {
    expect(detectLanguage(['es-AR'])).toBe('en');
  });
});
