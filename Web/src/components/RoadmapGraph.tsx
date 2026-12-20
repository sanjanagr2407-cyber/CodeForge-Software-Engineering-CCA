import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  GitBranch,
  X,
} from 'lucide-react';
import {
  Challenge,
  RoadmapNodeStatus,
  RoadmapStage,
  RoadmapTopicNode,
  UserProgress,
} from '../types';
import { getDifficultyElo } from '../utils/rankingCalculator';

interface RoadmapGraphProps {
  title: string;
  description: string;
  stages: RoadmapStage[];
  challenges: Challenge[];
  progress: UserProgress;
  onSetNodeStatus: (nodeId: string, status: RoadmapNodeStatus) => void;
  onLaunchChallenge: (challenge: Challenge) => void;
}

type StageLevelFilter = 'All' | 'Beginner' | 'Intermediate' | 'Advanced';

export const RoadmapGraph: React.FC<RoadmapGraphProps> = ({
  title,
  description,
  stages,
  challenges,
  progress,
  onSetNodeStatus,
  onLaunchChallenge,
}) => {
  const [selectedNode, setSelectedNode] = useState<RoadmapTopicNode | null>(null);
  const [focusedSubTopicId, setFocusedSubTopicId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<StageLevelFilter>('All');

  const getNodeStatus = (node: RoadmapTopicNode): RoadmapNodeStatus => {
    if (node.challengeId && progress.completedChallengeIds.includes(node.challengeId)) {
      return 'done';
    }
    if (progress.completedRoadmapNodes.includes(node.id)) {
      return 'done';
    }
    if (progress.inProgressRoadmapNodes.includes(node.id)) {
      return 'in_progress';
    }
    return 'pending';
  };

  const visibleStages = useMemo(() => {
    if (levelFilter === 'All') return stages;
    return stages.filter((s) => s.level === levelFilter);
  }, [stages, levelFilter]);

  const allNodes = useMemo(() => stages.flatMap((s) => s.nodes), [stages]);
  const doneCount = useMemo(
    () => allNodes.filter((n) => getNodeStatus(n) === 'done').length,
    [allNodes, progress]
  );
  const inProgressCount = useMemo(
    () => allNodes.filter((n) => getNodeStatus(n) === 'in_progress').length,
    [allNodes, progress]
  );
  const completionPct =
    allNodes.length > 0 ? Math.round((doneCount / allNodes.length) * 100) : 0;

  const selectedChallenge = selectedNode?.challengeId
    ? challenges.find((c) => c.id === selectedNode.challengeId)
    : undefined;

  const selectedStatus = selectedNode ? getNodeStatus(selectedNode) : 'pending';

  const openNodeDrawer = (node: RoadmapTopicNode, subTopicId?: string) => {
    setSelectedNode(node);
    setFocusedSubTopicId(subTopicId ?? node.subTopics[0]?.id ?? null);
  };

  const renderTopicFlowBox = (node: RoadmapTopicNode) => {
    const status = getNodeStatus(node);
    const linkedChallenge = node.challengeId
      ? challenges.find((c) => c.id === node.challengeId)
      : undefined;

    return (
      <div className="w-full space-y-2">
        <button
          type="button"
          onClick={() => openNodeDrawer(node)}
          className={`group flex w-full items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
            status === 'done'
              ? 'border-emerald-600 bg-emerald-50/95 dark:border-emerald-500 dark:bg-emerald-950/50'
              : status === 'in_progress'
              ? 'border-blue-600 bg-blue-50/95 dark:border-blue-400 dark:bg-blue-950/40'
              : 'border-slate-800 bg-amber-50 hover:bg-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-500 dark:hover:bg-slate-800/90'
          }`}
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
              {node.title}
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {linkedChallenge
                ? `Challenge · +${linkedChallenge.xpReward} EXP · +${getDifficultyElo(linkedChallenge.difficulty)} ELO`
                : `${node.subTopics.length} sub-topics`}
              {' · '}
              <span className="font-medium">
                {status === 'done'
                  ? 'Done'
                  : status === 'in_progress'
                  ? 'In Progress'
                  : 'To Study'}
              </span>
            </p>
          </div>
          <StatusGlyph status={status} />
        </button>

        {/* Flowchart Sub-Topic Branch Nodes */}
        {node.subTopics.length > 0 && (
          <div className="pl-4">
            <div className="space-y-1.5">
              {node.subTopics.map((sub) => (
                <div key={sub.id} className="flex items-center gap-2">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    aria-hidden="true"
                    className="shrink-0 text-slate-400 dark:text-slate-600"
                  >
                    <path
                      d="M2 0 V8 H13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <button
                    type="button"
                    onClick={() => openNodeDrawer(node, sub.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-left text-xs transition-colors hover:border-blue-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 dark:hover:bg-slate-800"
                  >
                    <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                      {sub.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                      ex code
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Roadmap Header, Level Filter & Progress Strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-6 py-5 lg:flex-row lg:items-center dark:border-slate-800">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  levelFilter === lvl
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {lvl === 'All' ? 'All Stages' : lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {completionPct}% Complete
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
              {doneCount} Done
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-amber-700 dark:text-amber-400">
              {inProgressCount} In Progress
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Flowchart Canvas */}
      <div className="bg-roadmap-grid relative px-4 py-10 sm:px-8">
        {visibleStages.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-dashed border-slate-300 bg-white/90 p-8 text-center dark:border-slate-700 dark:bg-slate-900/90">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No {levelFilter} stages in this track. Switch to All Stages to view the full flowchart.
            </p>
            <button
              type="button"
              onClick={() => setLevelFilter('All')}
              className="mt-3 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-blue-600"
            >
              Show All Stages
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-5xl space-y-6">
            {visibleStages.map((stage, stageIdx) => {
              const leftNodes = stage.nodes.filter((n) => n.side === 'left');
              const rightNodes = stage.nodes.filter((n) => n.side === 'right');
              const centerNodes = stage.nodes.filter((n) => n.side === 'center');
              const isLastStage = stageIdx === visibleStages.length - 1;

              return (
                <div key={stage.id} className="relative">
                  {/* Vertical Spine Line connecting within stage */}
                  {(leftNodes.length > 0 || rightNodes.length > 0 || centerNodes.length > 0) && (
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-20 hidden h-[calc(100%-5rem)] w-0.5 -translate-x-1/2 bg-slate-300 md:block dark:bg-slate-700"
                    />
                  )}

                  {/* Central Flowchart Milestone Box */}
                  <div className="relative z-10 mx-auto max-w-md rounded-xl border-2 border-slate-900 bg-amber-200 px-5 py-3.5 text-center shadow-sm dark:border-amber-400 dark:bg-slate-900">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-800 dark:text-amber-400">
                      {stage.level} · Stage {stage.stepNumber}
                    </p>
                    <h4 className="mt-0.5 text-base font-bold text-slate-950 dark:text-slate-50">
                      {stage.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-800 dark:text-slate-400">
                      {stage.subtitle}
                    </p>
                  </div>

                  {/* Branching Left & Right Topic + Sub-Topic Nodes */}
                  {(leftNodes.length > 0 || rightNodes.length > 0) && (
                    <div className="relative mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-14">
                      {/* Left Branch */}
                      <div className="space-y-4">
                        {leftNodes.map((node) => (
                          <div key={node.id} className="relative flex items-start">
                            <div className="w-full">{renderTopicFlowBox(node)}</div>
                            <div
                              aria-hidden="true"
                              className="mt-6 hidden h-0.5 w-7 shrink-0 border-t-2 border-dashed border-slate-400 md:block dark:border-slate-600"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Right Branch */}
                      <div className="space-y-4">
                        {rightNodes.map((node) => (
                          <div key={node.id} className="relative flex items-start">
                            <div
                              aria-hidden="true"
                              className="mt-6 hidden h-0.5 w-7 shrink-0 border-t-2 border-dashed border-slate-400 md:block dark:border-slate-600"
                            />
                            <div className="w-full">{renderTopicFlowBox(node)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Center Spine Nodes */}
                  {centerNodes.length > 0 && (
                    <div className="relative z-10 mx-auto mt-6 max-w-md space-y-4">
                      {centerNodes.map((node) => (
                        <div key={node.id}>{renderTopicFlowBox(node)}</div>
                      ))}
                    </div>
                  )}

                  {/* Flowchart Downward Transition Arrow to Next Stage */}
                  {!isLastStage && (
                    <div className="relative z-10 mt-6 flex flex-col items-center">
                      <div className="h-5 w-0.5 bg-slate-400 dark:bg-slate-600" />
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Slide-Over Topic & Sub-Topics Study Drawer */}
      {selectedNode && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
          onClick={() => setSelectedNode(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedNode.title}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {selectedChallenge ? 'Interactive Challenge Topic' : 'Topic & Sub-Topics Guide'}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    {selectedNode.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label="Close topic panel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Status Switcher */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Progress Status
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'pending', label: 'To Study' },
                      { id: 'in_progress', label: 'In Progress' },
                      { id: 'done', label: 'Done' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSetNodeStatus(selectedNode.id, opt.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        selectedStatus === opt.id
                          ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Small Definition & Main Example Code */}
              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <BookOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    Small Definition
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedNode.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Example Code
                  </h4>
                  <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    <code>{selectedNode.codeExample}</code>
                  </pre>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Key Takeaways
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {selectedNode.keyTakeaways.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sub-Topics Breakdown: Small Definition + Example Code per Sub-Topic */}
                {selectedNode.subTopics.length > 0 && (
                  <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                    <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                      <GitBranch className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      Sub-Topics Breakdown ({selectedNode.subTopics.length})
                    </h4>
                    <div className="mt-3 space-y-3">
                      {selectedNode.subTopics.map((sub, idx) => {
                        const isFocused = focusedSubTopicId === sub.id;
                        return (
                          <div
                            key={sub.id}
                            className={`rounded-xl border p-4 transition-colors ${
                              isFocused
                                ? 'border-blue-600 bg-blue-50/40 dark:border-blue-500 dark:bg-blue-950/25'
                                : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/60'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setFocusedSubTopicId(sub.id)}
                              className="flex w-full items-center justify-between text-left"
                            >
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                                0{idx + 1}. {sub.title}
                              </span>
                            </button>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {sub.definition}
                            </p>
                            <pre className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                              <code>{sub.exampleCode}</code>
                            </pre>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5 dark:border-slate-800">
              {selectedChallenge ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNode(null);
                    onLaunchChallenge(selectedChallenge);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Launch Challenge (+{selectedChallenge.xpReward} EXP · +{getDifficultyElo(selectedChallenge.difficulty)} ELO)
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onSetNodeStatus(selectedNode.id, 'done');
                    setSelectedNode(null);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
                >
                  Mark Topic Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusGlyph: React.FC<{ status: RoadmapNodeStatus }> = ({ status }) => {
  if (status === 'done') {
    return (
      <CheckCircle2
        className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
        aria-label="Done"
      />
    );
  }
  if (status === 'in_progress') {
    return (
      <Clock3
        className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
        aria-label="In progress"
      />
    );
  }
  return (
    <Circle
      className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
      aria-label="To study"
    />
  );
};
