import i18n from 'i18next';

function currentLocale() {
  return (i18n.language ?? '').startsWith('pt') ? 'pt-BR' : 'en-US';
}

export function signOf(value: number) {
  return value > 0 ? '+' : value < 0 ? '-' : '';
}

export function formatNumber(value: number, minimumFractionDigits = 0, maximumFractionDigits = minimumFractionDigits) {
  return value.toLocaleString(currentLocale(), { minimumFractionDigits, maximumFractionDigits });
}

export function formatDollars(value: number) {
  return `$${formatNumber(value, 2)}`;
}

export function formatPercentage(value: number | null) {
  if (value == null) return '-';
  return `${formatNumber(value, 1)}%`;
}

export function formatDateTime(value: string | null) {
  if (!value) return '-';
  return new Date(value).toLocaleString(currentLocale(), { dateStyle: 'short', timeStyle: 'short' });
}

export function formatLongDate(value: Date) {
  return value.toLocaleDateString(currentLocale(), { dateStyle: 'long' });
}

export function formatShortMonth(value: Date) {
  return value.toLocaleDateString(currentLocale(), { month: 'short' });
}

export function formatShortWeekday(value: Date) {
  return value.toLocaleDateString(currentLocale(), { weekday: 'short' });
}

export function formatTime(value: string) {
  return new Date(value).toLocaleTimeString(currentLocale(), { hour: '2-digit', minute: '2-digit' });
}
