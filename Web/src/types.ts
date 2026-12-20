export type LanguageId = 'python' | 'typescript' | 'rust' | 'go' | 'sql' | 'cpp';

export type JobLevel = 'Junior' | 'Mid-Level' | 'Senior' | 'Staff';

export type SkillPillar =
  | 'Algorithms & Data Structures'
  | 'Systems & Concurrency'
  | 'Production Debugging'
  | 'Data & Query Optimization';

export type Difficulty = 'Foundations' | 'Intermediate' | 'Advanced';

export interface LanguageTrack {
  id: LanguageId;
  name: string;
  tagline: string;
  paradigm: string;
  useCases: string;
  packSizeKb: number;
  accentHex: string;
}

export interface TestCase {
  id: string;
  description: string;
  inputLabel: string;
  args: unknown[];
  expected: unknown;
}

export interface Challenge {
  id: string;
  language: LanguageId;
  title: string;
  summary: string;
  difficulty: Difficulty;
  jobLevel: JobLevel;
  skillPillar: SkillPillar;
  xpReward: number;
  estimatedMinutes: number;
  functionName: string;
  lessonTitle: string;
  lessonBody: string;
  lessonSnippet: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  requiredPatterns: string[];
  antiPatterns?: { pattern: string; message: string }[];
  testCases: TestCase[];
}

export interface TestCaseResult {
  id: string;
  description: string;
  inputLabel: string;
  expectedLabel: string;
  actualLabel: string;
  passed: boolean;
  durationMs: number;
}

export interface ExecutionOutput {
  allPassed: boolean;
  results: TestCaseResult[];
  logs: string[];
  errorMessage?: string;
  modeNote: string;
}

export interface AIBugItem {
  lineHint: string;
  severity: 'critical' | 'warning' | 'style' | string;
  issue: string;
  fixSuggestion: string;
}

export interface AIReviewResult {
  summary: string;
  bugs: AIBugItem[];
  complexity: {
    time: string;
    space: string;
    note: string;
  };
  strengths: string[];
  nextHint: string;
}

export interface AICareerRoadmap {
  recommendedTrack: string;
  estimatedWeeks: number;
  focusLanguage: string;
  mentorAdvice: string;
  milestones: {
    phase: string;
    title: string;
    outcome: string;
    practiceDrill: string;
  }[];
}

export interface JobLevelSpec {
  level: JobLevel;
  title: string;
  yearsRange: string;
  summary: string;
  coreCompetencies: string[];
  promotionBenchmark: string;
  recommendedPillars: SkillPillar[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  role: string;
  primaryLanguage: LanguageId;
  elo: number;
  weeklyXp: number;
  solvedCount: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export interface WeeklyDuel {
  id: string;
  weekLabel: string;
  title: string;
  language: LanguageId;
  challengeId: string;
  eloStake: number;
  opponentName: string;
  opponentRole: string;
  opponentElo: number;
  opponentTargetSeconds: number;
  endsInLabel: string;
}

export type ForumCategory = 'Study Tips' | 'Resource Share' | 'Bug Clinic' | 'Career Advice';

export interface ForumReply {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  body: string;
}

export interface ForumPost {
  id: string;
  category: ForumCategory;
  language: LanguageId | 'general';
  title: string;
  body: string;
  author: string;
  authorRole: string;
  avatarUrl?: string;
  timestamp: string;
  upvotes: number;
  upvotedByUser?: boolean;
  bookmarked?: boolean;
  resourceUrl?: string;
  replies: ForumReply[];
}

export interface PricingTier {
  id: 'starter' | 'pro' | 'team';
  name: string;
  audience: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  description: string;
  limits: { label: string; value: string }[];
  ctaLabel: string;
  highlighted?: boolean;
}

export type RoadmapNodeStatus = 'pending' | 'in_progress' | 'done';

export interface RoadmapSubTopic {
  id: string;
  title: string;
  definition: string;
  exampleCode: string;
}

export interface RoadmapTopicNode {
  id: string;
  title: string;
  side: 'left' | 'right' | 'center';
  summary: string;
  keyTakeaways: string[];
  codeExample: string;
  subTopics: RoadmapSubTopic[];
  challengeId?: string;
  resourceLabel?: string;
  resourceUrl?: string;
}

export interface RoadmapStage {
  id: string;
  stepNumber: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  subtitle: string;
  nodes: RoadmapTopicNode[];
}

export interface LanguageRoadmap {
  languageId: LanguageId;
  title: string;
  description: string;
  stages: RoadmapStage[];
}

export interface UserProgress {
  xp: number;
  elo: number;
  streakDays: number;
  dailyXp: number;
  dailyGoalXp: number;
  weekHistory: boolean[];
  completedChallengeIds: string[];
  wonDuelIds: string[];
  cachedLanguages: LanguageId[];
  completedRoadmapNodes: string[];
  inProgressRoadmapNodes: string[];
  activePlan: 'starter' | 'pro' | 'team';
  targetJobLevel: JobLevel;
}

export interface UserAccount {
  uid: string;
  displayName: string;
  role: string;
  primaryLanguage: LanguageId;
  targetJobLevel: JobLevel;
  activePlan: 'starter' | 'pro' | 'team';
  xp: number;
  elo: number;
  streakDays: number;
  signupCompleted: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserPrivateInfo {
  uid: string;
  email: string;
  phone: string;
  timezone: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

