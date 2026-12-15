import { describe, it, expect } from 'vitest';
import { HUMOR_LANGUAGES, normalizeHumorPreference } from '../lib/humorLanguages';
import { getUnifiedTopics, type SupportedTutorialLanguage } from '../lib/lessons/unifiedTopics';
import { getStructuredRoast, getStructuredSuccess } from '../lib/roasts/matcher';

const PROG_LANGS: SupportedTutorialLanguage[] = [
  'python',
  'javascript',
  'typescript',
  'c',
  'cpp',
  'java',
  'rust',
  'sql',
];

const NEW_REGIONAL_LANGS = ['kannada', 'malayalam', 'telugu', 'hindi'] as const;

describe('Regional Languages (Tamil, Kannada, Malayalam, Telugu, Hindi)', () => {
  it('registers all 6 explanation/humor languages with native and romanized labels', () => {
    expect(HUMOR_LANGUAGES.map((l) => l.id)).toEqual([
      'general',
      'tamil',
      'kannada',
      'malayalam',
      'telugu',
      'hindi',
    ]);
    expect(normalizeHumorPreference('kannada')).toBe('kannada');
    expect(normalizeHumorPreference('malayalam')).toBe('malayalam');
    expect(normalizeHumorPreference('telugu')).toBe('telugu');
    expect(normalizeHumorPreference('hindi')).toBe('hindi');
    expect(normalizeHumorPreference('unknown')).toBe('general');
  });

  it.each(PROG_LANGS)(
    'generates native and romanized explanations, deep dives, and example notes in Kannada, Malayalam, Telugu, and Hindi for %s',
    (progLang) => {
      const topics = getUnifiedTopics(progLang);
      expect(topics.length).toBeGreaterThan(0);
      const sample = topics[0];

      for (const reg of NEW_REGIONAL_LANGS) {
        const content = sample.regionalContent?.[reg];
        expect(content).toBeDefined();
        expect(content!.explanationNative.trim().length).toBeGreaterThan(15);
        expect(content!.explanationRomanized.trim().length).toBeGreaterThan(15);
        expect(content!.extendedNative.trim().length).toBeGreaterThan(20);
        expect(content!.extendedRomanized.trim().length).toBeGreaterThan(20);
        expect(content!.exampleNoteNative.trim().length).toBeGreaterThan(15);
        expect(content!.exampleNoteRomanized.trim().length).toBeGreaterThan(15);
        expect(content!.exampleFunnyNative.trim().length).toBeGreaterThan(10);
        expect(content!.exampleFunnyRomanized.trim().length).toBeGreaterThan(10);
        expect(content!.funnyLine.trim().length).toBeGreaterThan(10);
      }
    }
  );

  it('produces localized bug roasts and success applause for Kannada, Malayalam, Telugu, and Hindi', () => {
    for (const reg of NEW_REGIONAL_LANGS) {
      const roast = getStructuredRoast('javascript', 'ReferenceError: x is not defined', reg);
      const success = getStructuredSuccess('python', reg);
      expect(roast.roast.length).toBeGreaterThan(10);
      expect(success.roast.length).toBeGreaterThan(10);
    }
  });
});
