import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
} from 'lucide-react';
import {
  AICareerRoadmap,
  Challenge,
  JobLevel,
  LanguageId,
  RoadmapNodeStatus,
  SkillPillar,
  UserProgress,
} from '../types';
import { JOB_LEVEL_SPECS } from '../data/careerAndCommunity';
import { LANGUAGE_TRACKS } from '../data/curriculum';
import { CAREER_FLOW_STAGES } from '../data/roadmaps';
import { getDifficultyElo, getDifficultyLabel } from '../utils/rankingCalculator';
import { RoadmapGraph } from './RoadmapGraph';
import { AccountProfilePanel } from './AccountProfilePanel';
import { AuthPageMode } from './AuthPage';

interface CareerLabSectionProps {
  challenges: Challenge[];
  progress: UserProgress;
  effectiveOffline: boolean;
  onSetTargetJobLevel: (level: JobLevel) => void;
  onSetNodeStatus: (nodeId: string, status: RoadmapNodeStatus) => void;
  onLaunchChallenge: (challenge: Challenge) => void;
  onOpenAuthPage: (mode: AuthPageMode) => void;
}

const SKILL_PILLARS: SkillPillar[] = [
  'Algorithms & Data Structures',
  'Systems & Concurrency',
  'Production Debugging',
  'Data & Query Optimization',
];

export const CareerLabSection: React.FC<CareerLabSectionProps> = ({
  challenges,
  progress,
  effectiveOffline,
  onSetTargetJobLevel,
  onSetNodeStatus,
  onLaunchChallenge,
  onOpenAuthPage,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<JobLevel>(progress.targetJobLevel);
  const [selectedPillar, setSelectedPillar] = useState<SkillPillar | 'all'>('all');

  // Personalized Career Path Advisor state
  const [targetRole, setTargetRole] = useState('Senior Backend Systems Engineer');
  const [weeklyHours, setWeeklyHours] = useState(8);
  const [preferredLangs, setPreferredLangs] = useState<LanguageId[]>(['typescript', 'go']);
  const [focusPillar, setFocusPillar] = useState<SkillPillar>('Systems & Concurrency');
  const [aiRoadmap, setAiRoadmap] = useState<AICareerRoadmap | null>(null);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const activeSpec = useMemo(
    () => JOB_LEVEL_SPECS.find((s) => s.level === selectedLevel) ?? JOB_LEVEL_SPECS[0],
    [selectedLevel]
  );

  const levelDrills = useMemo(() => {
    return challenges.filter((c) => {
      if (c.jobLevel !== selectedLevel) return false;
      if (selectedPillar !== 'all' && c.skillPillar !== selectedPillar) return false;
      return true;
    });
  }, [challenges, selectedLevel, selectedPillar]);

  const deterministicRecommendation = useMemo(() => {
    const candidateDrills = challenges.filter(
      (c) =>
        (preferredLangs.includes(c.language) || c.skillPillar === focusPillar) &&
        !progress.completedChallengeIds.includes(c.id)
    );
    const remainingCount = Math.max(1, candidateDrills.length);
    const estWeeks = Math.max(2, Math.ceil((remainingCount * 3) / Math.max(2, weeklyHours / 2)));

    return {
      remainingCount,
      estWeeks,
      matchingDrills: candidateDrills.slice(0, 3),
    };
  }, [challenges, preferredLangs, focusPillar, progress.completedChallengeIds, weeklyHours]);

  const handleTogglePrefLang = (lang: LanguageId) => {
    setPreferredLangs((prev) =>
      prev.includes(lang) ? (prev.length > 1 ? prev.filter((l) => l !== lang) : prev) : [...prev, lang]
    );
  };

  const handleGenerateAIRoadmap = async () => {
    if (effectiveOffline) {
      setRoadmapError(
        'Offline Study Mode is active. Local deterministic recommendations remain available below.'
      );
      return;
    }

    setRoadmapLoading(true);
    setRoadmapError(null);
    try {
      const res = await fetch('/api/ai/career-path', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole,
          currentLevel: selectedLevel,
          primaryLanguages: preferredLangs,
          weeklyHours,
          focusPillar,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to generate career roadmap.');
      setAiRoadmap(data as AICareerRoadmap);
    } catch (err: unknown) {
      setRoadmapError(err instanceof Error ? err.message : 'Career advisor request failed.');
    } finally {
      setRoadmapLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Role-Based Roadmaps · Career & Competency Progression
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Job-Level & Skill Improvement Lab
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Dedicated to career advancement beyond syntax: inspect role benchmarks from Junior (L3) to Staff (L6+), navigate the visual career progression roadmap, and get a personalized skill path.
        </p>
      </div>

      {/* Role-Based Job-Level Directory */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          01. Role-Based Job Level Directory
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOB_LEVEL_SPECS.map((spec, idx) => {
            const isSelected = spec.level === selectedLevel;
            const tierChallenges = challenges.filter((c) => c.jobLevel === spec.level);
            const tierSolved = tierChallenges.filter((c) =>
              progress.completedChallengeIds.includes(c.id)
            ).length;

            return (
              <button
                key={spec.level}
                type="button"
                onClick={() => {
                  setSelectedLevel(spec.level);
                  onSetTargetJobLevel(spec.level);
                }}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-950/25'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Tier 0{idx + 1}</span>
                    <span className="font-mono tabular-nums">
                      {tierSolved}/{tierChallenges.length} drills
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-slate-50">
                    {spec.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {spec.yearsRange}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {spec.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Level Competency Rubric & Targeted Skill Drills */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
            <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{activeSpec.title} Competency Rubric</span>
          </div>
          <ul className="mt-4 space-y-3">
            {activeSpec.coreCompetencies.map((comp) => (
              <li key={comp} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>{comp}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Promotion Benchmark
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {activeSpec.promotionBenchmark}
            </p>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Priority Skill Improvement Pillars
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {activeSpec.recommendedPillars.join(' · ')}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                {selectedLevel} Skill Improvement Drills
              </h3>
            </div>

            <select
              aria-label="Filter by skill pillar"
              value={selectedPillar}
              onChange={(e) => setSelectedPillar(e.target.value as SkillPillar | 'all')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">All Skill Pillars</option>
              {SKILL_PILLARS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {levelDrills.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-slate-200 p-8 text-center dark:border-slate-800">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No drills match this pillar filter at the {selectedLevel} tier.
              </p>
              <button
                type="button"
                onClick={() => setSelectedPillar('all')}
                className="mt-3 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Show all {selectedLevel} drills
              </button>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {levelDrills.map((drill) => {
                const done = progress.completedChallengeIds.includes(drill.id);
                return (
                  <div
                    key={drill.id}
                    className="flex flex-col justify-between gap-3 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {drill.language.toUpperCase()} · {getDifficultyLabel(drill.difficulty)} · +{drill.xpReward} EXP · +{getDifficultyElo(drill.difficulty)} ELO · {drill.estimatedMinutes}m
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {drill.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {drill.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchChallenge(drill)}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                        done
                          ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                      }`}
                    >
                      {done ? 'Completed — Review' : 'Practice Drill'}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Career Level Roadmap Flowchart */}
      <div className="mt-10">
        <RoadmapGraph
          title="02. Engineering Career Progression Roadmap (L3 to L6+)"
          description="Follow how engineering expectations escalate from Junior foundations to Staff-level systems architecture."
          stages={CAREER_FLOW_STAGES}
          challenges={challenges}
          progress={progress}
          onSetNodeStatus={onSetNodeStatus}
          onLaunchChallenge={onLaunchChallenge}
        />
      </div>

      {/* Personalized Career Path Recommendations */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Personalized Career Path Advisor</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Tailored Promotion & Skill Roadmap
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Configure your goal role and study schedule for instant recommendations, or generate a custom AI roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateAIRoadmap}
            disabled={roadmapLoading}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            {roadmapLoading ? 'Building Roadmap...' : 'Generate AI Career Roadmap'}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label
                htmlFor="target-role-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Target Engineering Role
              </label>
              <select
                id="target-role-select"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option>Full-Stack Product Engineer</option>
                <option>Senior Backend Systems Engineer</option>
                <option>Data & Analytics Architect</option>
                <option>Low-Latency Infrastructure Engineer</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="focus-pillar-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Primary Skill Improvement Focus
              </label>
              <select
                id="focus-pillar-select"
                value={focusPillar}
                onChange={(e) => setFocusPillar(e.target.value as SkillPillar)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {SKILL_PILLARS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="weekly-hours-slider">Weekly Study Commitment</label>
                <span className="font-mono tabular-nums">{weeklyHours} hrs/week</span>
              </div>
              <input
                id="weekly-hours-slider"
                type="range"
                min={2}
                max={20}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Preferred Stack Languages
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {LANGUAGE_TRACKS.map((l) => {
                  const active = preferredLangs.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => handleTogglePrefLang(l.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {l.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
            {roadmapError && (
              <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                {roadmapError}
              </p>
            )}

            {aiRoadmap ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                    AI Roadmap: {aiRoadmap.recommendedTrack}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                    ~{aiRoadmap.estimatedWeeks} weeks · Focus: {aiRoadmap.focusLanguage}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {aiRoadmap.mentorAdvice}
                </p>
                <div className="space-y-2.5">
                  {aiRoadmap.milestones?.map((m, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {m.phase}: {m.title}
                      </p>
                      <p className="mt-1 text-slate-600 dark:text-slate-400">{m.outcome}</p>
                      <p className="mt-1 font-mono text-blue-700 dark:text-blue-400">
                        Recommended drill: {m.practiceDrill}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                    Recommended Next Path: {targetRole}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                    Est. {deterministicRecommendation.estWeeks} weeks at {weeklyHours}h/wk
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Based on your {progress.completedChallengeIds.length} completed challenges and focus on{' '}
                  <strong>{focusPillar}</strong>, start with these prioritized drills:
                </p>

                <div className="mt-4 space-y-2.5">
                  {deterministicRecommendation.matchingDrills.map((drill, idx) => (
                    <div
                      key={drill.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Step 0{idx + 1} · {drill.language.toUpperCase()} · {drill.jobLevel}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {drill.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLaunchChallenge(drill)}
                        className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Launch
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 04. User Account & Cloud Sync */}
      <AccountProfilePanel progress={progress} onOpenAuthPage={onOpenAuthPage} />
    </section>
  );
};
