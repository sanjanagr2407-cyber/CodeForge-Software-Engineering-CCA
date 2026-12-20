import { Challenge, LanguageTrack } from '../types';

export const LANGUAGE_TRACKS: LanguageTrack[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    tagline: 'Start with variables and types, then build type-safe functions and resilient APIs.',
    paradigm: 'Typed Structural & Functional',
    useCases: 'Web Systems, APIs, Tooling',
    packSizeKb: 420,
    accentHex: '#2563EB',
  },
  {
    id: 'python',
    name: 'Python',
    tagline: 'Beginner-friendly syntax from variables and loops up to hash maps and log pipelines.',
    paradigm: 'Multi-Paradigm & Dynamic',
    useCases: 'Backend, ML, Scripting',
    packSizeKb: 480,
    accentHex: '#0284C7',
  },
  {
    id: 'rust',
    name: 'Rust',
    tagline: 'Learn variables, mutability, and ownership before building zero-cost systems.',
    paradigm: 'Systems & Ownership',
    useCases: 'Runtimes, CLI, Embedded',
    packSizeKb: 540,
    accentHex: '#D97706',
  },
  {
    id: 'go',
    name: 'Go',
    tagline: 'Clean syntax from variables and loops to goroutine pools and cloud services.',
    paradigm: 'Concurrent & CSP',
    useCases: 'Microservices, Cloud, Net',
    packSizeKb: 390,
    accentHex: '#0D9488',
  },
  {
    id: 'sql',
    name: 'SQL',
    tagline: 'Start with SELECT and WHERE filtering, then master joins, windows, and indexes.',
    paradigm: 'Declarative Relational',
    useCases: 'Analytics, OLTP, Modeling',
    packSizeKb: 310,
    accentHex: '#4F46E5',
  },
  {
    id: 'cpp',
    name: 'C++',
    tagline: 'Begin with variables, loops, and references, advancing to O(1) memory caches.',
    paradigm: 'Systems & Generic',
    useCases: 'Engines, Finance, Compilers',
    packSizeKb: 510,
    accentHex: '#475569',
  },
];

export const CHALLENGES: Challenge[] = [
  // --- BEGINNER / FOUNDATIONS CHALLENGES ---
  {
    id: 'ts-variables-temp',
    language: 'typescript',
    title: 'Variables & Temperature Converter',
    summary: 'Declare typed variables, apply arithmetic expressions, and format a return value.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 6,
    functionName: 'celsiusToFahrenheit',
    lessonTitle: 'Variables, Types & Basic Math',
    lessonBody:
      'Use `const` for values that do not change and `let` when a variable needs to be reassigned. In TypeScript, annotating parameters like `(celsius: number): number` ensures only numbers are passed into your function.',
    lessonSnippet: `const scale: number = 9 / 5;\nconst offset: number = 32;\nconst result: number = celsius * scale + offset;`,
    prompt:
      'Implement `celsiusToFahrenheit(celsius: number): number` that declares a `const` conversion formula `(celsius * 9) / 5 + 32` and returns the rounded number using `Math.round(...)`.',
    starterCode: `function celsiusToFahrenheit(celsius: number): number {
  // Declare variables and convert Celsius to Fahrenheit (rounded)
  return 0;
}`,
    solutionCode: `function celsiusToFahrenheit(celsius: number): number {
  const fahrenheit: number = (celsius * 9) / 5 + 32;
  return Math.round(fahrenheit);
}`,
    requiredPatterns: ['const|let', '32', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Converts freezing point 0°C to 32°F',
        inputLabel: '(0)',
        args: [0],
        expected: 32,
      },
      {
        id: 'tc-2',
        description: 'Converts boiling point 100°C to 212°F',
        inputLabel: '(100)',
        args: [100],
        expected: 212,
      },
      {
        id: 'tc-3',
        description: 'Rounds 25°C cleanly to 77°F',
        inputLabel: '(25)',
        args: [25],
        expected: 77,
      },
    ],
  },
  {
    id: 'py-basics-grade',
    language: 'python',
    title: 'Variables, Loops & Passing Score Counter',
    summary: 'Practice Python variables, a for-loop, and if/else conditionals on a list of scores.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 8,
    functionName: 'count_passing_scores',
    lessonTitle: 'Python Variables, For-Loops & Conditionals',
    lessonBody:
      'Python uses clean indentation instead of curly braces. Initialize a counter variable (`passed = 0`), loop over each item with `for score in scores:`, and increment when `score >= 60`.',
    lessonSnippet: `passed = 0\nfor score in scores:\n    if score >= 60:\n        passed += 1`,
    prompt:
      'Write `count_passing_scores(scores: list[int]) -> int` that counts how many scores in the list are `60` or higher and returns the total count.',
    starterCode: `def count_passing_scores(scores: list[int]) -> int:
    # Initialize a counter variable, loop through scores, and check >= 60
    return 0`,
    solutionCode: `def count_passing_scores(scores: list[int]) -> int:
    passed = 0
    for score in scores:
        if score >= 60:
            passed += 1
    return passed`,
    requiredPatterns: ['for\\s+\\w+\\s+in', 'if\\s+', '60', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Counts 3 passing scores from [45, 60, 88, 59, 92]',
        inputLabel: '([45, 60, 88, 59, 92])',
        args: [[45, 60, 88, 59, 92]],
        expected: 3,
      },
      {
        id: 'tc-2',
        description: 'Returns 0 when list is empty',
        inputLabel: '([])',
        args: [[]],
        expected: 0,
      },
    ],
  },
  {
    id: 'rust-basics-mut',
    language: 'rust',
    title: 'Variables, Mutability & Sum Loop',
    summary: 'Learn why Rust variables are immutable by default and use `let mut` inside a loop.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 10,
    functionName: 'sum_positive',
    lessonTitle: 'Immutable vs. Mutable Variables (let vs. let mut)',
    lessonBody:
      'In Rust, `let total = 0;` cannot be changed later. Adding `mut` (`let mut total = 0;`) explicitly declares that a variable will be updated inside a loop or function.',
    lessonSnippet: `let mut total: i32 = 0;\nfor &n in nums {\n    if n > 0 { total += n; }\n}`,
    prompt:
      'Implement `pub fn sum_positive(nums: &[i32]) -> i32` using `let mut` to accumulate and return the sum of all numbers strictly greater than `0`.',
    starterCode: `pub fn sum_positive(nums: &[i32]) -> i32 {
    // Declare a mutable accumulator and sum numbers > 0
    0
}`,
    solutionCode: `pub fn sum_positive(nums: &[i32]) -> i32 {
    let mut total: i32 = 0;
    for &n in nums {
        if n > 0 {
            total += n;
        }
    }
    return total;
}`,
    requiredPatterns: ['let\\s+mut', 'for\\s+', 'if\\s+', '>\\s*0'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Sums only positive integers from [-4, 3, 0, 7]',
        inputLabel: '(&[-4, 3, 0, 7])',
        args: [[-4, 3, 0, 7]],
        expected: 10,
      },
    ],
  },
  {
    id: 'go-basics-loops',
    language: 'go',
    title: 'Go Variables, Slices & Even Filter',
    summary: 'Declare variables with `:=`, iterate over a slice with `range`, and append even numbers.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 9,
    functionName: 'FilterEvens',
    lessonTitle: 'Short Variable Declaration (:=) & For-Range Loops',
    lessonBody:
      'Go uses `:=` inside functions to infer a variable type cleanly, and `for _, n := range nums` is the standard loop over slices.',
    lessonSnippet: `evens := []int{}\nfor _, n := range nums {\n    if n%2 == 0 { evens = append(evens, n) }\n}`,
    prompt:
      'Implement `FilterEvens(nums []int) []int` returning a new slice containing only the even integers from `nums`.',
    starterCode: `package basics

func FilterEvens(nums []int) []int {
	// Use :=, range, and append to collect even numbers
	return nil
}`,
    solutionCode: `package basics

func FilterEvens(nums []int) []int {
	evens := []int{}
	for _, n := range nums {
		if n%2 == 0 {
			evens = append(evens, n)
		}
	}
	return evens
}`,
    requiredPatterns: [':=', 'range', 'append', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Keeps [2, 4, 6] from [1, 2, 3, 4, 5, 6]',
        inputLabel: '([]int{1, 2, 3, 4, 5, 6})',
        args: [[1, 2, 3, 4, 5, 6]],
        expected: [2, 4, 6],
      },
    ],
  },
  {
    id: 'sql-basics-select',
    language: 'sql',
    title: 'Basic SELECT, WHERE & ORDER BY',
    summary: 'Query active student records, filter by score threshold, and sort results cleanly.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Data & Query Optimization',
    xpReward: 100,
    estimatedMinutes: 7,
    functionName: 'active_students_query',
    lessonTitle: 'First SQL Query: SELECT, FROM, WHERE, ORDER BY',
    lessonBody:
      'Every foundational SQL query picks columns with `SELECT`, chooses the table with `FROM`, filters rows with `WHERE`, and sorts output with `ORDER BY`.',
    lessonSnippet: `SELECT name, score\nFROM students\nWHERE active = true\nORDER BY score DESC;`,
    prompt:
      'Write a SQL query selecting `id`, `name`, and `score` from `students` where `score >= 80`, ordered descending by `score`.',
    starterCode: `-- Select id, name, and score for students with score >= 80
SELECT id, name, score
FROM students;`,
    solutionCode: `SELECT id, name, score
FROM students
WHERE score >= 80
ORDER BY score DESC;`,
    requiredPatterns: ['SELECT', 'FROM\\s+students', 'WHERE\\s+score\\s*>=\\s*80', 'ORDER\\s+BY\\s+score\\s+DESC'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Filters score >= 80 and sorts highest first',
        inputLabel: 'students(id, name, score)',
        args: ['students'],
        expected: 'Ordered qualifying students',
      },
    ],
  },
  {
    id: 'cpp-basics-max',
    language: 'cpp',
    title: 'Variables, Vectors & Max Element Loop',
    summary: 'Declare typed C++ variables, iterate with a range-based `for`, and track the maximum.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 9,
    functionName: 'findMax',
    lessonTitle: 'C++ Types, Const References & Range Loops',
    lessonBody:
      'Passing `const std::vector<int>& nums` avoids copying the entire array. Initialize `int best = nums[0];` and scan with `for (int x : nums)`.',
    lessonSnippet: `int best = nums[0];\nfor (int x : nums) {\n    if (x > best) best = x;\n}`,
    prompt:
      'Implement `int findMax(const std::vector<int>& nums)` that returns `0` if `nums.empty()`, otherwise returns the largest integer in the vector.',
    starterCode: `#include <vector>

int findMax(const std::vector<int>& nums) {
  // Handle empty vector, then find the largest value
  return 0;
}`,
    solutionCode: `#include <vector>

int findMax(const std::vector<int>& nums) {
  if (nums.empty()) return 0;
  int best = nums[0];
  for (int x : nums) {
    if (x > best) best = x;
  }
  return best;
}`,
    requiredPatterns: ['empty\\(\\)', 'for\\s*\\(', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Finds 42 in [5, 19, 42, 8]',
        inputLabel: '({5, 19, 42, 8})',
        args: [[5, 19, 42, 8]],
        expected: 42,
      },
    ],
  },

  // --- CORE FOUNDATIONS & INTERMEDIATE / ADVANCED CHALLENGES ---
  {
    id: 'ts-balanced-brackets',
    language: 'typescript',
    title: 'Balanced Bracket Parser',
    summary: 'Validate nested configuration delimiters and return maximum nesting depth.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 10,
    functionName: 'maxBracketDepth',
    lessonTitle: 'Stack Invariants for Nested Grammars',
    lessonBody:
      'A LIFO stack guarantees that the most recently opened delimiter must be closed first. Tracking stack.length at each push gives the instantaneous nesting depth in O(n) time and O(n) worst-case space.',
    lessonSnippet: `const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };`,
    prompt:
      'Implement `maxBracketDepth(input: string): number`. Ignore non-bracket characters. If all brackets `(`, `[`, `{` are properly balanced, return the maximum nesting depth reached; otherwise return `-1`.',
    starterCode: `function maxBracketDepth(input: string): number {
  // Return max nesting depth if valid, or -1 if malformed
  return 0;
}`,
    solutionCode: `function maxBracketDepth(input: string): number {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  let maxDepth = 0;

  for (const ch of input) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
      if (stack.length > maxDepth) maxDepth = stack.length;
    } else if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return -1;
    }
  }
  return stack.length === 0 ? maxDepth : -1;
}`,
    requiredPatterns: ['stack', 'push', 'pop'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Computes depth 3 for nested valid brackets',
        inputLabel: '("fn(arr[0], {a: [1]})")',
        args: ['fn(arr[0], {a: [1]})'],
        expected: 3,
      },
      {
        id: 'tc-2',
        description: 'Rejects mismatched closing delimiter',
        inputLabel: '("([)]")',
        args: ['([)]'],
        expected: -1,
      },
      {
        id: 'tc-3',
        description: 'Returns 0 when no brackets exist',
        inputLabel: '("const x = 42")',
        args: ['const x = 42'],
        expected: 0,
      },
    ],
  },
  {
    id: 'py-two-sum-pairs',
    language: 'python',
    title: 'Single-Pass Complement Lookup',
    summary: 'Find matching target indices in O(n) using a hash dictionary.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 12,
    functionName: 'two_sum',
    lessonTitle: 'Trading Space for Linear Lookup',
    lessonBody:
      'Nested loops compare every pair in O(n^2) time. Storing previously visited values in a dictionary maps each element to its index in O(1) average lookup time, cutting total runtime to O(n).',
    lessonSnippet: `seen = {}\nfor i, num in enumerate(nums):\n    if target - num in seen:\n        return [seen[target - num], i]`,
    prompt:
      'Write `two_sum(nums: list[int], target: int) -> list[int]` returning the two zero-based indices whose values add up to `target`. Assume a single valid pair exists and do not reuse the same index.',
    starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Store seen values in a dictionary for O(n) lookup
    return []`,
    solutionCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
    requiredPatterns: ['enumerate', 'seen', 'target\\s*-\\s*', 'return\\s*\\['],
    antiPatterns: [
      {
        pattern: 'for\\s+\\w+\\s+in\\s+range.*for\\s+\\w+\\s+in\\s+range',
        message: 'Nested range loops run in O(n^2). Use a single pass with a hash map.',
      },
    ],
    testCases: [
      {
        id: 'tc-1',
        description: 'Finds indices [0, 1] for [2, 7, 11, 15], target 9',
        inputLabel: '([2, 7, 11, 15], 9)',
        args: [[2, 7, 11, 15], 9],
        expected: [0, 1],
      },
      {
        id: 'tc-2',
        description: 'Handles negative offsets cleanly',
        inputLabel: '([-3, 4, 3, 90], 0)',
        args: [[-3, 4, 3, 90], 0],
        expected: [0, 2],
      },
    ],
  },
  {
    id: 'go-context-timeout',
    language: 'go',
    title: 'Context-Aware Retry Backoff',
    summary: 'Abort retries immediately when a parent context is canceled.',
    difficulty: 'Foundations',
    jobLevel: 'Junior',
    skillPillar: 'Production Debugging',
    xpReward: 100,
    estimatedMinutes: 12,
    functionName: 'RetryWithContext',
    lessonTitle: 'Respecting Cancellation Signals',
    lessonBody:
      'Calling `time.Sleep` inside a retry loop ignores request cancellation and wastes server threads. Selecting on `ctx.Done()` alongside `time.After(delay)` releases resources immediately.',
    lessonSnippet: `select {\ncase <-ctx.Done():\n  return ctx.Err()\ncase <-time.After(delay):\n}`,
    prompt:
      'Implement `RetryWithContext(ctx context.Context, attempts int, delay time.Duration, op func() error) error` that retries `op()` up to `attempts` times while respecting `ctx.Done()`.',
    starterCode: `package retry

import (
	"context"
	"time"
)

func RetryWithContext(ctx context.Context, attempts int, delay time.Duration, op func() error) error {
	// Retry op() while selecting on ctx.Done()
	return nil
}`,
    solutionCode: `package retry

import (
	"context"
	"time"
)

func RetryWithContext(ctx context.Context, attempts int, delay time.Duration, op func() error) error {
	var err error
	for i := 0; i < attempts; i++ {
		if err = op(); err == nil {
			return nil
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(delay):
		}
	}
	return err
}`,
    requiredPatterns: ['select', 'ctx\\.Done', 'time\\.After', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Aborts pending backoff when context cancels',
        inputLabel: '(canceledCtx, 5, 500ms)',
        args: [5, 500],
        expected: 'context canceled',
      },
    ],
  },
  {
    id: 'ts-rate-limiter',
    language: 'typescript',
    title: 'Sliding Window Rate Limiter',
    summary: 'Enforce per-user request quotas within a rolling timestamp window.',
    difficulty: 'Intermediate',
    jobLevel: 'Mid-Level',
    skillPillar: 'Systems & Concurrency',
    xpReward: 100,
    estimatedMinutes: 15,
    functionName: 'filterAllowedRequests',
    lessonTitle: 'Rolling Windows vs. Fixed Buckets',
    lessonBody:
      'Fixed-minute counters suffer from boundary bursts where double the quota passes across a minute seam. A sliding window retains sorted timestamps per client and evicts entries older than (now - windowMs) before evaluating capacity.',
    lessonSnippet: `const active = timestamps.filter((t) => now - t < windowMs);\nconst allowed = active.length < limit;`,
    prompt:
      'Implement `filterAllowedRequests(timestamps: number[], windowMs: number, limit: number): boolean[]`. Process incoming request timestamps in order and return a boolean array indicating whether each request is allowed without exceeding `limit` requests inside `[t - windowMs + 1, t]`.',
    starterCode: `function filterAllowedRequests(timestamps: number[], windowMs: number, limit: number): boolean[] {
  // Return an array of booleans for each incoming timestamp
  return [];
}`,
    solutionCode: `function filterAllowedRequests(timestamps: number[], windowMs: number, limit: number): boolean[] {
  const accepted: number[] = [];
  const results: boolean[] = [];
  let head = 0;

  for (const ts of timestamps) {
    while (head < accepted.length && ts - accepted[head] >= windowMs) {
      head++;
    }
    const activeCount = accepted.length - head;
    if (activeCount < limit) {
      accepted.push(ts);
      results.push(true);
    } else {
      results.push(false);
    }
  }
  return results;
}`,
    requiredPatterns: ['for', 'while', 'push'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Blocks 4th request inside 100ms window (limit 3)',
        inputLabel: '([10, 20, 30, 40, 120], 100, 3)',
        args: [[10, 20, 30, 40, 120], 100, 3],
        expected: [true, true, true, false, true],
      },
      {
        id: 'tc-2',
        description: 'Evicts expired timestamps cleanly at boundary',
        inputLabel: '([0, 50, 100, 100], 100, 2)',
        args: [[0, 50, 100, 100], 100, 2],
        expected: [true, true, true, false],
      },
      {
        id: 'tc-3',
        description: 'Handles empty request stream',
        inputLabel: '([], 1000, 5)',
        args: [[], 1000, 5],
        expected: [],
      },
    ],
  },
  {
    id: 'py-log-anomaly',
    language: 'python',
    title: 'Production Log Error Aggregator',
    summary: 'Parse structured service logs and rank failing endpoints by p99 spike.',
    difficulty: 'Intermediate',
    jobLevel: 'Mid-Level',
    skillPillar: 'Production Debugging',
    xpReward: 100,
    estimatedMinutes: 15,
    functionName: 'summarize_errors',
    lessonTitle: 'Defensive Log Parsing with Collections',
    lessonBody:
      'During an incident, log lines arrive with malformed fields or varying status codes. Using `collections.Counter` and safe splitting isolates 5xx bursts without crashing on dirty lines.',
    lessonSnippet: `from collections import Counter\ncounts = Counter()`,
    prompt:
      'Implement `summarize_errors(lines: list[str]) -> list[tuple[str, int]]`. Each valid log has `"LEVEL /route STATUS"`. Count routes with status >= 500 and return top routes sorted descending by count.',
    starterCode: `from collections import Counter

def summarize_errors(lines: list[str]) -> list[tuple[str, int]]:
    # Parse lines safely, count status >= 500 per route, return most_common()
    return []`,
    solutionCode: `from collections import Counter

def summarize_errors(lines: list[str]) -> list[tuple[str, int]]:
    counts = Counter()
    for line in lines:
        parts = line.strip().split()
        if len(parts) != 3:
            continue
        _, route, status_str = parts
        if status_str.isdigit() and int(status_str) >= 500:
            counts[route] += 1
    return counts.most_common()`,
    requiredPatterns: ['Counter', 'split', '500', 'most_common'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Ranks /checkout ahead of /auth for 5xx responses',
        inputLabel: '(["ERR /checkout 502", "ERR /checkout 504", "ERR /auth 500", "OK /health 200"])',
        args: [['ERR /checkout 502', 'ERR /checkout 504', 'ERR /auth 500', 'OK /health 200']],
        expected: [['/checkout', 2], ['/auth', 1]],
      },
    ],
  },
  {
    id: 'rust-slice-ownership',
    language: 'rust',
    title: 'Zero-Copy Token Scanner',
    summary: 'Borrow string slices safely without unnecessary heap allocations.',
    difficulty: 'Intermediate',
    jobLevel: 'Mid-Level',
    skillPillar: 'Systems & Concurrency',
    xpReward: 100,
    estimatedMinutes: 16,
    functionName: 'longest_non_empty_token',
    lessonTitle: 'Lifetime Elision & String Slices (&str)',
    lessonBody:
      'Accepting `&str` and returning `Option<&str>` lets Rust borrow directly from the caller buffer. The compiler ties the output lifetime to the input slice automatically with zero heap copies.',
    lessonSnippet: `pub fn first_word(s: &str) -> Option<&str> {\n    s.split_whitespace().next()\n}`,
    prompt:
      'Implement `pub fn longest_non_empty_token(input: &str) -> Option<&str>` that splits on whitespace and returns the longest token without allocating a `String`. Return `None` if input has only whitespace.',
    starterCode: `pub fn longest_non_empty_token(input: &str) -> Option<&str> {
    // Borrow slices from input without cloning into String
    None
}`,
    solutionCode: `pub fn longest_non_empty_token(input: &str) -> Option<&str> {
    input
        .split_whitespace()
        .max_by_key(|token| token.len())
}`,
    requiredPatterns: ['split_whitespace', 'max_by_key|fold|for', 'len'],
    antiPatterns: [
      {
        pattern: 'to_string\\(\\)|String::from',
        message: 'Avoid heap allocation (to_string / String::from). Borrow &str directly.',
      },
    ],
    testCases: [
      {
        id: 'tc-1',
        description: 'Returns longest borrowed slice',
        inputLabel: '("rust ownership guarantees safety")',
        args: ['rust ownership guarantees safety'],
        expected: 'guarantees',
      },
      {
        id: 'tc-2',
        description: 'Returns None on blank input',
        inputLabel: '("   \\t  ")',
        args: ['   \t  '],
        expected: null,
      },
    ],
  },
  {
    id: 'sql-cohort-retention',
    language: 'sql',
    title: 'Rolling 7-Day Revenue Window',
    summary: 'Compute moving revenue totals per region using SQL window frames.',
    difficulty: 'Intermediate',
    jobLevel: 'Mid-Level',
    skillPillar: 'Data & Query Optimization',
    xpReward: 100,
    estimatedMinutes: 14,
    functionName: 'rolling_revenue_query',
    lessonTitle: 'Analytic Window Frames Over Self-Joins',
    lessonBody:
      'Self-joining a ledger table by date range scales quadratically. Window functions compute partitioned running frames in a single sorted scan.',
    lessonSnippet: `SUM(amount) OVER (\n  PARTITION BY region\n  ORDER BY order_date\n  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n)`,
    prompt:
      'Write a SQL query selecting `region`, `order_date`, `daily_total`, and `rolling_7d_total` from `daily_orders` partitioned by `region` and ordered by `order_date`.',
    starterCode: `-- Select region, order_date, daily_total, and rolling_7d_total
SELECT
  region,
  order_date,
  daily_total
FROM daily_orders;`,
    solutionCode: `SELECT
  region,
  order_date,
  daily_total,
  SUM(daily_total) OVER (
    PARTITION BY region
    ORDER BY order_date
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS rolling_7d_total
FROM daily_orders
ORDER BY region, order_date;`,
    requiredPatterns: ['OVER\\s*\\(', 'PARTITION\\s+BY\\s+region', 'ORDER\\s+BY\\s+order_date', '6\\s+PRECEDING'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Uses partitioned 7-row sliding window frame',
        inputLabel: 'daily_orders(region, order_date, daily_total)',
        args: ['daily_orders'],
        expected: 'rolling_7d_total',
      },
    ],
  },
  {
    id: 'go-worker-pool',
    language: 'go',
    title: 'Bounded Goroutine Worker Pool',
    summary: 'Fan-out jobs across N workers and aggregate results safely without leaks.',
    difficulty: 'Intermediate',
    jobLevel: 'Senior',
    skillPillar: 'Systems & Concurrency',
    xpReward: 100,
    estimatedMinutes: 18,
    functionName: 'ProcessBatch',
    lessonTitle: 'Channel Closing & WaitGroup Synchronization',
    lessonBody:
      'Spawning unbounded goroutines under burst traffic exhausts file descriptors and memory. A fixed worker pool reading from a shared jobs channel bounds concurrency and drains cleanly via `sync.WaitGroup`.',
    lessonSnippet: `var wg sync.WaitGroup\nfor i := 0; i < workers; i++ {\n  wg.Add(1)\n  go func() { defer wg.Done() }()\n}`,
    prompt:
      'Implement `ProcessBatch(jobs []int, workers int, fn func(int) int) []int` using `sync.WaitGroup` and buffered channels so every job is processed concurrently by at most `workers` goroutines.',
    starterCode: `package batch

import "sync"

func ProcessBatch(jobs []int, workers int, fn func(int) int) []int {
	// Fan out jobs across workers and collect results safely
	return nil
}`,
    solutionCode: `package batch

import "sync"

func ProcessBatch(jobs []int, workers int, fn func(int) int) []int {
	results := make([]int, len(jobs))
	ch := make(chan int, len(jobs))
	for idx := range jobs {
		ch <- idx
	}
	close(ch)

	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for idx := range ch {
				results[idx] = fn(jobs[idx])
			}
		}()
	}
	wg.Wait()
	return results
}`,
    requiredPatterns: ['WaitGroup', 'defer\\s+wg\\.Done', 'close\\(', 'wg\\.Wait'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Maps [1,2,3,4] with 2 workers preserving order',
        inputLabel: '([1,2,3,4], 2, x*2)',
        args: [[1, 2, 3, 4], 2],
        expected: [2, 4, 6, 8],
      },
    ],
  },
  {
    id: 'ts-event-dedupe',
    language: 'typescript',
    title: 'Idempotent Event Deduplicator',
    summary: 'Deduplicate out-of-order telemetry events keeping the latest revision per ID.',
    difficulty: 'Advanced',
    jobLevel: 'Senior',
    skillPillar: 'Production Debugging',
    xpReward: 100,
    estimatedMinutes: 18,
    functionName: 'dedupeEvents',
    lessonTitle: 'Idempotency Keys & Monotonic Revisions',
    lessonBody:
      'Distributed message queues provide at-least-once delivery. Consumers must group events by idempotency key and compare monotonic version numbers so stale retries never overwrite newer state.',
    lessonSnippet: `const prev = bestById.get(ev.id);\nif (!prev || ev.version > prev.version) bestById.set(ev.id, ev);`,
    prompt:
      'Implement `dedupeEvents(events: { id: string; version: number; payload: string }[])` returning an array sorted ascending by `id`, containing only the highest `version` record for each unique `id`.',
    starterCode: `function dedupeEvents(events: { id: string; version: number; payload: string }[]) {
  // Keep highest version per id, then sort ascending by id
  return [];
}`,
    solutionCode: `function dedupeEvents(events: { id: string; version: number; payload: string }[]) {
  const best = new Map<string, { id: string; version: number; payload: string }>();
  for (const ev of events) {
    const existing = best.get(ev.id);
    if (!existing || ev.version > existing.version) {
      best.set(ev.id, ev);
    }
  }
  return Array.from(best.values()).sort((a, b) => a.id.localeCompare(b.id));
}`,
    requiredPatterns: ['Map', 'version', 'sort'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Keeps latest version when stale retry arrives later',
        inputLabel: '([{id:"b",version:2,payload:"new"},{id:"b",version:1,payload:"old"},{id:"a",version:1,payload:"init"}])',
        args: [
          [
            { id: 'b', version: 2, payload: 'new' },
            { id: 'b', version: 1, payload: 'old' },
            { id: 'a', version: 1, payload: 'init' },
          ],
        ],
        expected: [
          { id: 'a', version: 1, payload: 'init' },
          { id: 'b', version: 2, payload: 'new' },
        ],
      },
      {
        id: 'tc-2',
        description: 'Handles empty event batch',
        inputLabel: '([])',
        args: [[]],
        expected: [],
      },
    ],
  },
  {
    id: 'sql-index-sargable',
    language: 'sql',
    title: 'Eliminate Non-SARGable Filter Scan',
    summary: 'Rewrite a slow function-wrapped WHERE clause to use a B-Tree index.',
    difficulty: 'Advanced',
    jobLevel: 'Senior',
    skillPillar: 'Data & Query Optimization',
    xpReward: 100,
    estimatedMinutes: 12,
    functionName: 'sargable_audit_query',
    lessonTitle: 'SARGability & Index Range Scans',
    lessonBody:
      'Wrapping an indexed timestamp column inside `EXTRACT(YEAR FROM created_at)` forces a full table scan because the B-Tree stores raw timestamps, not extracted years. Rewriting as a half-open range enables an index range scan.',
    lessonSnippet: `WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'`,
    prompt:
      'Rewrite the slow query on `audit_events(id, actor_id, created_at)` to retrieve 2026 events without wrapping `created_at` in `EXTRACT` or `YEAR()`.',
    starterCode: `-- Slow query forces sequential scan:
SELECT id, actor_id, created_at
FROM audit_events
WHERE EXTRACT(YEAR FROM created_at) = 2026;`,
    solutionCode: `SELECT id, actor_id, created_at
FROM audit_events
WHERE created_at >= '2026-01-01'
  AND created_at < '2027-01-01';`,
    requiredPatterns: ['created_at\\s*>=', 'created_at\\s*<', '2026-01-01', '2027-01-01'],
    antiPatterns: [
      {
        pattern: 'EXTRACT\\s*\\(|YEAR\\s*\\(',
        message: 'Function call on indexed column prevents B-Tree range scan.',
      },
    ],
    testCases: [
      {
        id: 'tc-1',
        description: 'Index range scan bounds [2026-01-01, 2027-01-01)',
        inputLabel: 'audit_events index(created_at)',
        args: ['2026'],
        expected: 'Index Range Scan',
      },
    ],
  },
  {
    id: 'rust-lockfree-ring',
    language: 'rust',
    title: 'Bounded Ring Buffer Enqueue',
    summary: 'Implement deterministic fixed-capacity circular buffer wraparound.',
    difficulty: 'Advanced',
    jobLevel: 'Staff',
    skillPillar: 'Systems & Concurrency',
    xpReward: 100,
    estimatedMinutes: 22,
    functionName: 'push_overwrite',
    lessonTitle: 'Fixed-Memory Telemetry Queues',
    lessonBody:
      'High-frequency kernel and audio pipelines avoid dynamic resizing by indexing a fixed slice modulo capacity: `(head + len) % cap`.',
    lessonSnippet: `let idx = (self.head + self.len) % self.buf.len();`,
    prompt:
      'Complete `RingBuffer::push_overwrite(&mut self, val: i32)` so new items append when space remains, or overwrite the oldest slot and advance `head` when full.',
    starterCode: `pub struct RingBuffer {
    buf: Vec<i32>,
    head: usize,
    len: usize,
}

impl RingBuffer {
    pub fn push_overwrite(&mut self, val: i32) {
        // Handle capacity == 0, normal append, and overwrite wraparound
    }
}`,
    solutionCode: `pub struct RingBuffer {
    buf: Vec<i32>,
    head: usize,
    len: usize,
}

impl RingBuffer {
    pub fn push_overwrite(&mut self, val: i32) {
        let cap = self.buf.len();
        if cap == 0 {
            return;
        }
        if self.len == cap {
            self.buf[self.head] = val;
            self.head = (self.head + 1) % cap;
        } else {
            let idx = (self.head + self.len) % cap;
            self.buf[idx] = val;
            self.len += 1;
        }
    }
}`,
    requiredPatterns: ['buf\\.len', '%\\s*cap|%', 'head', 'len'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Wraps head pointer when overwriting full capacity=3 buffer',
        inputLabel: 'cap=3, push(1,2,3,4)',
        args: [[1, 2, 3, 4]],
        expected: [4, 2, 3],
      },
    ],
  },
  {
    id: 'cpp-lru-cache',
    language: 'cpp',
    title: 'O(1) LRU Cache Eviction',
    summary: 'Combine std::list and std::unordered_map for constant-time cache hits.',
    difficulty: 'Advanced',
    jobLevel: 'Staff',
    skillPillar: 'Algorithms & Data Structures',
    xpReward: 100,
    estimatedMinutes: 20,
    functionName: 'LRUCache::get',
    lessonTitle: 'Iterator Stability with std::list::splice',
    lessonBody:
      '`std::list` iterators remain valid across insertions and `splice()` moves, allowing an `unordered_map<int, std::list<...>::iterator>` to promote accessed keys to the front in O(1) with zero heap churn.',
    lessonSnippet: `order_.splice(order_.begin(), order_, it->second);`,
    prompt:
      'Implement `get(int key)` on `LRUCache` so an existing key promotes its node to the front of `order_` via `splice` and returns its value, or returns `-1` on a cache miss.',
    starterCode: `#include <list>
#include <unordered_map>

class LRUCache {
  std::list<std::pair<int, int>> order_;
  std::unordered_map<int, std::list<std::pair<int, int>>::iterator> index_;
public:
  int get(int key) {
    // Promote hit to front using splice and return value
    return -1;
  }
};`,
    solutionCode: `#include <list>
#include <unordered_map>

class LRUCache {
  std::list<std::pair<int, int>> order_;
  std::unordered_map<int, std::list<std::pair<int, int>>::iterator> index_;
public:
  int get(int key) {
    auto it = index_.find(key);
    if (it == index_.end()) return -1;
    order_.splice(order_.begin(), order_, it->second);
    return it->second->second;
  }
};`,
    requiredPatterns: ['index_\\.find', 'splice', 'begin\\(\\)', 'return'],
    testCases: [
      {
        id: 'tc-1',
        description: 'Promotes accessed key in O(1) without invalidating iterators',
        inputLabel: 'capacity=2, put(1,10), put(2,20), get(1)',
        args: [1],
        expected: 10,
      },
    ],
  },
];
