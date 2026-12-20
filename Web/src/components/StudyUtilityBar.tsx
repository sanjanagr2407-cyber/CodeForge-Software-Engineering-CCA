import React, { useState } from 'react';
import { Check, CheckCircle2, Download, Flame, LogIn, Moon, Sun, UserPlus, Wifi, WifiOff, X } from 'lucide-react';
import { UserProgress } from '../types';
import { PLAN_DISPLAY_NAMES } from '../data/careerAndCommunity';
import { usePWAInstall } from '../hooks/usePWA';
import { useFirebase } from '../contexts/FirebaseContext';
import { AuthPageMode } from './AuthPage';

interface StudyUtilityBarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  progress: UserProgress;
  networkOnline: boolean;
  offlineStudyMode: boolean;
  onToggleOfflineStudyMode: () => void;
  onOpenOfflineManager: () => void;
  onOpenAuthPage: (mode: AuthPageMode) => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const StudyUtilityBar: React.FC<StudyUtilityBarProps> = ({
  theme,
  onToggleTheme,
  progress,
  networkOnline,
  offlineStudyMode,
  onToggleOfflineStudyMode,
  onOpenOfflineManager,
  onOpenAuthPage,
}) => {
  const [streakOpen, setStreakOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { user, userAccount } = useFirebase();

  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.dailyGoalXp) * 100));
  const effectiveOffline = !networkOnline || offlineStudyMode;

  return (
    <div className="border-b border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
        {/* Left side: Streak counter & daily XP progress */}
        <div className="relative flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setStreakOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            aria-expanded={streakOpen}
          >
            <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span className="font-mono tabular-nums font-semibold">{progress.streakDays}-day streak</span>
            <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {progress.dailyXp}/{progress.dailyGoalXp} XP today
            </span>
          </button>

          {streakOpen && (
            <div className="absolute left-0 top-10 z-30 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Study Streak & Daily Goal
                </h3>
                <button
                  type="button"
                  onClick={() => setStreakOpen(false)}
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label="Close streak panel"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Complete any coding challenge or weekly duel to extend your streak.
              </p>

              <div className="mt-3 grid grid-cols-7 gap-1.5">
                {WEEK_DAYS.map((day, idx) => {
                  const completed = progress.weekHistory[idx];
                  return (
                    <div key={day} className="flex flex-col items-center gap-1">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
                          completed
                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                            : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800'
                        }`}
                      >
                        {completed ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px]">—</span>}
                      </div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">{day}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                  <span>Daily XP target</span>
                  <span className="font-mono tabular-nums font-medium">{dailyPct}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all dark:bg-blue-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          <span className="hidden lg:inline text-slate-500 dark:text-slate-400">
            Target tier: <strong className="font-semibold text-slate-800 dark:text-slate-200">{progress.targetJobLevel}</strong>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
            Plan: <strong className="font-semibold text-slate-800 dark:text-slate-200">{PLAN_DISPLAY_NAMES[progress.activePlan]}</strong>
          </span>
        </div>

        {/* Right side: Auth Pages, Offline Study Mode, PWA Install, and Dark Mode Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          {user ? (
            <button
              type="button"
              onClick={() => onOpenAuthPage('login')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 font-medium text-blue-800 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>
                {userAccount?.signupCompleted
                  ? `${userAccount.displayName.split(' ')[0]} · Account`
                  : 'Complete Profile'}
              </span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenAuthPage('login')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <LogIn className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                <span>Log In</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuthPage('signup')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-blue-600 px-2.5 py-1.5 font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Up</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenOfflineManager}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Download className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span className="font-mono tabular-nums">
              {progress.cachedLanguages.length}/6 offline packs
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleOfflineStudyMode}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 font-medium transition-colors ${
              effectiveOffline
                ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
            title="Toggle Offline Study Mode to run cached lessons and local test suites without network"
          >
            {effectiveOffline ? (
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Wifi className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            )}
            <span>{!networkOnline ? 'Network Offline' : offlineStudyMode ? 'Offline Mode On' : 'Online Sync'}</span>
          </button>

          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 font-medium text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Install App
            </button>
          )}

          {!isInstalled && !isInstallable && isIOS && (
            <button
              type="button"
              onClick={() => setShowIOSGuide(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Install on iOS
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Daylight</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                <span>Late-Night Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Install CodeForge for Offline Study
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              1. Tap the <strong>Share</strong> icon in Safari.<br />
              2. Select <strong>Add to Home Screen</strong> to cache lessons locally.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full rounded-lg bg-slate-900 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
