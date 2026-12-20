import React, { useMemo, useState } from 'react';
import { Award, Calculator, CheckCircle2, Swords, Trophy } from 'lucide-react';
import {
  Challenge,
  LanguageId,
  LeaderboardEntry,
  UserProgress,
  WeeklyDuel,
} from '../types';
import { INITIAL_LEADERBOARD, WEEKLY_DUELS } from '../data/careerAndCommunity';
import { LANGUAGE_TRACKS } from '../data/curriculum';
import {
  calculateFinalEloBreakdown,
  DIFFICULTY_ELO_MAP,
  EXP_TO_ELO_DIVISOR,
  QUESTION_SOLVE_EXP,
  STREAK_ELO_PER_DAY,
} from '../utils/rankingCalculator';

interface ArenaSectionProps {
  challenges: Challenge[];
  progress: UserProgress;
  currentUserName?: string;
  currentUserRole?: string;
  onStartDuel: (challenge: Challenge, duel: WeeklyDuel) => void;
}

export const ArenaSection: React.FC<ArenaSectionProps> = ({
  challenges,
  progress,
  currentUserName,
  currentUserRole,
  onStartDuel,
}) => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'duels'>('leaderboard');
  const [langFilter, setLangFilter] = useState<LanguageId | 'all'>('all');
  const [sortBy, setSortBy] = useState<'elo' | 'weeklyXp'>('elo');

  const eloBreakdown = useMemo(
    () =>
      calculateFinalEloBreakdown({
        completedChallengeIds: progress.completedChallengeIds,
        challenges,
        xp: progress.xp,
        streakDays: progress.streakDays,
        wonDuelIds: progress.wonDuelIds,
        duels: WEEKLY_DUELS,
      }),
    [
      progress.completedChallengeIds,
      progress.xp,
      progress.streakDays,
      progress.wonDuelIds,
      challenges,
    ]
  );

  const globalRankingPosition = useMemo(() => {
    const allElos = [...INITIAL_LEADERBOARD.map((e) => e.elo), eloBreakdown.finalElo].sort(
      (a, b) => b - a
    );
    return {
      rank: allElos.indexOf(eloBreakdown.finalElo) + 1,
      total: allElos.length,
    };
  }, [eloBreakdown.finalElo]);

  const rankedRows = useMemo(() => {
    const userRow: LeaderboardEntry = {
      id: 'current-user',
      name: currentUserName ? `${currentUserName} (You)` : 'You (Current Session)',
      role: currentUserRole || `${progress.targetJobLevel} Track`,
      primaryLanguage: 'typescript',
      elo: eloBreakdown.finalElo,
      weeklyXp: progress.xp,
      solvedCount: progress.completedChallengeIds.length,
      streakDays: progress.streakDays,
      isCurrentUser: true,
    };

    const combined = [...INITIAL_LEADERBOARD, userRow].filter(
      (entry) => langFilter === 'all' || entry.primaryLanguage === langFilter
    );

    return combined.sort((a, b) =>
      sortBy === 'elo' ? b.elo - a.elo : b.weeklyXp - a.weeklyXp
    );
  }, [progress, eloBreakdown.finalElo, langFilter, sortBy, currentUserName, currentUserRole]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Competitive Engineering · Live Final ELO Standings
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Global Leaderboard & Weekly Duels
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Every solved challenge awards {QUESTION_SOLVE_EXP} EXP plus Difficulty ELO (+{DIFFICULTY_ELO_MAP.Foundations} Beginner, +{DIFFICULTY_ELO_MAP.Intermediate} Intermediate, +{DIFFICULTY_ELO_MAP.Advanced} Difficult). Combined with your streak bonus, your Final ELO determines your global rank.
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('leaderboard')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'leaderboard'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            Global Leaderboard
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('duels')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'duels'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Swords className="h-3.5 w-3.5" aria-hidden="true" />
            Weekly Coding Duels
          </button>
        </div>
      </div>

      {activeTab === 'leaderboard' ? (
        <div className="mt-6 space-y-6">
          {/* Transparent Final ELO & Ranking Calculation System */}
          <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Final ELO & Ranking Calculation Formula
                </h2>
              </div>
              <p className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                Global Standing:{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-50">
                  #{globalRankingPosition.rank} of {globalRankingPosition.total}
                </strong>{' '}
                · Final ELO:{' '}
                <strong className="font-semibold text-blue-600 dark:text-blue-400">
                  {eloBreakdown.finalElo.toLocaleString()}
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-2 divide-y divide-slate-200 sm:grid-cols-5 sm:divide-x sm:divide-y-0 dark:divide-slate-800">
              <div className="p-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">Base Rating</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {eloBreakdown.baseElo.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Starting anchor
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">Difficulty ELO</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  +{eloBreakdown.difficultyElo.toLocaleString()}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {eloBreakdown.solvedCounts.beginner}×100 · {eloBreakdown.solvedCounts.intermediate}×250 · {eloBreakdown.solvedCounts.difficult}×500
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">EXP Contribution</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  +{eloBreakdown.expBonusElo.toLocaleString()}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {progress.xp.toLocaleString()} EXP ÷ {EXP_TO_ELO_DIVISOR}
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">Streak Bonus</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  +{eloBreakdown.streakElo.toLocaleString()}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {progress.streakDays}d × {STREAK_ELO_PER_DAY} ELO/day
                </p>
              </div>

              <div className="col-span-2 bg-slate-50/70 p-4 sm:col-span-1 dark:bg-slate-950/60">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Final ELO (Rank Score)
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {eloBreakdown.finalElo.toLocaleString()}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  +{eloBreakdown.duelElo} from duels
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-slate-50/50 px-5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
              Scoring rules: Solve any question = <strong className="text-slate-800 dark:text-slate-200">+100 EXP</strong> · Beginner = <strong className="text-slate-800 dark:text-slate-200">+100 ELO</strong> · Intermediate = <strong className="text-slate-800 dark:text-slate-200">+250 ELO</strong> · Difficult = <strong className="text-slate-800 dark:text-slate-200">+500 ELO</strong> · Daily Streak = <strong className="text-slate-800 dark:text-slate-200">+15 ELO/day</strong>.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLangFilter('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  langFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                All Tracks
              </button>
              {LANGUAGE_TRACKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLangFilter(l.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    langFilter === l.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Sort by:</span>
              <button
                type="button"
                onClick={() => setSortBy('elo')}
                className={`rounded-md px-2.5 py-1 font-medium ${
                  sortBy === 'elo'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Final ELO
              </button>
              <button
                type="button"
                onClick={() => setSortBy('weeklyXp')}
                className={`rounded-md px-2.5 py-1 font-medium ${
                  sortBy === 'weeklyXp'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Total EXP
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-4 py-3 font-medium">Rank</th>
                  <th className="px-4 py-3 font-medium">Engineer</th>
                  <th className="px-4 py-3 font-medium">Primary Stack</th>
                  <th className="px-4 py-3 text-right font-medium">Solved</th>
                  <th className="px-4 py-3 text-right font-medium">Streak</th>
                  <th className="px-4 py-3 text-right font-medium">Total EXP</th>
                  <th className="px-4 py-3 text-right font-medium">Final ELO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {rankedRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={
                      row.isCurrentUser
                        ? 'bg-blue-50/70 font-medium dark:bg-blue-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }
                  >
                    <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                      #{idx + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-900 dark:text-slate-50">{row.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{row.role}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs uppercase text-slate-600 dark:text-slate-300">
                      {row.primaryLanguage}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.solvedCount}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.streakDays}d
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.weeklyXp.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                      {row.elo.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WEEKLY_DUELS.map((duel) => {
            const challenge = challenges.find((c) => c.id === duel.challengeId) ?? challenges[0];
            const won = progress.wonDuelIds.includes(duel.id);

            return (
              <div
                key={duel.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{duel.weekLabel}</span>
                    <span className="font-mono tabular-nums">{duel.endsInLabel}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-50">
                    {duel.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {duel.language.toUpperCase()} · Stake: +{duel.eloStake} ELO
                  </p>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-slate-500 dark:text-slate-400">Matched Opponent</p>
                    <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                      {duel.opponentName} · {duel.opponentElo} ELO
                    </p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                      {duel.opponentRole} · Target time: {duel.opponentTargetSeconds}s
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {won ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Victory Claimed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      Open bracket
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onStartDuel(challenge, duel)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  >
                    <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                    {won ? 'Rematch Duel' : 'Enter Live Duel'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
