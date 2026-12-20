// agent-notes: { ctx: "Global language dropdown switcher with cookie, profile and query sync", deps: ["@/lib/supabase/client"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function setClientLanguageCookie(lang: string) {
  if (typeof document !== 'undefined') {
    document.cookie = `learning_language=${lang}; path=/; max-age=31536000; SameSite=Lax`;
  }
}

function setClientLanguageStorage(lang: string) {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('guest_lang', lang);
  }
}

const LANGUAGE_OPTIONS = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'python', label: 'Python' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
  { id: 'rust', label: 'Rust' },
  { id: 'sql', label: 'SQL' },
] as const;

export function LanguageSwitcher() {
  const [activeLang, setActiveLang] = useState<string>('javascript');
  const supabase = createClient();

  useEffect(() => {
    async function loadLang() {
      const searchParams = new URLSearchParams(window.location.search);
      const queryLang = searchParams.get('lang') || searchParams.get('language');
      if (queryLang && LANGUAGE_OPTIONS.some((l) => l.id === queryLang)) {
        setActiveLang(queryLang);
        return;
      }

      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user && user.id !== 'local-guest') {
          const { data } = await supabase
            .from('profiles')
            .select('learning_language')
            .eq('id', user.id)
            .single();
          if (data?.learning_language) {
            setActiveLang(data.learning_language);
            return;
          }
        }
      } catch {
        // Fall back to local storage
      }

      const cookieMatch = document.cookie.match(/(?:^|; )learning_language=([^;]+)/);
      if (cookieMatch && cookieMatch[1] && LANGUAGE_OPTIONS.some((l) => l.id === cookieMatch[1])) {
        setActiveLang(cookieMatch[1]);
        return;
      }

      const stored = localStorage.getItem('guest_lang');
      if (stored) {
        setActiveLang(stored);
        return;
      }

      const path = window.location.pathname;
      if (
        path === '/learn' ||
        path === '/lessons' ||
        path.startsWith('/lessons/') ||
        path === '/practice' ||
        path === '/problems' ||
        path.startsWith('/problems/')
      ) {
        setActiveLang('python');
      }
    }
    loadLang();
  }, [supabase]);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    setActiveLang(newLang);

    // 1. Synchronize cookie for Server Components
    setClientLanguageCookie(newLang);

    // 2. Local storage for client guest preference
    setClientLanguageStorage(newLang);

    // 3. Supabase profile update if authenticated
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.id !== 'local-guest') {
        await supabase.from('profiles').update({ learning_language: newLang }).eq('id', user.id);
      }
    } catch {
      // Non-blocking
    }

    // 4. Update URL with searchParams
    const url = new URL(window.location.href);
    url.searchParams.set('lang', newLang);
    url.searchParams.delete('language');

    // Clean incompatible level params between python and multi-lang
    const currentLevel = url.searchParams.get('level');
    if (newLang !== 'python' && currentLevel && currentLevel.startsWith('ch')) {
      url.searchParams.delete('level');
    } else if (newLang === 'python' && currentLevel && /^\d+$/.test(currentLevel)) {
      url.searchParams.delete('level');
    }

    window.location.href = url.toString();
  };

  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <Globe size={15} className="hidden shrink-0 text-muted md:block" aria-hidden="true" />
      <label htmlFor="global-language-switcher" className="sr-only">
        Select programming language
      </label>
      <select
        id="global-language-switcher"
        value={activeLang}
        onChange={handleChange}
        aria-label="Select programming language"
        className="focus-ring min-h-11 max-w-[108px] cursor-pointer truncate rounded-control border border-line bg-surface px-2 py-1.5 text-small font-medium text-foreground transition-colors hover:border-line-strong sm:max-w-none"
      >
        {LANGUAGE_OPTIONS.map((lang) => (
          <option key={lang.id} value={lang.id}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
