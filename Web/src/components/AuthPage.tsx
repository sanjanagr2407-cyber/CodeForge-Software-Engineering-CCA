import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Edit3,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { JobLevel, LanguageId, UserProgress } from '../types';
import { LANGUAGE_TRACKS } from '../data/curriculum';
import { useFirebase } from '../contexts/FirebaseContext';
import { ALLOWED_JOB_LEVELS, FIREBASE_FIELD_LIMITS } from '../utils/firebaseValidation';

export type AuthPageMode = 'login' | 'signup';

interface AuthPageProps {
  initialMode: AuthPageMode;
  progress: UserProgress;
  onBackToApp: () => void;
  onNotify: (msg: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode,
  progress,
  onBackToApp,
  onNotify,
}) => {
  const {
    authReady,
    user,
    userAccount,
    privateInfo,
    authBusy,
    authError,
    clearAuthError,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    sendPasswordReset,
    signOutAccount,
    saveUserSignup,
  } = useFirebase();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Forgot password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetSentTo, setResetSentTo] = useState<string | null>(null);

  // Sign up state (credentials + profile)
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // Profile completion / edit state
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileBusy, setProfileBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState('Software Engineer');
  const [phone, setPhone] = useState('');
  const [timezone, setTimezone] = useState(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch {
      return 'UTC';
    }
  });
  const [primaryLanguage, setPrimaryLanguage] = useState<LanguageId>('typescript');
  const [targetJobLevel, setTargetJobLevel] = useState<JobLevel>(progress.targetJobLevel);

  useEffect(() => {
    setMode(initialMode);
    clearAuthError();
    setFormError(null);
    setResetSentTo(null);
  }, [initialMode]);

  useEffect(() => {
    if (userAccount) {
      setDisplayName(userAccount.displayName);
      setRole(userAccount.role);
      setPrimaryLanguage(userAccount.primaryLanguage);
      setTargetJobLevel(userAccount.targetJobLevel);
    } else if (user?.displayName) {
      setDisplayName(user.displayName);
    }
    if (privateInfo) {
      setPhone(privateInfo.phone);
      setTimezone(privateInfo.timezone);
    }
  }, [user, userAccount, privateInfo]);

  const switchMode = (nextMode: 'login' | 'signup' | 'forgot') => {
    setMode(nextMode);
    clearAuthError();
    setFormError(null);
    if (nextMode === 'forgot' && !resetEmail && loginEmail) {
      setResetEmail(loginEmail);
    }
    if (nextMode !== 'forgot') {
      setResetSentTo(null);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setFormError(null);
    try {
      await signInWithEmail(loginEmail, loginPassword);
      onNotify('Signed in to your CodeForge account.');
    } catch {
      // authError displayed inline
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setFormError(null);
    setResetSentTo(null);
    try {
      await sendPasswordReset(resetEmail);
      const sentEmail = resetEmail.trim();
      setResetSentTo(sentEmail);
      onNotify(`Password reset link sent to ${sentEmail}.`);
    } catch {
      // authError displayed inline
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setFormError(null);
    setProfileBusy(true);
    try {
      await signUpWithEmail(signupEmail, signupPassword, displayName);
      await saveUserSignup(
        {
          displayName,
          role,
          email: signupEmail.trim(),
          phone,
          timezone,
          primaryLanguage,
          targetJobLevel,
        },
        {
          xp: progress.xp,
          elo: progress.elo,
          streakDays: progress.streakDays,
          activePlan: progress.activePlan,
        }
      );
      onNotify('Account created and profile synced to Cloud Firestore.');
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setProfileBusy(false);
    }
  };

  const handleGoogleAuth = async () => {
    clearAuthError();
    setFormError(null);
    try {
      await signInWithGoogle();
      onNotify('Google account connected.');
    } catch {
      // authError displayed inline
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFormError(null);
    setProfileBusy(true);
    try {
      await saveUserSignup(
        {
          displayName,
          role,
          email: user.email || '',
          phone,
          timezone,
          primaryLanguage,
          targetJobLevel,
        },
        {
          xp: progress.xp,
          elo: progress.elo,
          streakDays: progress.streakDays,
          activePlan: progress.activePlan,
        }
      );
      setEditingProfile(false);
      onNotify('Profile updated and synced to Cloud Firestore.');
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setProfileBusy(false);
    }
  };

  const isSignedUp = Boolean(user && userAccount?.signupCompleted);
  const needsProfileCompletion = Boolean(user && !userAccount?.signupCompleted);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackToApp}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to CodeForge
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Editorial Context Panel */}
        <div className="bg-roadmap-grid rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            CodeForge Account · Firebase Authentication & Cloud Sync
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-50">
            {user
              ? isSignedUp
                ? `Welcome back, ${userAccount?.displayName.split(' ')[0]}`
                : 'Finish setting up your profile'
              : mode === 'login'
              ? 'Log in to your CodeForge account'
              : mode === 'forgot'
              ? 'Reset your account password'
              : 'Create your CodeForge account'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {user
              ? 'Your CodeForge workspace is linked to Firebase. Progress updates automatically across sessions and devices.'
              : mode === 'forgot'
              ? 'Enter the email address associated with your account and Firebase will send a password reset link directly to your inbox.'
              : 'Keep your solved challenges, EXP, Final ELO rating, study streaks, and leaderboard identity synced in Cloud Firestore.'}
          </p>

          <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>Automatic EXP, Final ELO, and daily study streak backups.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>Your name and engineering role displayed on the Global Leaderboard and Forum.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>Private contact info stored under owner-only Firestore rules.</span>
            </li>
          </ul>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
            <p className="text-slate-500 dark:text-slate-400">Current Session Progress</p>
            <p className="mt-1 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {progress.xp} EXP · {progress.elo} Final ELO · {progress.streakDays}-day streak
            </p>
          </div>
        </div>

        {/* Right Auth / Account Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          {!authReady ? (
            <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Checking Firebase authentication status...
            </p>
          ) : !user ? (
            <div>
              {/* Login / Sign Up Switcher */}
              {mode !== 'forgot' && (
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition-colors ${
                      mode === 'login'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition-colors ${
                      mode === 'signup'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign Up
                  </button>
                </div>
              )}

              {(authError || formError) && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                  {formError || authError}
                </p>
              )}

              {mode === 'login' && (
                <div className="mt-6 space-y-5">
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="page-login-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="page-login-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="page-login-password"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative mt-1.5">
                        <input
                          id="page-login-password"
                          type={showLoginPassword ? 'text' : 'password'}
                          required
                          minLength={6}
                          autoComplete="current-password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword((prev) => !prev)}
                          aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          {showLoginPassword ? (
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      {authBusy ? 'Logging in...' : 'Log In'}
                    </button>
                  </form>

                  <div className="relative flex items-center py-1">
                    <div className="grow border-t border-slate-200 dark:border-slate-800" />
                    <span className="mx-3 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      or continue with
                    </span>
                    <div className="grow border-t border-slate-200 dark:border-slate-800" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    disabled={authBusy}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    Continue with Google
                  </button>

                  <p className="text-center text-xs text-slate-600 dark:text-slate-400">
                    New to CodeForge?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Create an account
                    </button>
                  </p>
                </div>
              )}

              {mode === 'forgot' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                      <KeyRound className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <span>Forgot Password</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Back to Log In
                    </button>
                  </div>

                  {resetSentTo && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                      Password reset email sent to <strong>{resetSentTo}</strong>. Check your inbox (and spam folder) and follow the link to set a new password.
                    </div>
                  )}

                  <form onSubmit={handleForgotSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="page-reset-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Account Email Address
                      </label>
                      <input
                        id="page-reset-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {authBusy ? 'Sending Reset Link...' : 'Send Password Reset Link'}
                    </button>
                  </form>
                </div>
              )}

              {mode === 'signup' && (
                <div className="mt-6 space-y-5">
                  <form onSubmit={handleSignUpSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="page-signup-name"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Full Name
                        </label>
                        <input
                          id="page-signup-name"
                          type="text"
                          required
                          minLength={FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MIN}
                          maxLength={FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MAX}
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-email"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="page-signup-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="page-signup-password"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Password
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="page-signup-password"
                            type={showSignupPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            autoComplete="new-password"
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            placeholder="Minimum 6 characters"
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 pr-10 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignupPassword((prev) => !prev)}
                            aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                          >
                            {showSignupPassword ? (
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-role"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Engineering Role / Track
                        </label>
                        <input
                          id="page-signup-role"
                          type="text"
                          required
                          minLength={FIREBASE_FIELD_LIMITS.ROLE_MIN}
                          maxLength={FIREBASE_FIELD_LIMITS.ROLE_MAX}
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="Software Engineer"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="page-signup-phone"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Phone Number
                        </label>
                        <input
                          id="page-signup-phone"
                          type="tel"
                          required
                          minLength={FIREBASE_FIELD_LIMITS.PHONE_MIN}
                          maxLength={FIREBASE_FIELD_LIMITS.PHONE_MAX}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 415 555 0142"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-timezone"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Timezone
                        </label>
                        <input
                          id="page-signup-timezone"
                          type="text"
                          required
                          minLength={FIREBASE_FIELD_LIMITS.TIMEZONE_MIN}
                          maxLength={FIREBASE_FIELD_LIMITS.TIMEZONE_MAX}
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                          placeholder="America/Los_Angeles"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="page-signup-lang"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Primary Language
                        </label>
                        <select
                          id="page-signup-lang"
                          value={primaryLanguage}
                          onChange={(e) => setPrimaryLanguage(e.target.value as LanguageId)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        >
                          {LANGUAGE_TRACKS.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-level"
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Target Job Level
                        </label>
                        <select
                          id="page-signup-level"
                          value={targetJobLevel}
                          onChange={(e) => setTargetJobLevel(e.target.value as JobLevel)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        >
                          {ALLOWED_JOB_LEVELS.map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authBusy || profileBusy}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      {authBusy || profileBusy ? 'Creating Account...' : 'Create Account'}
                    </button>
                  </form>

                  <div className="relative flex items-center py-1">
                    <div className="grow border-t border-slate-200 dark:border-slate-800" />
                    <span className="mx-3 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      or continue with
                    </span>
                    <div className="grow border-t border-slate-200 dark:border-slate-800" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    disabled={authBusy || profileBusy}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    Sign Up with Google
                  </button>

                  <p className="text-center text-xs text-slate-600 dark:text-slate-400">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Log In
                    </button>
                  </p>
                </div>
              )}
            </div>
          ) : needsProfileCompletion || editingProfile ? (
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                  <UserPlus className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>
                    {editingProfile ? 'Edit Account Profile' : 'Complete Developer Profile'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => signOutAccount()}
                  disabled={authBusy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </button>
              </div>

              {formError && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                  {formError}
                </p>
              )}

              <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      required
                      minLength={FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MIN}
                      maxLength={FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MAX}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Account Email
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      readOnly
                      value={user.email || ''}
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      required
                      minLength={FIREBASE_FIELD_LIMITS.PHONE_MIN}
                      maxLength={FIREBASE_FIELD_LIMITS.PHONE_MAX}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 415 555 0142"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="profile-timezone"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Timezone
                    </label>
                    <input
                      id="profile-timezone"
                      type="text"
                      required
                      minLength={FIREBASE_FIELD_LIMITS.TIMEZONE_MIN}
                      maxLength={FIREBASE_FIELD_LIMITS.TIMEZONE_MAX}
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="profile-role"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Role / Track
                    </label>
                    <input
                      id="profile-role"
                      type="text"
                      required
                      minLength={FIREBASE_FIELD_LIMITS.ROLE_MIN}
                      maxLength={FIREBASE_FIELD_LIMITS.ROLE_MAX}
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="profile-lang"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Primary Language
                    </label>
                    <select
                      id="profile-lang"
                      value={primaryLanguage}
                      onChange={(e) => setPrimaryLanguage(e.target.value as LanguageId)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {LANGUAGE_TRACKS.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="profile-level"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Target Level
                    </label>
                    <select
                      id="profile-level"
                      value={targetJobLevel}
                      onChange={(e) => setTargetJobLevel(e.target.value as JobLevel)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {ALLOWED_JOB_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={profileBusy}
                    className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    {profileBusy ? 'Saving Profile...' : 'Save & Sync Profile'}
                  </button>
                  {editingProfile && (
                    <button
                      type="button"
                      onClick={() => setEditingProfile(false)}
                      className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                  <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Signed In & Cloud Synced</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                  Firestore Active
                </span>
              </div>

              <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70 text-xs dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Name</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {userAccount?.displayName}
                  </dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                  <dd className="text-slate-800 dark:text-slate-200">{user.email}</dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Role & Target Level</dt>
                  <dd className="font-medium text-slate-800 dark:text-slate-200">
                    {userAccount?.role} · {userAccount?.targetJobLevel}
                  </dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Phone & Timezone</dt>
                  <dd className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {privateInfo?.phone || 'Saved'} · {privateInfo?.timezone || 'UTC'}
                  </dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Synced Rating</dt>
                  <dd className="font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                    {userAccount?.xp} EXP · {userAccount?.elo} Final ELO
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBackToApp}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Continue to Roadmaps
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit Profile
                </button>
                <button
                  type="button"
                  onClick={() => signOutAccount()}
                  disabled={authBusy}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
