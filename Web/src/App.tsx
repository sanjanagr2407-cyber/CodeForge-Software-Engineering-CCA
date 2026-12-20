import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  Challenge,
  ForumPost,
  JobLevel,
  LanguageId,
  RoadmapNodeStatus,
  UserProgress,
  WeeklyDuel,
} from './types';
import { CHALLENGES } from './data/curriculum';
import {
  INITIAL_FORUM_POSTS,
  PLAN_DISPLAY_NAMES,
  WEEKLY_DUELS,
} from './data/careerAndCommunity';
import {
  calculateFinalEloBreakdown,
  getDifficultyElo,
  PRACTICE_REPEAT_EXP,
  QUESTION_SOLVE_EXP,
  STREAK_ELO_PER_DAY,
} from './utils/rankingCalculator';
import { useOnlineStatus } from './hooks/usePWA';
import { useFirebase } from './contexts/FirebaseContext';
import { Header, NavSection } from './components/Header';
import { StudyUtilityBar } from './components/StudyUtilityBar';
import { CurriculumSection } from './components/CurriculumSection';
import { ChallengeWorkbench } from './components/ChallengeWorkbench';
import { CareerLabSection } from './components/CareerLabSection';
import { ArenaSection } from './components/ArenaSection';
import { CommunityForum } from './components/CommunityForum';
import { PricingAndOfflineSection } from './components/PricingAndOfflineSection';
import { AuthPage, AuthPageMode } from './components/AuthPage';

const STORAGE_PROGRESS_KEY = 'codeforge_user_progress_v1';
const STORAGE_FORUM_KEY = 'codeforge_forum_posts_v1';
const STORAGE_OFFLINE_CHALLENGES_KEY = 'codeforge_offline_challenges_v1';

const INITIAL_COMPLETED_IDS = ['ts-balanced-brackets', 'py-two-sum-pairs'];
const INITIAL_XP = INITIAL_COMPLETED_IDS.length * QUESTION_SOLVE_EXP;
const INITIAL_STREAK = 12;
const INITIAL_ELO = calculateFinalEloBreakdown({
  completedChallengeIds: INITIAL_COMPLETED_IDS,
  challenges: CHALLENGES,
  xp: INITIAL_XP,
  streakDays: INITIAL_STREAK,
  wonDuelIds: [],
  duels: WEEKLY_DUELS,
}).finalElo;

const DEFAULT_PROGRESS: UserProgress = {
  xp: INITIAL_XP,
  elo: INITIAL_ELO,
  streakDays: INITIAL_STREAK,
  dailyXp: 100,
  dailyGoalXp: 250,
  weekHistory: [true, true, true, true, true, true, false],
  completedChallengeIds: INITIAL_COMPLETED_IDS,
  wonDuelIds: [],
  cachedLanguages: ['typescript', 'python'],
  completedRoadmapNodes: ['ts-node-strict-types'],
  inProgressRoadmapNodes: ['ts-node-async'],
  activePlan: 'starter',
  targetJobLevel: 'Mid-Level',
};

export default function App() {
  const networkOnline = useOnlineStatus();
  const { user, userAccount, syncProgressToCloud } = useFirebase();
  const hydratedUserIdRef = useRef<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<NavSection>('curriculum');
  const [authPageMode, setAuthPageMode] = useState<AuthPageMode | null>(null);
  const [workbenchChallenge, setWorkbenchChallenge] = useState<Challenge | null>(null);
  const [activeDuel, setActiveDuel] = useState<WeeklyDuel | null>(null);
  const [offlineStudyMode, setOfflineStudyMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (raw) {
        const merged: UserProgress = {
          ...DEFAULT_PROGRESS,
          ...(JSON.parse(raw) as Partial<UserProgress>),
        };
        const syncedElo = calculateFinalEloBreakdown({
          completedChallengeIds: merged.completedChallengeIds,
          challenges: CHALLENGES,
          xp: merged.xp,
          streakDays: merged.streakDays,
          wonDuelIds: merged.wonDuelIds,
          duels: WEEKLY_DUELS,
        }).finalElo;
        return { ...merged, elo: syncedElo };
      }
    } catch {}
    return DEFAULT_PROGRESS;
  });

  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FORUM_KEY);
      if (raw) return JSON.parse(raw) as ForumPost[];
    } catch {}
    return INITIAL_FORUM_POSTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
      const cachedChallenges = CHALLENGES.filter((c) =>
        progress.cachedLanguages.includes(c.language)
      );
      localStorage.setItem(STORAGE_OFFLINE_CHALLENGES_KEY, JSON.stringify(cachedChallenges));
    } catch {}
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FORUM_KEY, JSON.stringify(forumPosts));
    } catch {}
  }, [forumPosts]);

  // Hydrate cloud profile stats/tier/plan once per signed-in user session
  useEffect(() => {
    if (!user) {
      hydratedUserIdRef.current = null;
      return;
    }
    if (!userAccount?.signupCompleted) return;
    if (hydratedUserIdRef.current === userAccount.uid) return;
    hydratedUserIdRef.current = userAccount.uid;

    setProgress((prev) => {
      const nextXp = Math.max(prev.xp, userAccount.xp || 0);
      const nextStreak = Math.max(prev.streakDays, userAccount.streakDays || 0);
      const computedElo = calculateFinalEloBreakdown({
        completedChallengeIds: prev.completedChallengeIds,
        challenges: CHALLENGES,
        xp: nextXp,
        streakDays: nextStreak,
        wonDuelIds: prev.wonDuelIds,
        duels: WEEKLY_DUELS,
      }).finalElo;
      return {
        ...prev,
        xp: nextXp,
        streakDays: nextStreak,
        elo: Math.max(computedElo, userAccount.elo || 0),
        targetJobLevel: userAccount.targetJobLevel || prev.targetJobLevel,
        activePlan: userAccount.activePlan || prev.activePlan,
      };
    });
  }, [user, userAccount]);

  // Sync updated progress to Firestore whenever a signed-up user updates XP/ELO/streak/level/plan
  useEffect(() => {
    if (!userAccount?.signupCompleted) return;
    const sameStats =
      userAccount.xp === progress.xp &&
      userAccount.elo === progress.elo &&
      userAccount.streakDays === progress.streakDays &&
      userAccount.targetJobLevel === progress.targetJobLevel &&
      userAccount.activePlan === progress.activePlan;
    if (sameStats) return;

    void syncProgressToCloud({
      xp: progress.xp,
      elo: progress.elo,
      streakDays: progress.streakDays,
      targetJobLevel: progress.targetJobLevel,
      activePlan: progress.activePlan,
    }).catch(() => {
      // Errors handled via structured ErrorBoundary / console telemetry
    });
  }, [
    progress.xp,
    progress.elo,
    progress.streakDays,
    progress.targetJobLevel,
    progress.activePlan,
    userAccount,
    syncProgressToCloud,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('codeforge_theme', next);
    } catch {}
  };

  const handleDownloadPack = (lang: LanguageId) => {
    setProgress((prev) => {
      if (prev.cachedLanguages.includes(lang)) return prev;
      return {
        ...prev,
        cachedLanguages: [...prev.cachedLanguages, lang],
      };
    });
    showToast(`Cached ${lang.toUpperCase()} lessons & test suites for offline study.`);
  };

  const handleRemovePack = (lang: LanguageId) => {
    setProgress((prev) => ({
      ...prev,
      cachedLanguages: prev.cachedLanguages.filter((l) => l !== lang),
    }));
    showToast(`Removed ${lang.toUpperCase()} offline pack.`);
  };

  const handleSetNodeStatus = (nodeId: string, status: RoadmapNodeStatus) => {
    setProgress((prev) => {
      const nextDone = prev.completedRoadmapNodes.filter((id) => id !== nodeId);
      const nextInProg = prev.inProgressRoadmapNodes.filter((id) => id !== nodeId);
      if (status === 'done') nextDone.push(nodeId);
      else if (status === 'in_progress') nextInProg.push(nodeId);
      return {
        ...prev,
        completedRoadmapNodes: nextDone,
        inProgressRoadmapNodes: nextInProg,
      };
    });
  };

  const handleChallengePassed = (
    challenge: Challenge,
    duel?: WeeklyDuel | null,
    elapsedSec = 0
  ) => {
    setProgress((prev) => {
      const alreadySolved = prev.completedChallengeIds.includes(challenge.id);
      const earnedXp = alreadySolved ? PRACTICE_REPEAT_EXP : QUESTION_SOLVE_EXP;
      const streakIncreased = !prev.weekHistory[6];
      const newStreak = streakIncreased ? prev.streakDays + 1 : prev.streakDays;
      const nextWeek = [...prev.weekHistory];
      nextWeek[6] = true;

      const nextCompletedIds = alreadySolved
        ? prev.completedChallengeIds
        : [...prev.completedChallengeIds, challenge.id];
      const nextXp = prev.xp + earnedXp;

      let nextWonDuels = prev.wonDuelIds;
      let duelWonNow = false;

      if (duel) {
        const beatOpponent = elapsedSec <= duel.opponentTargetSeconds;
        if (!prev.wonDuelIds.includes(duel.id) && beatOpponent) {
          nextWonDuels = [...prev.wonDuelIds, duel.id];
          duelWonNow = true;
        }
      }

      const breakdown = calculateFinalEloBreakdown({
        completedChallengeIds: nextCompletedIds,
        challenges: CHALLENGES,
        xp: nextXp,
        streakDays: newStreak,
        wonDuelIds: nextWonDuels,
        duels: WEEKLY_DUELS,
      });

      const diffEloGain = alreadySolved ? 0 : getDifficultyElo(challenge.difficulty);
      const streakNotice = streakIncreased ? ` · +${STREAK_ELO_PER_DAY} Streak ELO` : '';

      if (duel) {
        const beatOpponent = elapsedSec <= duel.opponentTargetSeconds;
        if (duelWonNow) {
          showToast(
            `Duel Won vs. ${duel.opponentName}! +${earnedXp} EXP · +${duel.eloStake} Duel ELO${
              diffEloGain > 0 ? ` · +${diffEloGain} Difficulty ELO` : ''
            } · Final ELO: ${breakdown.finalElo}`
          );
        } else if (!beatOpponent) {
          showToast(
            `Duel finished in ${elapsedSec}s! +${earnedXp} EXP earned · Final ELO: ${breakdown.finalElo} (beat ${duel.opponentTargetSeconds}s for +${duel.eloStake} Duel ELO).`
          );
        } else {
          showToast(
            `Duel rematch passed! +${earnedXp} EXP · Final ELO: ${breakdown.finalElo}`
          );
        }
      } else {
        showToast(
          alreadySolved
            ? `Practice passed! +${earnedXp} EXP added · Final ELO: ${breakdown.finalElo}`
            : `Solved! +${earnedXp} EXP · +${diffEloGain} Difficulty ELO${streakNotice} · Final ELO: ${breakdown.finalElo}`
        );
      }

      return {
        ...prev,
        xp: nextXp,
        dailyXp: prev.dailyXp + earnedXp,
        elo: breakdown.finalElo,
        streakDays: newStreak,
        weekHistory: nextWeek,
        completedChallengeIds: nextCompletedIds,
        wonDuelIds: nextWonDuels,
      };
    });
  };

  const handleCreatePost = (
    postInput: Omit<ForumPost, 'id' | 'timestamp' | 'upvotes' | 'replies'>
  ) => {
    const newPost: ForumPost = {
      ...postInput,
      id: `post-${Date.now()}`,
      timestamp: 'Just now',
      upvotes: 1,
      upvotedByUser: true,
      replies: [],
    };
    setForumPosts((prev) => [newPost, ...prev]);
    showToast('Published your post to the Community Forum.');
  };

  const handleToggleUpvote = (postId: string) => {
    setForumPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextUpvoted = !p.upvotedByUser;
        return {
          ...p,
          upvotedByUser: nextUpvoted,
          upvotes: p.upvotes + (nextUpvoted ? 1 : -1),
        };
      })
    );
  };

  const handleToggleBookmark = (postId: string) => {
    setForumPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p))
    );
  };

  const handleAddReply = (postId: string, body: string) => {
    setForumPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: userAccount?.displayName || 'You (Student)',
                  role: userAccount?.role || `${progress.targetJobLevel} Track`,
                  timestamp: 'Just now',
                  body,
                },
              ],
            }
          : p
      )
    );
  };

  const effectiveOffline = !networkOnline || offlineStudyMode;

  const openAuthPage = (mode: AuthPageMode) => {
    setWorkbenchChallenge(null);
    setActiveDuel(null);
    setAuthPageMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateSection = (sec: NavSection) => {
    setAuthPageMode(null);
    setWorkbenchChallenge(null);
    setActiveDuel(null);
    setActiveSection(sec);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        activeSection={activeSection}
        onSelectSection={navigateSection}
        onOpenWorkbench={() => {
          setAuthPageMode(null);
          setActiveDuel(null);
          setWorkbenchChallenge((prev) => prev ?? CHALLENGES[0]);
        }}
      />

      <StudyUtilityBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        progress={progress}
        networkOnline={networkOnline}
        offlineStudyMode={offlineStudyMode}
        onToggleOfflineStudyMode={() => {
          setOfflineStudyMode((prev) => !prev);
          showToast(
            !offlineStudyMode
              ? 'Switched to Offline Study Mode using locally cached language packs.'
              : 'Returned to Online Sync mode.'
          );
        }}
        onOpenOfflineManager={() => {
          setAuthPageMode(null);
          setWorkbenchChallenge(null);
          setActiveSection('pricing');
        }}
        onOpenAuthPage={openAuthPage}
      />

      <main className="pb-16">
        {authPageMode ? (
          <AuthPage
            initialMode={authPageMode}
            progress={progress}
            onBackToApp={() => setAuthPageMode(null)}
            onNotify={showToast}
          />
        ) : workbenchChallenge ? (
          <ChallengeWorkbench
            challenge={workbenchChallenge}
            allChallenges={CHALLENGES}
            isCompleted={progress.completedChallengeIds.includes(workbenchChallenge.id)}
            experienceLevel={progress.targetJobLevel}
            effectiveOffline={effectiveOffline}
            activeDuel={activeDuel}
            onSelectChallenge={(ch) => {
              setActiveDuel(null);
              setWorkbenchChallenge(ch);
            }}
            onClose={() => {
              setWorkbenchChallenge(null);
              setActiveDuel(null);
            }}
            onChallengePassed={handleChallengePassed}
          />
        ) : activeSection === 'curriculum' ? (
          <CurriculumSection
            challenges={CHALLENGES}
            progress={progress}
            onLaunchChallenge={(ch) => {
              setActiveDuel(null);
              setWorkbenchChallenge(ch);
            }}
            onExploreCareerLab={() => setActiveSection('career')}
            onOpenAuthPage={openAuthPage}
            isSignedUp={Boolean(userAccount?.signupCompleted)}
            onDownloadPack={handleDownloadPack}
            onSetNodeStatus={handleSetNodeStatus}
          />
        ) : activeSection === 'career' ? (
          <CareerLabSection
            challenges={CHALLENGES}
            progress={progress}
            effectiveOffline={effectiveOffline}
            onSetTargetJobLevel={(level: JobLevel) =>
              setProgress((prev) => ({ ...prev, targetJobLevel: level }))
            }
            onSetNodeStatus={handleSetNodeStatus}
            onLaunchChallenge={(ch) => {
              setActiveDuel(null);
              setWorkbenchChallenge(ch);
            }}
            onOpenAuthPage={openAuthPage}
          />
        ) : activeSection === 'arena' ? (
          <ArenaSection
            challenges={CHALLENGES}
            progress={progress}
            currentUserName={userAccount?.displayName}
            currentUserRole={userAccount?.role || `${progress.targetJobLevel} Track`}
            onStartDuel={(ch, duel) => {
              setActiveDuel(duel);
              setWorkbenchChallenge(ch);
            }}
          />
        ) : activeSection === 'community' ? (
          <CommunityForum
            posts={forumPosts}
            currentUserName={userAccount?.displayName}
            currentUserRole={userAccount?.role || `${progress.targetJobLevel} Track`}
            onCreatePost={handleCreatePost}
            onToggleUpvote={handleToggleUpvote}
            onToggleBookmark={handleToggleBookmark}
            onAddReply={handleAddReply}
          />
        ) : (
          <PricingAndOfflineSection
            progress={progress}
            offlineStudyMode={offlineStudyMode}
            onSelectPlan={(planId) => {
              setProgress((prev) => ({ ...prev, activePlan: planId }));
              showToast(`Switched active subscription tier to ${PLAN_DISPLAY_NAMES[planId]}.`);
            }}
            onDownloadPack={handleDownloadPack}
            onRemovePack={handleRemovePack}
            onToggleOfflineStudyMode={() => setOfflineStudyMode((prev) => !prev)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-slate-400">
          <p>CodeForge Engineering Academy · Multi-Language Practice & Career Tracks</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateSection('curriculum')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => navigateSection('career')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Career Lab
            </button>
            <button
              type="button"
              onClick={() => navigateSection('arena')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Duels & Leaderboard
            </button>
            <button
              type="button"
              onClick={() => navigateSection('community')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => navigateSection('pricing')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Pricing & Offline
            </button>
            <button
              type="button"
              onClick={() => openAuthPage('login')}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              Log In / Sign Up
            </button>
          </div>
        </div>
      </footer>

      {/* Live Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-1 rounded p-0.5 text-slate-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
