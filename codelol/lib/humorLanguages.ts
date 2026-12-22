import type { HumorPreference } from './python/types';

export type RegionalLanguage = Exclude<HumorPreference, 'general'>;

export interface HumorLanguageOption {
  id: HumorPreference;
  label: string;
  nativeLabel: string;
  romanizedLabel: string | null;
  roastHeader: string;
  shortBadge: string;
}

export const HUMOR_LANGUAGES: readonly HumorLanguageOption[] = [
  {
    id: 'general',
    label: 'English',
    nativeLabel: 'English',
    romanizedLabel: null,
    roastHeader: "Bugsy's Funny Note",
    shortBadge: 'EN',
  },
  {
    id: 'tamil',
    label: 'Tamil',
    nativeLabel: 'தமிழ் (Tamil)',
    romanizedLabel: 'Tanglish',
    roastHeader: 'CodeLOL Tamil Roast',
    shortBadge: 'TA',
  },
  {
    id: 'kannada',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ (Kannada)',
    romanizedLabel: 'Kanglish',
    roastHeader: 'CodeLOL Kannada Roast',
    shortBadge: 'KN',
  },
  {
    id: 'malayalam',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം (Malayalam)',
    romanizedLabel: 'Manglish',
    roastHeader: 'CodeLOL Malayalam Roast',
    shortBadge: 'ML',
  },
  {
    id: 'telugu',
    label: 'Telugu',
    nativeLabel: 'తెలుగు (Telugu)',
    romanizedLabel: 'Tenglish',
    roastHeader: 'CodeLOL Telugu Roast',
    shortBadge: 'TE',
  },
  {
    id: 'hindi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी (Hindi)',
    romanizedLabel: 'Hinglish',
    roastHeader: 'CodeLOL Hindi Roast',
    shortBadge: 'HI',
  },
] as const;

const VALID_HUMOR_SET = new Set<string>(HUMOR_LANGUAGES.map((l) => l.id));

export function normalizeHumorPreference(value?: string | null): HumorPreference {
  if (!value) return 'general';
  const trimmed = value.trim();
  if (VALID_HUMOR_SET.has(trimmed)) {
    return trimmed as HumorPreference;
  }
  const lower = trimmed.toLowerCase();
  if (lower.includes('tamil') || lower.includes('tanglish')) return 'tamil';
  if (lower.includes('telugu') || lower.includes('tenglish')) return 'telugu';
  if (lower.includes('hindi') || lower.includes('hinglish')) return 'hindi';
  if (lower.includes('kannada') || lower.includes('kanglish')) return 'kannada';
  if (lower.includes('malayalam') || lower.includes('manglish')) return 'malayalam';
  return 'general';
}

export function getHumorLanguageMeta(pref: HumorPreference): HumorLanguageOption {
  return HUMOR_LANGUAGES.find((l) => l.id === pref) || HUMOR_LANGUAGES[0];
}
