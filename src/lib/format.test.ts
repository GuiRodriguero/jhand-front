import i18n from 'i18next';
import { afterAll, describe, expect, it } from 'vitest';
import { formatDateTime, formatNumber, formatPercentage } from './format';

describe('formatNumber', () => {
  afterAll(async () => {
    await i18n.changeLanguage('en');
  });

  it('uses the English separators by default', () => {
    expect(formatNumber(3995.5, 2)).toBe('3,995.50');
  });

  it('follows the language of the app', async () => {
    await i18n.init({ lng: 'pt', resources: { pt: { translation: {} }, en: { translation: {} } } });
    expect(formatNumber(3995.5, 2)).toBe('3.995,50');
  });
});

describe('formatPercentage', () => {
  it('returns a dash without value', () => {
    expect(formatPercentage(null)).toBe('-');
  });

  it('keeps one decimal', () => {
    expect(formatPercentage(18.25)).toBe('18.3%');
  });
});

describe('formatDateTime', () => {
  it('returns a dash without value', () => {
    expect(formatDateTime(null)).toBe('-');
  });
});
