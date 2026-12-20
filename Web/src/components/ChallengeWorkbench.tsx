import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  Clock,
  Lightbulb,
  Play,
  RotateCcw,
  Swords,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  AIReviewResult,
  Challenge,
  ExecutionOutput,
  JobLevel,
  WeeklyDuel,
} from '../types';
import { LANGUAGE_TRACKS } from '../data/curriculum';
import { runChallengeTests } from '../utils/codeRunner';
import { getDifficultyElo, getDifficultyLabel } from '../utils/rankingCalculator';

interface ChallengeWorkbenchProps {
  challenge: Challenge;
  allChallenges: Challenge[];
  isCompleted: boolean;
  experienceLevel: JobLevel;
  effectiveOffline: boolean;
  activeDuel?: WeeklyDuel | null;
  onSelectChallenge: (challenge: Challenge) => void;
  onClose: () => void;
  onChallengePassed: (challenge: Challenge, duel?: WeeklyDuel | null, elapsedSec?: number) => void;
}

export const ChallengeWorkbench: React.FC<ChallengeWorkbenchProps> = ({
  challenge,
  allChallenges,
  isCompleted,
  experienceLevel,
  effectiveOffline,
  activeDuel,
  onSelectChallenge,
  onClose,
  onChallengePassed,
}) => {
  const [code, setCode] = useState(challenge.starterCode);
  const [output, setOutput] = useState<ExecutionOutput | null>(null);
  const [activeOutputTab, setActiveOutputTab] = useState<'tests' | 'ai'>('tests');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiReview, setAiReview] = useState<AIReviewResult | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Sync editor when switching challenges
  useEffect(() => {
    setCode(challenge.starterCode);
    setOutput(null);
    setAiReview(null);
    setAiError(null);
    setShowSolution(false);
    setElapsedSeconds(0);
    setActiveOutputTab('tests');
  }, [challenge.id, challenge.starterCode]);

  // Live timer (especially meaningful for Weekly Coding Duels)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [challenge.id]);

  const langTrack = useMemo(
    () => LANGUAGE_TRACKS.find((l) => l.id === challenge.language),
    [challenge.language]
  );

  const lineNumbers = useMemo(() => {
    const lines = code.split('\n').length;
    return Array.from({ length: Math.max(lines, 12) }, (_, i) => i + 1);
  }, [code]);

  const handleRunTests = () => {
    const result = runChallengeTests(challenge, code);
    setOutput(result);
    setActiveOutputTab('tests');
    if (result.allPassed) {
      onChallengePassed(challenge, activeDuel, elapsedSeconds);
    }
  };

  const handleRequestAIReview = async () => {
    setActiveOutputTab('ai');
    if (effectiveOffline) {
      setAiError(
        'Offline Study Mode is active. Reconnect or disable Offline Mode to run cloud AI bug diagnostics—your local test runner continues to work offline.'
      );
      return;
    }

    setAiLoading(true);
    setAiError(null);

    try {
      const testSummary = output
        ? output.allPassed
          ? `All ${output.results.length} test cases passed.`
          : output.errorMessage ||
            `${output.results.filter((r) => r.passed).length}/${output.results.length} tests passed.`
        : 'Tests have not been run yet.';

      const res = await fetch('/api/ai/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: langTrack?.name ?? challenge.language,
          challengeTitle: challenge.title,
          challengePrompt: challenge.prompt,
          userCode: code,
          testSummary,
          experienceLevel,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI review failed.');
      }
      setAiReview(data as AIReviewResult);
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AI review service.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + '  ' + code.substring(end);
      setCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const opponentPct = activeDuel
    ? Math.min(95, Math.round((elapsedSeconds / activeDuel.opponentTargetSeconds) * 100))
    : 0;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Workbench Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Catalog
          </button>

          <select
            aria-label="Switch challenge"
            value={challenge.id}
            onChange={(e) => {
              const found = allChallenges.find((c) => c.id === e.target.value);
              if (found) onSelectChallenge(found);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {allChallenges.map((c) => (
              <option key={c.id} value={c.id}>
                {c.language.toUpperCase()} — {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDuration(elapsedSeconds)}
          </span>
          <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
            +{challenge.xpReward} EXP · +{getDifficultyElo(challenge.difficulty)} ELO
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Solved
            </span>
          )}
        </div>
      </div>

      {/* Live Duel Banner if active */}
      {activeDuel && (
        <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-amber-300 bg-amber-50/70 p-4 sm:flex-row sm:items-center dark:border-amber-800 dark:bg-amber-950/30">
          <div className="flex items-start gap-3">
            <Swords className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Weekly Coding Duel: vs. {activeDuel.opponentName} ({activeDuel.opponentElo} ELO)
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Pass all assertions faster than {activeDuel.opponentTargetSeconds}s to win +{activeDuel.eloStake} ELO.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-56">
            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span>Opponent pace</span>
              <span className="font-mono tabular-nums">{opponentPct}%</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-amber-200 dark:bg-amber-900">
              <div
                className="h-full rounded-full bg-amber-600 transition-all dark:bg-amber-400"
                style={{ width: `${opponentPct}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Split-Pane Studio: Left Lesson/Spec, Right Editor & Results */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Pane: Concept & Specification */}
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {langTrack?.name} · {getDifficultyLabel(challenge.difficulty)} · {challenge.jobLevel} Tier · {challenge.skillPillar}
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {challenge.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {challenge.prompt}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Concept Briefing: {challenge.lessonTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {challenge.lessonBody}
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              <code>{challenge.lessonSnippet}</code>
            </pre>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Verification Test Cases
            </h2>
            <ul className="mt-2.5 space-y-2.5">
              {challenge.testCases.map((tc) => (
                <li
                  key={tc.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <p className="font-medium text-slate-800 dark:text-slate-200">{tc.description}</p>
                  <p className="mt-1 font-mono text-slate-600 dark:text-slate-400">
                    Input: {tc.inputLabel} → Expected: {JSON.stringify(tc.expected)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Pane: Code Editor + Output / AI Feedback */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 dark:border-slate-800">
            {/* Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
              <span className="font-mono text-xs text-slate-300">
                solution.{challenge.language === 'typescript' ? 'ts' : challenge.language === 'python' ? 'py' : challenge.language === 'rust' ? 'rs' : challenge.language}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution((prev) => !prev);
                    if (!showSolution) setCode(challenge.solutionCode);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  {showSolution ? 'Reference Loaded' : 'Load Reference'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCode(challenge.starterCode);
                    setOutput(null);
                    setShowSolution(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            {/* Code Textarea with Line Numbers */}
            <div className="flex min-h-[290px] font-mono text-xs leading-6">
              <div
                aria-hidden="true"
                className="select-none border-r border-slate-800 bg-slate-900/60 px-3 py-3 text-right text-slate-500 tabular-nums"
              >
                {lineNumbers.map((num) => (
                  <div key={num}>{num}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                aria-label="Code editor"
                className="min-h-[290px] w-full resize-y bg-slate-950 p-3 font-mono text-xs leading-6 text-slate-100 focus:outline-none"
              />
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-4 py-3">
              <span className="text-xs text-slate-400">
                {effectiveOffline
                  ? 'Offline Mode: Local verifier active'
                  : 'Ready to execute tests or run AI diagnostics'}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRequestAIReview}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-700 disabled:opacity-60"
                >
                  <Bot className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {aiLoading ? 'Scanning Code...' : 'AI Feedback & Bug Scan'}
                </button>
                <button
                  type="button"
                  onClick={handleRunTests}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Run Tests
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Output & AI Diagnostics Panel */}
          <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-1 border-b border-slate-200 px-4 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveOutputTab('tests')}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 text-xs font-semibold transition-colors ${
                  activeOutputTab === 'tests'
                    ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-slate-50'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                Test Output
              </button>
              <button
                type="button"
                onClick={() => setActiveOutputTab('ai')}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 text-xs font-semibold transition-colors ${
                  activeOutputTab === 'ai'
                    ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-slate-50'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                AI Bug Diagnostics
              </button>
            </div>

            <div className="p-5">
              {activeOutputTab === 'tests' ? (
                !output ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Click <strong>Run Tests</strong> to execute assertions against your code.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {output.allPassed ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                              PASSED — All assertions satisfied (+{challenge.xpReward} EXP · +{getDifficultyElo(challenge.difficulty)} Difficulty ELO)
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                            <span className="text-sm font-semibold text-red-700 dark:text-red-400">
                              FAILED — Review test output or run AI Bug Scan
                            </span>
                          </>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {output.modeNote}
                      </span>
                    </div>

                    {output.errorMessage && (
                      <div className="rounded-lg border border-red-200 bg-red-50 p-3 font-mono text-xs text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                        {output.errorMessage}
                      </div>
                    )}

                    {output.results.length > 0 && (
                      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                        {output.results.map((r) => (
                          <div key={r.id} className="flex flex-col gap-1 p-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <span
                                className={`mr-2 font-mono font-semibold ${
                                  r.passed
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-red-700 dark:text-red-400'
                                }`}
                              >
                                {r.passed ? '[PASS]' : '[FAIL]'}
                              </span>
                              <span className="font-medium text-slate-800 dark:text-slate-200">
                                {r.description}
                              </span>
                              {!r.passed && (
                                <p className="mt-1 font-mono text-slate-600 dark:text-slate-400">
                                  Expected: {r.expectedLabel} · Got: {r.actualLabel}
                                </p>
                              )}
                            </div>
                            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                              {r.durationMs} ms
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {output.logs.length > 0 && (
                      <div className="rounded-lg bg-slate-100 p-3 font-mono text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                        {output.logs.map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              ) : (
                <div>
                  {aiLoading ? (
                    <div className="space-y-3">
                      <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-16 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                    </div>
                  ) : aiError ? (
                    <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">AI Review Unavailable</p>
                        <p className="mt-1">{aiError}</p>
                      </div>
                    </div>
                  ) : !aiReview ? (
                    <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Run <strong>AI Feedback & Bug Scan</strong> to inspect edge cases, complexity, and personalized tips for your {experienceLevel} track.
                      </p>
                      <button
                        type="button"
                        onClick={handleRequestAIReview}
                        className="whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Analyze Current Code
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 text-sm">
                      <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                        {aiReview.summary}
                      </p>

                      <div className="flex flex-wrap gap-4 border-y border-slate-200 py-3 text-xs dark:border-slate-800">
                        <span>
                          Time: <strong className="font-mono text-slate-900 dark:text-slate-100">{aiReview.complexity?.time}</strong>
                        </span>
                        <span>
                          Space: <strong className="font-mono text-slate-900 dark:text-slate-100">{aiReview.complexity?.space}</strong>
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">
                          {aiReview.complexity?.note}
                        </span>
                      </div>

                      {aiReview.bugs && aiReview.bugs.length > 0 && (
                        <div>
                          <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Identified Bugs & Improvements
                          </h3>
                          <ul className="mt-2 space-y-2">
                            {aiReview.bugs.map((bug, idx) => (
                              <li
                                key={idx}
                                className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono font-semibold text-red-700 dark:text-red-400">
                                    {bug.severity.toUpperCase()} · {bug.lineHint}
                                  </span>
                                </div>
                                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                                  {bug.issue}
                                </p>
                                <p className="mt-1 text-slate-600 dark:text-slate-400">
                                  Fix: {bug.fixSuggestion}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {aiReview.strengths && aiReview.strengths.length > 0 && (
                        <div>
                          <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Strengths
                          </h3>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-300">
                            {aiReview.strengths.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 text-xs text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
                        <strong>Next Hint:</strong> {aiReview.nextHint}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
