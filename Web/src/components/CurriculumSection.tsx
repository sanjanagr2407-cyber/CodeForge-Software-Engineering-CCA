import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Download,
  Map as MapIcon,
  Search,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  Challenge,
  Difficulty,
  LanguageId,
  RoadmapNodeStatus,
  UserProgress,
} from '../types';
import { LANGUAGE_TRACKS } from '../data/curriculum';
import { LANGUAGE_ROADMAPS } from '../data/roadmaps';
import { getDifficultyElo, getDifficultyLabel } from '../utils/rankingCalculator';
import { RoadmapGraph } from './RoadmapGraph';
import { AuthPageMode } from './AuthPage';

interface CurriculumSectionProps {
  challenges: Challenge[];
  progress: UserProgress;
  onLaunchChallenge: (challenge: Challenge) => void;
  onExploreCareerLab: () => void;
  onOpenAuthPage: (mode: AuthPageMode) => void;
  isSignedUp?: boolean;
  onDownloadPack: (lang: LanguageId) => void;
  onSetNodeStatus: (nodeId: string, status: RoadmapNodeStatus) => void;
}

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({
  challenges,
  progress,
  onLaunchChallenge,
  onExploreCareerLab,
  onOpenAuthPage,
  isSignedUp = false,
  onDownloadPack,
  onSetNodeStatus,
}) => {
  const [activeRoadmapLang, setActiveRoadmapLang] = useState<LanguageId>('cpp');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeRoadmap = useMemo(
    () =>
      LANGUAGE_ROADMAPS.find((r) => r.languageId === activeRoadmapLang) ??
      LANGUAGE_ROADMAPS[0],
    [activeRoadmapLang]
  );

  const filteredChallenges = useMemo(() => {
    const rank: Record<Difficulty, number> = {
      Foundations: 0,
      Intermediate: 1,
      Advanced: 2,
    };
    return challenges
      .filter((ch) => {
        if (selectedLanguage !== 'all' && ch.language !== selectedLanguage) return false;
        if (selectedDifficulty !== 'all' && ch.difficulty !== selectedDifficulty) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            ch.title.toLowerCase().includes(q) ||
            ch.summary.toLowerCase().includes(q) ||
            ch.skillPillar.toLowerCase().includes(q) ||
            ch.language.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => rank[a.difficulty] - rank[b.difficulty]);
  }, [challenges, selectedLanguage, selectedDifficulty, searchQuery]);

  const completedCount = progress.completedChallengeIds.length;
  const totalRoadmapNodes = useMemo(
    () =>
      LANGUAGE_ROADMAPS.reduce(
        (acc, rm) => acc + rm.stages.reduce((sAcc, st) => sAcc + st.nodes.length, 0),
        0
      ),
    []
  );
  const completedRoadmapNodesCount = useMemo(() => {
    const solvedIds = new Set(progress.completedRoadmapNodes);
    LANGUAGE_ROADMAPS.forEach((rm) =>
      rm.stages.forEach((st) =>
        st.nodes.forEach((n) => {
          if (n.challengeId && progress.completedChallengeIds.includes(n.challengeId)) {
            solvedIds.add(n.id);
          }
        })
      )
    );
    return solvedIds.size;
  }, [progress.completedRoadmapNodes, progress.completedChallengeIds]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Split styled with roadmap.sh blueprint grid clarity */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="bg-roadmap-grid flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Developer Roadmaps · Multi-Language Practice · Job-Level Progression
            </p>
            <h1 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] [text-wrap:balance] dark:text-slate-50">
              Follow interactive language roadmaps and sharpen production skills.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Explore step-by-step developer roadmaps across TypeScript, Python, Rust, Go, SQL, and C++. Click any roadmap node to track progress, solve interactive coding challenges, run instant AI bug scans, or study offline.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#interactive-roadmap"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <MapIcon className="h-4 w-4" aria-hidden="true" />
              Explore Language Roadmaps
            </a>
            <button
              type="button"
              onClick={onExploreCareerLab}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              View Job-Level Career Lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAuthPage(isSignedUp ? 'login' : 'signup')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/60"
            >
              <UserPlus className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {isSignedUp ? 'Account Cloud Synced' : 'Log In / Sign Up'}
            </button>
          </div>
        </div>

        <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-5 dark:border-slate-800">
          {!heroImgFailed ? (
            <img
              src="/assets/aistudio/image_2b3f7d4d.png"
              alt="Developer typing code in a dark editor on a laptop workstation"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover lg:h-full"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-center text-slate-200">
              <Code2 className="h-10 w-10 text-blue-400" />
              <p className="mt-3 text-sm font-medium">Interactive Coding Studio</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="text-xs font-medium text-amber-300">
              Structured Roadmaps · Live Workbench · AI Bug Scan
            </p>
            <p className="mt-1 text-base font-semibold">
              Click any topic node to inspect concepts, update progress, and run live tests.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Progress Strip below hero split */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Roadmap Nodes Done</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {completedRoadmapNodesCount}{' '}
            <span className="text-sm font-normal text-slate-500">/ {totalRoadmapNodes}</span>
          </p>
        </div>
        <div className="p-4 sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Challenges Solved</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {completedCount}{' '}
            <span className="text-sm font-normal text-slate-500">/ {challenges.length}</span>
          </p>
        </div>
        <div className="p-4 sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total EXP & Final ELO</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {progress.xp.toLocaleString()} EXP{' '}
            <span className="text-sm font-normal text-slate-500">· {progress.elo.toLocaleString()} ELO</span>
          </p>
        </div>
        <div className="p-4 sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Study Streak</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {progress.streakDays} days
          </p>
        </div>
      </div>

      {/* roadmap.sh Style Skill / Language Roadmap Directory */}
      <div id="interactive-roadmap" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Skill & Language Roadmaps
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Choose a programming language roadmap below to inspect its interactive dependency graph or cache it offline.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANGUAGE_TRACKS.map((track) => {
            const trackRoadmap = LANGUAGE_ROADMAPS.find((r) => r.languageId === track.id);
            const roadmapNodes = trackRoadmap
              ? trackRoadmap.stages.flatMap((s) => s.nodes)
              : [];
            const doneNodes = roadmapNodes.filter(
              (n) =>
                progress.completedRoadmapNodes.includes(n.id) ||
                (n.challengeId && progress.completedChallengeIds.includes(n.challengeId))
            ).length;
            const isSelected = activeRoadmapLang === track.id;
            const isCached = progress.cachedLanguages.includes(track.id);

            return (
              <div
                key={track.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 dark:border-blue-500 dark:bg-blue-950/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveRoadmapLang(track.id);
                    setSelectedLanguage(track.id);
                  }}
                  className="text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                      {track.name}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {doneNodes}/{roadmapNodes.length} nodes
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {track.paradigm} · {track.useCases}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {track.tagline}
                  </p>
                </button>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveRoadmapLang(track.id)}
                    className={`font-semibold ${
                      isSelected
                        ? 'text-blue-700 dark:text-blue-400'
                        : 'text-slate-700 hover:text-blue-600 dark:text-slate-300'
                    }`}
                  >
                    {isSelected ? 'Viewing roadmap below' : 'Open roadmap graph'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onDownloadPack(track.id)}
                    className={`inline-flex items-center gap-1 font-medium ${
                      isCached
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {isCached ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Offline ready</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cache ({track.packSizeKb} KB)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Visual Flowchart for the selected language */}
        <div className="mt-6">
          <RoadmapGraph
            key={activeRoadmap.languageId}
            title={activeRoadmap.title}
            description={activeRoadmap.description}
            stages={activeRoadmap.stages}
            challenges={challenges}
            progress={progress}
            onSetNodeStatus={onSetNodeStatus}
            onLaunchChallenge={onLaunchChallenge}
          />
        </div>
      </div>

      {/* Interactive Challenges Directory */}
      <div className="mt-12">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Interactive Coding Challenges
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Jump straight into any challenge in the live workbench with automated tests and AI bug scanning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search challenges or skills..."
                aria-label="Search challenges"
                className="w-56 rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['all', 'Foundations', 'Intermediate', 'Advanced'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedDifficulty(level)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    selectedDifficulty === level
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {level === 'all' ? 'All Levels' : getDifficultyLabel(level)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Language Segmented Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedLanguage('all')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedLanguage === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            All Languages
          </button>
          {LANGUAGE_TRACKS.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setSelectedLanguage(lang.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedLanguage === lang.id
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>

        {filteredChallenges.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              No challenges match your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedLanguage('all');
                setSelectedDifficulty('all');
                setSearchQuery('');
              }}
              className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredChallenges.map((ch) => {
              const isSolved = progress.completedChallengeIds.includes(ch.id);
              const isOfflineReady = progress.cachedLanguages.includes(ch.language);
              const langName =
                LANGUAGE_TRACKS.find((l) => l.id === ch.language)?.name ?? ch.language;

              return (
                <article
                  key={ch.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {langName} · {getDifficultyLabel(ch.difficulty)} · {ch.jobLevel} Tier
                      </span>
                      <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                        +{ch.xpReward} EXP · +{getDifficultyElo(ch.difficulty)} ELO · {ch.estimatedMinutes}m
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {ch.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {ch.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    <div className="flex items-center gap-3 text-xs">
                      {isSolved ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Completed
                        </span>
                      ) : (
                        <span className="text-slate-500 dark:text-slate-400">
                          {ch.skillPillar}
                        </span>
                      )}
                      {isOfflineReady && (
                        <>
                          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                          <span className="text-slate-500 dark:text-slate-400">Offline cached</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onLaunchChallenge(ch)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {isSolved ? 'Review in Workbench' : 'Solve Challenge'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
