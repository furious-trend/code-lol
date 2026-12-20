// agent-notes: { ctx: "Branded authentication page with Sign In, Sign Up tabs, Direct Email OTP, Google OAuth, ?next= redirect, and Suspense", deps: ["@/lib/supabase/client", "@/components/Bugsy", "@/components/ui/Wordmark"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Wordmark } from '@/components/ui/Wordmark';
import { buttonClasses } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';

const INPUT_CLASSES =
  'focus-ring w-full rounded-control border border-line bg-background px-3.5 py-2.5 text-body text-foreground placeholder:text-faint transition-colors hover:border-line-strong disabled:opacity-60';

const LABEL_CLASSES = 'mb-1.5 block text-label font-medium text-muted';

function getAuthErrorMessage(error: unknown): string {
  if (!error) return 'Something went wrong. Try again in a moment.';
  const err = error as Record<string, unknown>;
  let msg = typeof error === 'string' ? error : (err.message as string) || (err.msg as string) || (err.error_description as string) || '';
  if (!msg || msg === '{}' || typeof msg !== 'string') {
    try {
      const str = JSON.stringify(error);
      if (str && str !== '{}') msg = str;
    } catch {
      msg = '';
    }
  }
  const lower = msg.toLowerCase();
  if (lower.includes('sending confirmation email') || lower.includes('error sending') || lower.includes('rate limit')) {
    return "We couldn't send your code. Try again in a moment.";
  }
  if (lower.includes('signups not allowed') || lower.includes('user not found') || lower.includes('otp_disabled')) {
    return 'User does not exist. Please sign up first.';
  }
  if (lower.includes('token has expired') || lower.includes('otp expired')) {
    return 'Code has expired. Please request a new one.';
  }
  if (lower.includes('invalid') && (lower.includes('token') || lower.includes('otp') || lower.includes('code'))) {
    return 'Invalid code. Please check your email and try again.';
  }
  console.error('Auth error:', error);
  return "We couldn't complete that request. Try again in a moment.";
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/';
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Sign In State (Username or Email)
  const [signInIdentifier, setSignInIdentifier] = useState('');

  // Sign Up State (Email & Optional Username)
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');

  // OTP Verification State
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [activeEmail, setActiveEmail] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [isLocalhost, setIsLocalhost] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const host = window.location.hostname;
      setIsLocalhost(host === 'localhost' || host === '127.0.0.1');
    }
  }, []);

  const handleLocalGuestLogin = () => {
    document.cookie = 'codelol_local_guest=1; path=/; max-age=604800; SameSite=Lax';
    try {
      localStorage.setItem('codelol_guest_id', 'local-guest');
    } catch {}
    router.push(nextPath);
    router.refresh();
  };

  const supabase = createClient();

  const handleOAuth = async (provider: 'google') => {
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback` },
    });
    if (error) {
      setError(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  const handleSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const email = signInIdentifier.trim();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setError('');
    setInfoMessage('');

    // Attempt Sign In with OTP (shouldCreateUser: false prevents creating new accounts on Sign In)
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
      },
    });

    if (otpError) {
      setError(getAuthErrorMessage(otpError));
      setLoading(false);
    } else {
      setActiveEmail(email);
      setOtpSent(true);
      setInfoMessage(`We sent a login code to ${email}`);
      setLoading(false);
    }
  };

  const handleSignUp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const email = signUpEmail.trim();
    const username = signUpUsername.trim();

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setError('');
    setInfoMessage('');

    // Check if an account already exists with this email
    try {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .ilike('email', email)
        .maybeSingle();

      if (existingProfile) {
        setError('An account with this email already exists. Please sign in.');
        setLoading(false);
        return;
      }
    } catch {
      // Continue
    }

    // Check if username is already taken (if provided)
    if (username) {
      try {
        const { data: existingUsername } = await supabase
          .from('profiles')
          .select('id')
          .ilike('username', username)
          .maybeSingle();

        if (existingUsername) {
          setError('This username is already taken. Please choose another.');
          setLoading(false);
          return;
        }
      } catch {
        // Continue
      }
    }

    // Sign up with OTP (shouldCreateUser: true creates account)
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        data: username ? { username } : undefined,
        emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback?intent=signup`,
      },
    });

    if (otpError) {
      setError(getAuthErrorMessage(otpError));
      setLoading(false);
    } else {
      setActiveEmail(email);
      setOtpSent(true);
      setInfoMessage(`We sent a verification code to ${email}`);
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!otp.trim()) {
      setError('Please enter the verification code.');
      return;
    }

    setLoading(true);
    setError('');

    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: activeEmail,
      token: otp.trim(),
      type: 'email',
    });

    if (verifyError) {
      setError(getAuthErrorMessage(verifyError));
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      router.push(nextPath);
      router.refresh();
    }
  };

  const handleReset = () => {
    setOtpSent(false);
    setOtp('');
    setError('');
    setInfoMessage('');
  };

  const switchTab = (next: 'signin' | 'signup') => {
    setTab(next);
    setError('');
    setInfoMessage('');
  };

  return (
    <div className="flex min-h-dvh items-start justify-center bg-background px-4 pb-10 pt-10 text-foreground sm:items-center">
      <div className="w-full max-w-md">
        <div className="mb-5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-small font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Wordmark href="/" size="md" />
        </div>

        <div className="rounded-panel border border-line bg-surface p-6 shadow-card sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <h1 className="font-display text-title font-bold text-foreground">
              {otpSent
                ? 'Check your email'
                : tab === 'signin'
                  ? 'Welcome back'
                  : 'Create your account'}
            </h1>
            <p className="mt-1 text-small text-muted">
              {otpSent
                ? 'Enter the code we emailed you to finish signing in.'
                : tab === 'signin'
                  ? 'Sign in to keep your progress and streaks.'
                  : 'Start coding, laughing, and climbing the ranks.'}
            </p>
          </div>

          {/* Tab Switcher (Only visible before OTP is sent) */}
          {!otpSent && (
            <div className="mb-6 flex rounded-control border border-line bg-background p-1">
              <button
                type="button"
                onClick={() => switchTab('signin')}
                aria-pressed={tab === 'signin'}
                className={`focus-ring min-h-11 flex-1 cursor-pointer rounded-control px-3 py-2 text-small font-medium transition-colors sm:min-h-9 ${
                  tab === 'signin'
                    ? 'bg-accent-soft text-accent-strong'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => switchTab('signup')}
                aria-pressed={tab === 'signup'}
                className={`focus-ring min-h-11 flex-1 cursor-pointer rounded-control px-3 py-2 text-small font-medium transition-colors sm:min-h-9 ${
                  tab === 'signup'
                    ? 'bg-accent-soft text-accent-strong'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                Sign up
              </button>
            </div>
          )}

          {/* Status notifications */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2 rounded-control border border-danger/40 bg-danger/10 p-3 text-small font-medium text-danger"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && !error && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2 rounded-control border border-success/30 bg-success/10 p-3 text-small font-medium text-success"
            >
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{infoMessage}</span>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2 rounded-control border border-success/30 bg-success/10 p-3 text-small font-medium text-success"
            >
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>Signed in. Redirecting…</span>
            </div>
          )}

          <div className="space-y-4">
            {!otpSent ? (
              <>
                {tab === 'signin' ? (
                  /* ================= SIGN IN TAB ================= */
                  <form noValidate onSubmit={handleSignIn} className="space-y-4">
                    <div>
                      <label htmlFor="signin-id" className={LABEL_CLASSES}>
                        Email address
                      </label>
                      <input
                        id="signin-id"
                        type="email"
                        value={signInIdentifier}
                        onChange={(e) => setSignInIdentifier(e.target.value)}
                        placeholder="name@example.com"
                        disabled={loading}
                        required
                        className={INPUT_CLASSES}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className={buttonClasses({ variant: 'primary', className: 'w-full' })}
                    >
                      {loading ? (
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      ) : (
                        <span>Send login code</span>
                      )}
                    </button>
                  </form>
                ) : (
                  /* ================= SIGN UP TAB ================= */
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div>
                      <label htmlFor="signup-email" className={LABEL_CLASSES}>
                        Email address
                      </label>
                      <input
                        id="signup-email"
                        type="email"
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        placeholder="name@example.com"
                        disabled={loading}
                        required
                        className={INPUT_CLASSES}
                      />
                    </div>

                    <div>
                      <label htmlFor="signup-username" className={LABEL_CLASSES}>
                        Username <span className="text-faint">(optional)</span>
                      </label>
                      <input
                        id="signup-username"
                        type="text"
                        value={signUpUsername}
                        onChange={(e) => setSignUpUsername(e.target.value)}
                        placeholder="coolcoder123"
                        disabled={loading}
                        className={INPUT_CLASSES}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className={buttonClasses({ variant: 'primary', className: 'w-full' })}
                    >
                      {loading ? (
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      ) : (
                        <span>Create account</span>
                      )}
                    </button>
                  </form>
                )}

                {/* Divider */}
                <div className="relative flex items-center justify-center">
                  <div className="w-full border-t border-line" />
                  <span className="absolute rounded-full bg-surface px-3 text-label text-muted">or</span>
                </div>

                {/* Google OAuth Button */}
                <button
                  type="button"
                  onClick={() => handleOAuth('google')}
                  disabled={loading}
                  className={buttonClasses({ variant: 'secondary', className: 'w-full' })}
                >
                  {loading ? (
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  )}
                  <span>{loading ? 'Redirecting...' : 'Continue with Google'}</span>
                </button>
              </>
            ) : (
              /* ================= STEP 2: VERIFY OTP FORM ================= */
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="flex items-center justify-between gap-2 rounded-control border border-line bg-background p-3 text-small">
                  <span className="min-w-0 truncate text-muted">
                    Sent to <strong className="font-medium text-foreground">{activeEmail}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="focus-ring shrink-0 rounded-control px-1.5 text-small font-medium text-accent-strong underline-offset-2 hover:underline"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label htmlFor="otp" className={LABEL_CLASSES}>
                    OTP code
                  </label>
                  <input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={8}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 8))}
                    placeholder="12345678"
                    disabled={loading}
                    autoFocus
                    required
                    className="focus-ring w-full max-w-full rounded-control border border-line bg-background px-4 py-3 text-center font-mono text-xl font-semibold tracking-[0.2em] text-foreground placeholder:text-faint transition-colors hover:border-line-strong disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || success || !/^[0-9]{6,8}$/.test(otp.trim())}
                  className={buttonClasses({ variant: 'primary', className: 'w-full' })}
                >
                  {loading ? (
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <span>{tab === 'signup' ? 'Verify & create account' : 'Verify & sign in'}</span>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 pt-1 text-small">
                  <button
                    type="button"
                    onClick={() => (tab === 'signup' ? handleSignUp() : handleSignIn())}
                    disabled={loading}
                    className="focus-ring rounded-control px-1 py-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-50"
                  >
                    Didn&apos;t receive code?{' '}
                    <span className="font-medium text-accent-strong underline underline-offset-2">Resend</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="focus-ring rounded-control px-1 py-1.5 text-muted transition-colors hover:text-foreground"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {isLocalhost && (
              <div className="mt-6 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={handleLocalGuestLogin}
                  className={buttonClasses({ variant: 'secondary', className: 'w-full' })}
                >
                  <span className="whitespace-nowrap">Continue as localhost guest</span>
                  <span className="hidden font-mono text-label text-muted sm:inline">(local-guest)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background px-4">
          <Spinner label="Loading sign in" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
