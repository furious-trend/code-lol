// agent-notes: { ctx: "Immersive three-step onboarding wizard for username, humor style and learning language", deps: ["@/lib/supabase/client", "@/components/Bugsy", "@/lib/humorLanguages", "@/lib/languages"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, type KeyboardEvent } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, AlertCircle, CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { Bugsy } from '@/components/Bugsy';
import { Wordmark } from '@/components/ui/Wordmark';
import { HUMOR_LANGUAGES } from '@/lib/humorLanguages';
import { LANGUAGE_LIST } from '@/lib/languages';
import type { HumorPreference } from '@/lib/python/types';
import { buttonClasses } from '@/components/ui/Button';

const HUMOR_TITLES: Record<HumorPreference, string> = {
  general: 'General Meme Sense',
  tamil: 'Tamil Comedy Sense',
  kannada: 'Kannada Comedy Sense',
  malayalam: 'Malayalam Comedy Sense',
  telugu: 'Telugu Comedy Sense',
  hindi: 'Hindi Comedy Sense',
};

const HUMOR_SUBTITLES: Record<HumorPreference, string> = {
  general: 'Global dev memes and tech humor',
  tamil: 'Kollywood and local references',
  kannada: 'Sandalwood and local references',
  malayalam: 'Mollywood and local references',
  telugu: 'Tollywood and local references',
  hindi: 'Bollywood and local references',
};

const LANGUAGE_SUBTITLES: Record<string, string> = {
  javascript: 'The language of the web. Build interactive sites.',
  typescript: 'Typed JavaScript for larger apps.',
  python: 'Great for beginners, data science, and AI.',
  c: 'Low-level memory and systems programming.',
  cpp: 'Games, performance, and systems.',
  java: 'Enterprise backends and Android.',
  rust: 'Memory safety without garbage collection.',
  sql: 'Query and shape relational databases.',
};

// Deterministic confetti particles for celebratory animation
const CONFETTI_PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * 2 * Math.PI;
  const distance = 120 + (i % 6) * 35;
  const colors = ['bg-accent', 'bg-accent-strong', 'bg-success', 'bg-warning'];
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    scale: 0.8 + (i % 4) * 0.3,
    rotate: (i * 45) % 360,
    color: colors[i % colors.length],
  };
});

const INPUT_CLASSES =
  'focus-ring w-full rounded-control border border-line bg-background px-3.5 py-3 pr-10 text-body text-foreground placeholder:text-faint transition-colors hover:border-line-strong';

const LANGUAGE_IDS = LANGUAGE_LIST.map((lang) => lang.id);
const HUMOR_IDS = HUMOR_LANGUAGES.map((lang) => lang.id);

function handleRadioKeyDown<T extends string>(
  event: KeyboardEvent<HTMLButtonElement>,
  ids: readonly T[],
  current: T | null,
  onSelect: (id: T) => void,
) {
  const currentIndex = current === null ? 0 : ids.indexOf(current);
  if (currentIndex === -1) return;
  let nextIndex = currentIndex;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % ids.length;
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + ids.length) % ids.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = ids.length - 1;
  } else {
    return;
  }
  event.preventDefault();
  onSelect(ids[nextIndex]);
  const group = event.currentTarget.parentElement;
  group?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextIndex]?.focus();
}

export default function Onboarding() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 State
  const [username, setUsername] = useState('');
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [isUsernameAvailable, setIsUsernameAvailable] = useState<boolean | null>(null);

  // Step 2 State
  const [humorPref, setHumorPref] = useState<HumorPreference | null>(null);

  // Step 3 State
  const [langPref, setLangPref] = useState<string | null>(null);

  // General State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  // Check username availability
  const checkUsernameUniqueness = async (name: string): Promise<boolean> => {
    const trimmed = name.trim();
    if (!trimmed) {
      setIsUsernameAvailable(null);
      return false;
    }

    setCheckingUsername(true);
    setError('');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { data, error: queryError } = await supabase
        .from('profiles')
        .select('id, display_name')
        .ilike('display_name', trimmed)
        .limit(1);

      if (queryError) {
        console.error('Error checking username:', queryError);
        setError("We couldn't check that username. Try again in a moment.");
        setCheckingUsername(false);
        return false;
      }

      // If matches another user's profile
      const isTaken = data && data.length > 0 && (!user || data[0].id !== user.id);
      const available = !isTaken;
      setIsUsernameAvailable(available);

      if (!available) {
        setError('That username is already taken — try another');
      }

      setCheckingUsername(false);
      return available;
    } catch (err: unknown) {
      console.error('Check username error:', err);
      setCheckingUsername(false);
      setError("We couldn't check that username. Try again in a moment.");
      return false;
    }
  };

  const handleStep1Next = async () => {
    const trimmed = username.trim();
    if (!trimmed) {
      setError('Please enter a username');
      return;
    }

    const available = await checkUsernameUniqueness(trimmed);
    if (!available) {
      return;
    }

    setError('');
    setStep(2);
  };

  const handleStep2Next = () => {
    if (!humorPref) {
      setError('Please select a vibe');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleStep3Finish = async () => {
    if (!langPref) {
      setError('Please select a language');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        setError("We couldn't find your account. Sign in again and retry.");
        setLoading(false);
        return;
      }

      // Final Supabase update saving all onboarding information
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          display_name: username.trim(),
          humor_preference: humorPref,
          learning_language: langPref,
          onboarding_complete: true,
        }, { onConflict: 'id' });

      if (profileError) {
        if (profileError.code === '23505') {
          setError('That username was just taken, try another');
          setStep(1);
        } else {
          console.error('Onboarding save failed:', profileError);
          setError("We couldn't save your setup. Try again in a moment.");
        }
        setLoading(false);
      } else {
        setLoading(false);
        setSuccess(true);
        setTimeout(() => {
          router.refresh();
          router.push('/');
        }, 1500);
      }
    } catch (err: unknown) {
      console.error('Onboarding error:', err);
      setError("We couldn't save your setup. Try again in a moment.");
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setError('');
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const stepTitle =
    step === 1 ? 'Choose username' : step === 2 ? 'Pick your vibe' : 'Choose your language';
  const stepDescription =
    step === 1
      ? 'This is how other coders will see you in arenas'
      : step === 2
        ? 'Choose the humor style that fits you best'
        : 'What language do you want to master first?';

  return (
    <div className="relative flex min-h-dvh items-start justify-center overflow-hidden bg-background px-4 pb-10 pt-10 text-foreground sm:items-center sm:py-8">
      <div className="relative w-full max-w-lg">
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-small font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Wordmark href="/" size="sm" />
        </div>
        <div className="rounded-panel border border-line bg-surface p-5 shadow-card sm:p-8">
        {/* Header: Bugsy inside the flow + progress */}
        <div className="mb-6 flex items-start gap-3">
          <div className="shrink-0">
            <Bugsy mood={success ? 'laughing' : step === 2 ? 'happy' : 'idle'} size={52} />
          </div>
          <div className="min-w-0 flex-1 pt-1">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="font-mono text-label font-medium text-muted">Step {step} of 3</span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === step ? 'w-8 bg-accent' : i < step ? 'w-4 bg-success' : 'w-4 bg-line'
                    }`}
                  />
                ))}
              </div>
            </div>
            <h1 className="font-display text-title font-bold text-foreground">{stepTitle}</h1>
            <p className="mt-1 text-small text-muted">{stepDescription}</p>
          </div>
        </div>

        {/* Inline Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-control border border-danger/40 bg-danger/10 p-3 text-small font-medium text-danger"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Step Wizard Content */}
        <div className="min-h-[220px]">
          {step === 1 && (
            <div className="space-y-4 pt-2">
              <div>
                <label htmlFor="onboarding-username" className="mb-1.5 block text-label font-medium text-muted">
                  Username
                </label>
                <div className="relative">
                  <input
                    id="onboarding-username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setIsUsernameAvailable(null);
                      setError('');
                    }}
                    onBlur={() => {
                      if (username.trim()) {
                        checkUsernameUniqueness(username);
                      }
                    }}
                    required
                    className={INPUT_CLASSES}
                  />
                  <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center" aria-hidden="true">
                    {checkingUsername ? (
                      <Loader2 size={18} className="animate-spin text-accent-strong" />
                    ) : isUsernameAvailable === true ? (
                      <CheckCircle2 size={18} className="text-success" />
                    ) : isUsernameAvailable === false ? (
                      <XCircle size={18} className="text-danger" />
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div role="radiogroup" aria-label="Humor style" className="space-y-3 pt-1">
              {HUMOR_LANGUAGES.map((lang, index) => {
                const active = humorPref === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    tabIndex={active || (humorPref === null && index === 0) ? 0 : -1}
                    onKeyDown={(event) =>
                      handleRadioKeyDown(event, HUMOR_IDS, humorPref, (id) => {
                        setHumorPref(id);
                        setError('');
                      })
                    }
                    onClick={() => {
                      setHumorPref(lang.id);
                      setError('');
                    }}
                    className={`focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-control border p-4 text-left transition-colors ${
                      active
                        ? 'border-accent-strong/60 bg-accent-soft'
                        : 'border-line bg-background hover:border-line-strong hover:bg-surface-raised'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className={`text-body font-semibold ${active ? 'text-accent-strong' : 'text-foreground'}`}>
                        {HUMOR_TITLES[lang.id]}
                      </div>
                      <div className="text-small text-muted">{HUMOR_SUBTITLES[lang.id]}</div>
                    </div>
                    {active && (
                      <span className="h-4 w-4 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div
              role="radiogroup"
              aria-label="Primary learning language"
              className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2"
            >
              {LANGUAGE_LIST.map((lang, index) => {
                const active = langPref === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    tabIndex={active || (langPref === null && index === 0) ? 0 : -1}
                    onKeyDown={(event) =>
                      handleRadioKeyDown(event, LANGUAGE_IDS, langPref, (id) => {
                        setLangPref(id);
                        setError('');
                      })
                    }
                    onClick={() => {
                      setLangPref(lang.id);
                      setError('');
                    }}
                    className={`focus-ring flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-control border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-accent-strong/60 bg-accent-soft'
                        : 'border-line bg-background hover:border-line-strong hover:bg-surface-raised'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className={`text-body font-semibold ${active ? 'text-accent-strong' : 'text-foreground'}`}>
                        {lang.label}
                      </div>
                      <div className="text-small text-muted">
                        {LANGUAGE_SUBTITLES[lang.id] || 'Start learning this language.'}
                      </div>
                    </div>
                    {active && (
                      <span className="h-4 w-4 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="flex items-center gap-3 border-t border-line pt-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1 || loading}
            className={buttonClasses({ variant: 'secondary', className: 'px-5' })}
          >
            Back
          </button>

          <button
            type="button"
            onClick={step === 1 ? handleStep1Next : step === 2 ? handleStep2Next : handleStep3Finish}
            disabled={loading || checkingUsername}
            className={buttonClasses({ variant: 'primary', className: 'flex-1' })}
          >
            {loading || checkingUsername ? (
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            ) : success ? (
              <>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Ready!</span>
              </>
            ) : (
              <span>{step === 3 ? 'Finish' : 'Next'}</span>
            )}
          </button>
        </div>

        {/* Celebratory particles on success */}
        {success && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-panel">
            {CONFETTI_PARTICLES.map((p) => (
              <span
                key={p.id}
                className={`absolute h-3 w-3 rounded-sm ${p.color}`}
                style={{ transform: `translate(${p.x * 0.35}px, ${p.y * 0.35}px) scale(${p.scale}) rotate(${p.rotate}deg)` }}
                aria-hidden="true"
              />
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
