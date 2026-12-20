// agent-notes: { ctx: "Settings workspace with profile, humor, learning language and audio prefs saved to Supabase/local storage", deps: ["@/lib/supabase/client", "lodash.debounce", "@/lib/humorLanguages", "@/components/ui/PageShell"], state: "active", last: "sato@2026-12-20" }
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Volume2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import debounce from "lodash.debounce";
import { HUMOR_LANGUAGES, normalizeHumorPreference } from "@/lib/humorLanguages";
import type { HumorPreference } from "@/lib/python/types";
import { PageShell } from "@/components/ui/PageShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { buttonClasses } from "@/components/ui/Button";

type HumorPref = HumorPreference;

type Toast = { type: 'success' | 'error'; msg: string } | null;

interface ProfileData {
  display_name?: string | null;
  humor_preference?: string | null;
  learning_language?: string | null;
}

interface SettingsPageClientProps {
  initialProfile: ProfileData;
  userId: string;
}

interface ProfileErrorLike {
  code?: string;
  message?: string;
}

const LANGUAGE_CHOICES = [
  { id: 'javascript', label: 'JavaScript', description: 'The language of the web' },
  { id: 'python', label: 'Python', description: 'Data, AI, and simplicity' },
  { id: 'c', label: 'C', description: 'Memory and systems' },
  { id: 'cpp', label: 'C++', description: 'Games and performance' },
  { id: 'java', label: 'Java', description: 'Enterprise and Android' },
  { id: 'sql', label: 'SQL', description: 'Databases and queries' },
  { id: 'typescript', label: 'TypeScript', description: 'Typed JavaScript' },
  { id: 'rust', label: 'Rust', description: 'Memory safety and speed' },
] as const;

const HUMOR_COPY: Record<HumorPref, { title: string; subtext: string }> = {
  general: { title: 'General Meme Sense', subtext: 'Global dev memes and StackOverflow' },
  tamil: { title: 'Tamil Comedy Sense', subtext: 'தமிழ் & Tanglish · Kollywood' },
  kannada: { title: 'Kannada Comedy Sense', subtext: 'ಕನ್ನಡ & Kanglish · Sandalwood' },
  malayalam: { title: 'Malayalam Comedy Sense', subtext: 'മലയാളം & Manglish · Mollywood' },
  telugu: { title: 'Telugu Comedy Sense', subtext: 'తెలుగు & Tenglish · Tollywood' },
  hindi: { title: 'Hindi Comedy Sense', subtext: 'हिन्दी & Hinglish · Bollywood' },
};

const MEME_PREVIEW: Record<HumorPref, string> = {
  general: '"Coffee Overdose: My code works, I have no idea why." — General Dev Humor',
  tamil: '"Vadivelu Counters: Enna da idhu, code ah idhu?" — Tamil Tech Trolls',
  kannada: '"Yen guru idu, syntax nodi compiler-e shock aagide!" — Kannada Tech Trolls',
  malayalam: '"Enthuvaade ithu, code kandittu compiler-um shocked!" — Malayalam Tech Trolls',
  telugu: '"Idem code ra babu, compiler ki kuda fuse egirindi!" — Telugu Tech Trolls',
  hindi: '"Bhai yeh kya code likha hai, compiler bhi confused hai!" — Hindi Tech Trolls',
};

const INPUT_CLASSES =
  'focus-ring w-full rounded-control border border-line bg-background px-3.5 py-2.5 text-body text-foreground placeholder:text-faint transition-colors hover:border-line-strong disabled:opacity-60';

function mapProfileError(error: ProfileErrorLike): string {
  if (error.code === '23505') {
    return 'That username is already taken — try another';
  }
  if (error.code === '23503' || error.code === 'PGRST116') {
    return "We couldn't find your profile. Refresh the page and try again.";
  }
  return "We couldn't save your settings. Try again in a moment.";
}

export default function SettingsPageClient({ initialProfile, userId }: SettingsPageClientProps) {
  const [displayName, setDisplayName] = useState(initialProfile.display_name ?? '');

  const initialHumorPref = normalizeHumorPreference(initialProfile.humor_preference);

  const [humorPref, setHumorPref] = useState<HumorPref>(initialHumorPref);
  const [langPref, setLangPref] = useState<string>(
    (initialProfile.learning_language as string) || 'javascript'
  );

  const [soundMuted, setSoundMuted] = useState(false);
  const [soundVolume, setSoundVolume] = useState(1.0);

  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [usernameError, setUsernameError] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((next: Toast) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(next);
    if (next) {
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 4000);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    // Read local audio settings
    const storedMuted = localStorage.getItem('sound_muted');
    if (storedMuted !== null) setSoundMuted(storedMuted === 'true');

    const storedVolume = localStorage.getItem('sound_volume');
    if (storedVolume !== null) setSoundVolume(parseFloat(storedVolume));

    // If local guest, try to read profile from localStorage
    if (userId === 'local-guest') {
      const storedHumor = localStorage.getItem('guest_humor');
      if (storedHumor) setHumorPref(normalizeHumorPreference(storedHumor));

      const storedLang = localStorage.getItem('guest_lang');
      if (storedLang && LANGUAGE_CHOICES.some((l) => l.id === storedLang)) {
        setLangPref(storedLang);
      }

      const storedName = localStorage.getItem('guest_name');
      if (storedName) setDisplayName(storedName);
    }
  }, [userId]);

  const checkUsername = async (name: string, uid: string) => {
    if (!name.trim()) {
      setUsernameError('');
      return;
    }
    const supabase = createClient();
    const { data: existingUser } = await supabase
      .from('profiles')
      .select('id')
      .ilike('display_name', name.trim())
      .limit(1);

    const isTaken = existingUser && existingUser.length > 0 && existingUser[0].id !== uid;
    if (isTaken) {
      setUsernameError('Username is already taken');
    } else {
      setUsernameError('');
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedCheckUsername = useCallback(
    debounce((name: string, uid: string) => checkUsername(name, uid), 500),
    []
  );

  const handleUsernameChange = (val: string) => {
    setDisplayName(val);
    if (nameError) setNameError('');
    if (userId) debouncedCheckUsername(val, userId);
  };

  // ── Save all changes to Supabase ───────────────────────────────────────────
  const saveSettings = async () => {
    if (!userId) return;
    const trimmedName = displayName.trim();

    if (!trimmedName) {
      setNameError('Pick a username to save');
      return;
    }
    setNameError('');
    setIsSaving(true);
    showToast(null);

    const supabase = createClient();

    if (userId === 'local-guest') {
      // Just save local settings
      localStorage.setItem('sound_muted', String(soundMuted));
      localStorage.setItem('sound_volume', String(soundVolume));
      localStorage.setItem('guest_humor', humorPref);
      localStorage.setItem('guest_lang', langPref);
      localStorage.setItem('guest_name', trimmedName);
      showToast({ type: 'success', msg: 'Local settings saved! (Profile partially stored for guest)' });
      setIsSaving(false);
      return;
    }

    // Check if username is already taken by someone else
    const { data: existingUser, error: checkError } = await supabase
      .from('profiles')
      .select('id')
      .ilike('display_name', trimmedName)
      .limit(1);

    if (checkError) {
      console.error('Username availability check failed:', checkError);
      showToast({ type: 'error', msg: "We couldn't check that username. Try again in a moment." });
      setIsSaving(false);
      return;
    }

    const isTaken = existingUser && existingUser.length > 0 && existingUser[0].id !== userId;
    if (isTaken) {
      showToast({ type: 'error', msg: 'That username is already taken — try another' });
      setIsSaving(false);
      return;
    }

    // Always update profile (display_name + humor_preference + learning_language together)
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ display_name: trimmedName, humor_preference: humorPref, learning_language: langPref })
      .eq('id', userId);

    if (profileError) {
      console.error('Profile update failed:', profileError);
      showToast({ type: 'error', msg: mapProfileError(profileError) });
      setIsSaving(false);
      return;
    }

    // Save audio settings to local storage
    localStorage.setItem('sound_muted', String(soundMuted));
    localStorage.setItem('sound_volume', String(soundVolume));

    showToast({ type: 'success', msg: 'Settings saved successfully!' });
    setIsSaving(false);
  };

  return (
    <PageShell variant="default">
      <div className="mx-auto max-w-4xl space-y-8">
        <PageHeader
          title="Settings"
          description="Tune your profile, humor style, learning language, and sound."
        />

        <div className="space-y-6">
          {/* ── Account Details ──────────────────────────────────────── */}
          <section className="space-y-4 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
            <h2 className="font-display text-section font-semibold text-foreground">Account details</h2>
            <div>
              <label htmlFor="settings-username" className="mb-1.5 block text-label font-medium text-muted">
                Username
              </label>
              <input
                id="settings-username"
                type="text"
                value={displayName}
                onChange={(e) => handleUsernameChange(e.target.value)}
                aria-invalid={Boolean(usernameError || nameError)}
                aria-describedby={usernameError || nameError ? 'settings-username-error' : undefined}
                className={`${INPUT_CLASSES} ${usernameError || nameError ? 'border-danger/60' : ''}`}
              />
              {(usernameError || nameError) && (
                <p
                  id="settings-username-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-small text-danger"
                >
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{usernameError || nameError}</span>
                </p>
              )}
            </div>
          </section>

          {/* ── Humor Preference ─────────────────────────────────────── */}
          <section className="space-y-4 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
            <div>
              <h2 className="font-display text-section font-semibold text-foreground">Humor preference</h2>
              <p className="mt-1 text-small text-muted">Choose your meme flavor for victories and defeats.</p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {HUMOR_LANGUAGES.map((lang) => {
                const copy = HUMOR_COPY[lang.id];
                const active = humorPref === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setHumorPref(lang.id)}
                    className={`focus-ring min-h-11 cursor-pointer rounded-control border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-accent-strong/60 bg-accent-soft'
                        : 'border-line bg-background hover:border-line-strong hover:bg-surface-raised'
                    }`}
                  >
                    <div className={`mb-1 text-small font-semibold ${active ? 'text-accent-strong' : 'text-foreground'}`}>
                      {copy.title}
                    </div>
                    <div className="text-small text-muted">{copy.subtext}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-card border border-line bg-background p-4">
              <h3 className="mb-2 text-label font-medium text-muted">Live meme preview</h3>
              <AnimatePresence mode="wait">
                <motion.div
                  key={humorPref}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-control border border-line bg-surface p-3 text-small italic text-foreground"
                  data-testid="meme-preview"
                >
                  {MEME_PREVIEW[humorPref]}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* ── Language Preference ─────────────────────────────────────── */}
          <section className="space-y-4 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
            <div>
              <h2 className="font-display text-section font-semibold text-foreground">Learning language</h2>
              <p className="mt-1 text-small text-muted">Choose the primary language you want to learn and battle in.</p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LANGUAGE_CHOICES.map((lang) => {
                const active = langPref === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLangPref(lang.id)}
                    className={`focus-ring min-h-11 cursor-pointer rounded-control border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-accent-strong/60 bg-accent-soft'
                        : 'border-line bg-background hover:border-line-strong hover:bg-surface-raised'
                    }`}
                  >
                    <div className={`mb-0.5 text-small font-semibold ${active ? 'text-accent-strong' : 'text-foreground'}`}>
                      {lang.label}
                    </div>
                    <div className="text-small text-muted">{lang.description}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Audio Settings ─────────────────────────────────────── */}
          <section className="space-y-4 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
            <div>
              <h2 className="flex items-center gap-2 font-display text-section font-semibold text-foreground">
                <Volume2 size={18} className="text-accent-strong" aria-hidden="true" />
                Audio settings
              </h2>
              <p className="mt-1 text-small text-muted">Control the volume of memes and celebrations.</p>
            </div>

            <div className="space-y-4 rounded-control border border-line bg-background p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-small font-semibold text-foreground">Mute sound</div>
                  <div className="text-small text-muted">Disable all meme and celebration sounds</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={soundMuted}
                  aria-label="Mute sound"
                  onClick={() => setSoundMuted((prev) => !prev)}
                  className={`focus-ring relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
                    soundMuted
                      ? 'border-success/50 bg-success/70'
                      : 'border-line-strong bg-surface-raised'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-4 w-4 transform rounded-full bg-foreground transition-transform ${
                      soundMuted ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {!soundMuted && (
                <div>
                  <div className="mb-2 flex justify-between">
                    <label htmlFor="volume-slider" className="text-small font-medium text-muted">Volume</label>
                    <span className="font-mono text-small text-muted">{Math.round(soundVolume * 100)}%</span>
                  </div>
                  <input
                    id="volume-slider"
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundVolume}
                    onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
                    className="focus-ring h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-raised accent-[var(--color-accent)]"
                  />
                </div>
              )}
            </div>
          </section>

          {/* ── Save Button ──────────────────────────────────────────── */}
          <div className="flex justify-end border-t border-line pt-6">
            <button
              type="button"
              onClick={saveSettings}
              disabled={isSaving}
              className={buttonClasses({ variant: 'primary' })}
            >
              {isSaving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Toast Notification ─────────────────────────────────────────── */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-24 right-4 z-50 flex max-w-sm items-center gap-2.5 rounded-control border px-4 py-3 text-small font-medium shadow-card lg:bottom-6 lg:right-6 ${
            toast.type === 'error'
              ? 'border-danger/40 bg-surface text-danger'
              : 'border-success/40 bg-surface text-success'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
          )}
          <span>{toast.msg}</span>
          <button
            type="button"
            onClick={() => showToast(null)}
            aria-label="Dismiss notification"
            className="focus-ring ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}
    </PageShell>
  );
}
