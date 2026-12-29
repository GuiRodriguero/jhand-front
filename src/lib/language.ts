const SUPPORTED_LANGUAGES = ['pt', 'en'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export function detectLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const language = SUPPORTED_LANGUAGES.find((supported) => tag.toLowerCase().split('-')[0] === supported);
    if (language) return language;
  }
  return 'en';
}
