import React from 'react';
import {
  CheckCircle2,
  Cloud,
  LogIn,
  LogOut,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { UserProgress } from '../types';
import { useFirebase } from '../contexts/FirebaseContext';
import { AuthPageMode } from './AuthPage';

interface AccountProfilePanelProps {
  progress: UserProgress;
  onOpenAuthPage: (mode: AuthPageMode) => void;
}

export const AccountProfilePanel: React.FC<AccountProfilePanelProps> = ({
  progress,
  onOpenAuthPage,
}) => {
  const { user, userAccount, privateInfo, authBusy, signOutAccount } = useFirebase();
  const isSignedUp = Boolean(user && userAccount?.signupCompleted);

  return (
    <div
      id="account-registration-section"
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Account Registration & Cloud Sync · Connected to Firebase
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            04. User Account & Cloud Sync
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {isSignedUp
              ? `Signed in as ${userAccount?.displayName} (${user?.email}). Your EXP, Final ELO, and job-level target are synced in Cloud Firestore.`
              : 'Use our dedicated Login & Sign-Up page to create your account, reset your password, or sync your EXP, ELO, and study streak to Cloud Firestore.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isSignedUp ? (
            <>
              <button
                type="button"
                onClick={() => onOpenAuthPage('login')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Manage Account
              </button>
              <button
                type="button"
                onClick={() => signOutAccount()}
                disabled={authBusy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuthPage('login')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Log In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuthPage('signup')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Create Account
              </button>
            </>
          )}
        </div>
      </div>

      {isSignedUp ? (
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 text-xs sm:grid-cols-4 dark:border-slate-800">
          <div>
            <p className="text-slate-500 dark:text-slate-400">Developer</p>
            <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
              {userAccount?.displayName}
            </p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Role & Level</p>
            <p className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
              {userAccount?.role} · {userAccount?.targetJobLevel}
            </p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Timezone</p>
            <p className="mt-0.5 text-slate-800 dark:text-slate-200">
              {privateInfo?.timezone || 'UTC'}
            </p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Synced Rating</p>
            <p className="mt-0.5 font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
              {progress.xp} EXP · {progress.elo} Final ELO
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Cloud className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            Email & Password or Google Sign-In
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Self-service Forgot Password recovery
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Leaderboard & Forum identity sync
          </span>
        </div>
      )}
    </div>
  );
};
