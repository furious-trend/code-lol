// agent-notes: { ctx: "Instant multi-language switcher bar for lessons and arena", deps: ["@/lib/supabase/client"], state: "active", last: "sato@2026-12-20" }
'use client';

import { Suspense } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', monogram: 'JS' },
  { id: 'python', label: 'Python', monogram: 'Py' },
  { id: 'c', label: 'C', monogram: 'CL' },
  { id: 'cpp', label: 'C++', monogram: 'CP' },
  { id: 'java', label: 'Java', monogram: 'Jv' },
] as const;

export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number]['id'];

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

interface LanguageToggleBarProps {
  activeLanguage: string;
  onLanguageChange?: (lang: string) => void;
  className?: string;
}

function LanguageToggleBarInner({ activeLanguage, onLanguageChange, className = '' }: LanguageToggleBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const handleSelect = async (lang: string) => {
    if (lang === activeLanguage) return;

    onLanguageChange?.(lang);

    // 1. Client cookie for Server Components (e.g., /learn)
    setClientLanguageCookie(lang);

    // 2. Local storage for client guest preference
    setClientLanguageStorage(lang);

    // 3. Supabase profile update if authenticated
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.id !== 'local-guest') {
        await supabase.from('profiles').update({ learning_language: lang }).eq('id', user.id);
      }
    } catch {
      // Non-blocking for unauthenticated or local guest users
    }

    // 4. Update URL searchParams
    const params = new URLSearchParams(searchParams ? searchParams.toString() : '');
    params.set('lang', lang);
    params.delete('language');

    // Remove python-specific level ID when switching away from python, or vice versa
    const currentLevel = params.get('level');
    if (lang !== 'python' && currentLevel && currentLevel.startsWith('ch')) {
      params.delete('level');
    } else if (lang === 'python' && currentLevel && /^\d+$/.test(currentLevel)) {
      params.delete('level');
    }

    const query = params.toString();
    const targetUrl = query ? `${pathname}?${query}` : pathname;
    router.push(targetUrl);
    router.refresh();
  };

  return (
    <div
      role="group"
      aria-label="Learning language"
      className={`flex flex-wrap items-center justify-center gap-2 rounded-card border border-line bg-surface p-2.5 ${className}`}
    >
      <span className="mr-1 hidden text-label font-medium text-muted sm:inline-block">Track</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {SUPPORTED_LANGUAGES.map((item) => {
          const isActive = activeLanguage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              type="button"
              aria-pressed={isActive}
              className={`focus-ring inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-control border px-3 py-1.5 text-small font-medium transition-colors sm:min-h-9 ${
                isActive
                  ? 'border-accent-strong/60 bg-accent-soft text-accent-strong'
                  : 'border-transparent text-muted hover:bg-surface-raised hover:text-foreground'
              }`}
            >
              <span className="font-mono text-label" aria-hidden="true">{item.monogram}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LanguageToggleBar(props: LanguageToggleBarProps) {
  return (
    <Suspense
      fallback={
        <div className={`flex flex-wrap items-center justify-center gap-2 rounded-card border border-line bg-surface p-2.5 ${props.className || ''}`}>
          <span className="mr-1 hidden text-label font-medium text-muted sm:inline-block">Track</span>
          <div className="flex flex-wrap items-center gap-1.5 opacity-60">
            {SUPPORTED_LANGUAGES.map((item) => (
              <div key={item.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-small font-medium text-muted">
                <span className="font-mono text-label" aria-hidden="true">{item.monogram}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <LanguageToggleBarInner {...props} />
    </Suspense>
  );
}
