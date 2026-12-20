export const ROAST_LANGUAGES = [
  'Tamil (Tanglish)',
  'Telugu (Tenglish)',
  'Hindi (Hinglish)',
  'Kannada (Kanglish)',
  'Malayalam (Manglish)',
  'English',
] as const;

export type RoastLanguage = (typeof ROAST_LANGUAGES)[number];

export const DEFAULT_ROAST_LANGUAGE: RoastLanguage = 'Tamil (Tanglish)';
export const ROAST_LANG_STORAGE_KEY = 'codelol_roast_lang';

export function normalizeRoastLanguage(value: unknown): RoastLanguage {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if ((ROAST_LANGUAGES as readonly string[]).includes(trimmed)) {
      return trimmed as RoastLanguage;
    }
    const lower = trimmed.toLowerCase();
    if (lower.includes('tamil') || lower.includes('tanglish')) return 'Tamil (Tanglish)';
    if (lower.includes('telugu') || lower.includes('tenglish')) return 'Telugu (Tenglish)';
    if (lower.includes('hindi') || lower.includes('hinglish')) return 'Hindi (Hinglish)';
    if (lower.includes('kannada') || lower.includes('kanglish')) return 'Kannada (Kanglish)';
    if (lower.includes('malayalam') || lower.includes('manglish')) return 'Malayalam (Manglish)';
    if (lower.includes('english') || lower === 'general') return 'English';
  }
  return DEFAULT_ROAST_LANGUAGE;
}
