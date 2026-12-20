import { LanguageRoadmap, RoadmapStage } from '../types';

export const LANGUAGE_ROADMAPS: LanguageRoadmap[] = [
  {
    languageId: 'cpp',
    title: 'C++ Flowchart Roadmap (Beginner to Advanced)',
    description:
      'Step-by-step C++ flowchart from variables, data types, conditionals, and loops to pointers, OOP, RAII, and low-latency STL caches.',
    stages: [
      {
        id: 'cpp-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Variables, Data Types & Basic I/O',
        subtitle: 'Memory boxes, primitive types, constants, and console output',
        nodes: [
          {
            id: 'cpp-node-vars',
            title: 'Variables & Primitive Data Types',
            side: 'left',
            summary:
              'A variable is a named storage box in memory with a fixed type. C++ checks types at compile time so numbers, characters, and text are stored efficiently.',
            keyTakeaways: [
              'Always initialize variables when declaring them (`int age = 20;`)',
              'Use `const` for values that must never change after creation',
            ],
            codeExample: `int score = 95;\ndouble price = 19.99;\nchar grade = 'A';\nbool passed = true;`,
            subTopics: [
              {
                id: 'cpp-sub-int-double',
                title: 'int, double & float',
                definition:
                  '`int` stores whole numbers without decimals, while `double` stores high-precision floating-point decimal numbers.',
                exampleCode: `int students = 32;\ndouble average = 87.5;`,
              },
              {
                id: 'cpp-sub-char-string',
                title: 'char, bool & std::string',
                definition:
                  '`char` holds one character in single quotes, `bool` holds true/false, and `std::string` holds full text.',
                exampleCode: `#include <string>\nchar initial = 'K';\nbool active = true;\nstd::string course = "C++ Core";`,
              },
              {
                id: 'cpp-sub-const',
                title: 'const & auto Keywords',
                definition:
                  '`const` prevents accidental edits to a variable, and `auto` lets the compiler infer the exact type from the right-hand value.',
                exampleCode: `const int MAX_USERS = 100;\nauto taxRate = 0.08; // double`,
              },
            ],
          },
          {
            id: 'cpp-node-io-ops',
            title: 'Operators & Console I/O (cin / cout)',
            side: 'right',
            summary:
              'Operators perform math and comparisons on variables, while `std::cout` prints output and `std::cin` reads keyboard input.',
            keyTakeaways: [
              'Use `<<` with `std::cout` to send data to the screen',
              'Watch out for integer division (`5 / 2 == 2`) vs decimal (`5.0 / 2 == 2.5`)',
            ],
            codeExample: `#include <iostream>\nint a = 10, b = 3;\nstd::cout << "Remainder: " << (a % b) << "\\n";`,
            subTopics: [
              {
                id: 'cpp-sub-arith',
                title: 'Arithmetic & Modulo (%)',
                definition:
                  'Standard math operators (`+`, `-`, `*`, `/`) plus `%` which returns the remainder of integer division.',
                exampleCode: `int sum = 7 + 3;      // 10\nint rem = 10 % 3;     // 1`,
              },
              {
                id: 'cpp-sub-compare',
                title: 'Comparison & Logical Operators',
                definition:
                  'Compare values using `==`, `!=`, `<`, `>` and combine conditions with `&&` (AND), `||` (OR), and `!` (NOT).',
                exampleCode: `bool canEnroll = (age >= 18) && hasTicket;`,
              },
            ],
          },
        ],
      },
      {
        id: 'cpp-stage-2',
        stepNumber: '02',
        level: 'Beginner',
        title: 'Control Flow, Loops, Functions & Vectors',
        subtitle: 'Making decisions, repeating work, reusable functions, and dynamic lists',
        nodes: [
          {
            id: 'cpp-node-flow-loops',
            title: 'Conditionals & Loops (if / for / while)',
            side: 'left',
            summary:
              'Conditionals branch execution depending on true/false expressions, while loops repeat a block until a stopping condition is met.',
            keyTakeaways: [
              'Use `if / else if / else` for range checks and `switch` for fixed integer/enum cases',
              'Prefer range-based `for (int x : vec)` when scanning every item',
            ],
            codeExample: `for (int i = 1; i <= 5; ++i) {\n  if (i % 2 == 0) std::cout << i << " even\\n";\n}`,
            subTopics: [
              {
                id: 'cpp-sub-if-switch',
                title: 'if/else & switch Statements',
                definition:
                  '`if/else` evaluates boolean conditions sequentially; `switch` jumps directly to a matching constant case.',
                exampleCode: `int level = 2;\nswitch (level) {\n  case 1: std::cout << "Junior"; break;\n  case 2: std::cout << "Mid"; break;\n  default: std::cout << "Senior";\n}`,
              },
              {
                id: 'cpp-sub-for-while',
                title: 'for, while & do-while Loops',
                definition:
                  '`for` is ideal when the iteration count is known; `while` repeats as long as a condition remains true.',
                exampleCode: `int n = 3;\nwhile (n > 0) {\n  std::cout << n-- << " ";\n}`,
              },
            ],
          },
          {
            id: 'cpp-node-max-challenge',
            title: 'Functions, Vectors & Max Element Loop',
            side: 'right',
            summary:
              'Functions package reusable logic with typed inputs and outputs, while `std::vector` stores a dynamically sized list of elements.',
            keyTakeaways: [
              'Pass containers by `const std::vector<T>&` to read without copying',
              'Always guard `.empty()` before reading `nums[0]`',
            ],
            codeExample: `int add(int a, int b) { return a + b; }\nstd::vector<int> nums = {4, 9, 2};`,
            challengeId: 'cpp-basics-max',
            subTopics: [
              {
                id: 'cpp-sub-functions',
                title: 'Functions & Pass-by-Reference',
                definition:
                  'Functions declare a return type, name, and parameters. Adding `&` modifies the caller variable or avoids copying large data.',
                exampleCode: `void increment(int& value) {\n  value += 1;\n}`,
              },
              {
                id: 'cpp-sub-vector',
                title: 'std::vector Dynamic Arrays',
                definition:
                  '`std::vector<T>` is a contiguous resizable array that grows automatically with `.push_back()` and tracks `.size()`.',
                exampleCode: `std::vector<int> scores = {80, 95};\nscores.push_back(100);`,
              },
            ],
          },
        ],
      },
      {
        id: 'cpp-stage-3',
        stepNumber: '03',
        level: 'Intermediate',
        title: 'Pointers, OOP Classes & RAII Memory',
        subtitle: 'Addresses, encapsulation, smart pointers, and leak-free lifetimes',
        nodes: [
          {
            id: 'cpp-node-pointers-oop',
            title: 'Pointers, References & Classes',
            side: 'left',
            summary:
              'A pointer holds a memory address (`int*`), a reference is a safe alias (`int&`), and a `class` bundles data with member functions.',
            keyTakeaways: [
              'Prefer references (`&`) over raw pointers when null is not allowed',
              'Keep class fields `private` and expose clean `public` methods',
            ],
            codeExample: `int x = 10;\nint* ptr = &x; // stores address of x\n*ptr = 25;     // updates x to 25`,
            subTopics: [
              {
                id: 'cpp-sub-ptr-ref',
                title: 'Pointers (*) vs. References (&)',
                definition:
                  'References must bind to an existing object and cannot be null; pointers can be reassigned or set to `nullptr`.',
                exampleCode: `int val = 42;\nint& ref = val;\nint* p = &val;\nif (p != nullptr) *p = 50;`,
              },
              {
                id: 'cpp-sub-classes',
                title: 'Classes & Constructors',
                definition:
                  'A class defines a custom blueprint with a constructor that initializes member fields cleanly upon creation.',
                exampleCode: `class Counter {\n  int count_ = 0;\npublic:\n  void inc() { ++count_; }\n  int value() const { return count_; }\n};`,
              },
            ],
          },
          {
            id: 'cpp-node-raii',
            title: 'RAII & Smart Pointers (unique_ptr)',
            side: 'right',
            summary:
              'RAII binds heap memory and file handles to stack object lifetimes so resources release automatically when leaving scope.',
            keyTakeaways: [
              'Use `std::make_unique<T>()` instead of manual `new` and `delete`',
              'Pass non-owning read views using `std::string_view`',
            ],
            codeExample: `#include <memory>\nauto node = std::make_unique<int>(42);\n// Freed automatically at end of scope`,
            subTopics: [
              {
                id: 'cpp-sub-unique-ptr',
                title: 'std::unique_ptr Ownership',
                definition:
                  '`std::unique_ptr` gives exclusive single-owner control over heap memory with zero overhead and automatic cleanup.',
                exampleCode: `auto buf = std::make_unique<int[]>(256);`,
              },
              {
                id: 'cpp-sub-shared-ptr',
                title: 'std::shared_ptr & string_view',
                definition:
                  '`std::shared_ptr` reference-counts shared ownership, while `std::string_view` reads slices of text without allocating.',
                exampleCode: `void logTitle(std::string_view title) {\n  std::cout << title << "\\n";\n}`,
              },
            ],
          },
        ],
      },
      {
        id: 'cpp-stage-4',
        stepNumber: '04',
        level: 'Advanced',
        title: 'STL Containers & O(1) Cache Architecture',
        subtitle: 'Hash maps, doubly-linked splicing, and deterministic low-latency paths',
        nodes: [
          {
            id: 'cpp-node-lru',
            title: 'O(1) LRU Cache Eviction',
            side: 'center',
            summary:
              'Pair `std::list::splice` with `std::unordered_map` iterators to look up and promote hot cache keys in constant O(1) time.',
            keyTakeaways: [
              '`std::list` iterators remain valid across `splice()` operations',
              'Evict the tail element (`order_.back()`) when capacity fills',
            ],
            codeExample: `order_.splice(order_.begin(), order_, it->second);`,
            challengeId: 'cpp-lru-cache',
            subTopics: [
              {
                id: 'cpp-sub-unordered-map',
                title: 'std::unordered_map Lookup',
                definition:
                  'Hash-backed key-value container offering O(1) average lookup time via `.find(key)`.',
                exampleCode: `std::unordered_map<int, int> cache;\nauto it = cache.find(7);`,
              },
              {
                id: 'cpp-sub-list-splice',
                title: 'std::list::splice Promotion',
                definition:
                  'Moves an existing linked-list node to the front in O(1) by relinking pointers without copying or allocating.',
                exampleCode: `order_.splice(order_.begin(), order_, nodeIt);`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    languageId: 'typescript',
    title: 'TypeScript Flowchart Roadmap (Beginner to Advanced)',
    description:
      'Start from variables, types, loops, and functions, then progress to discriminated unions and distributed systems.',
    stages: [
      {
        id: 'ts-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Variables, Data Types & Operators',
        subtitle: 'Your first building blocks: storing values, math, and strings',
        nodes: [
          {
            id: 'ts-node-vars',
            title: 'Variables (let vs. const) & Primitives',
            side: 'left',
            summary:
              'Variables store data in named references. Use `const` for fixed values and `let` when a value changes, annotated with `string`, `number`, or `boolean`.',
            keyTakeaways: [
              'Default to `const` unless reassignment is needed',
              'Use template literals (`Hello ${name}`) for readable string formatting',
            ],
            codeExample: `const userName: string = "Alex";\nlet score: number = 10;\nscore += 5;`,
            subTopics: [
              {
                id: 'ts-sub-primitives',
                title: 'string, number & boolean',
                definition:
                  'The three core primitive types representing text, numeric values, and true/false flags.',
                exampleCode: `const title: string = "Lesson 1";\nconst xp: number = 60;\nconst done: boolean = false;`,
              },
              {
                id: 'ts-sub-template',
                title: 'Template Literals & Strict Equality',
                definition:
                  'Backticks interpolate variables cleanly, and `===` compares both value and type without coercion surprises.',
                exampleCode: `const msg = \`Score: \${xp}\`;\nconst isPerfect = xp === 100;`,
              },
            ],
          },
          {
            id: 'ts-node-temp-challenge',
            title: 'Variables & Temperature Converter',
            side: 'right',
            summary:
              'Write your first typed conversion function using `const` variables and arithmetic expressions.',
            keyTakeaways: [
              'Annotate parameter and return types explicitly',
              'Use `Math.round()` to return an integer result',
            ],
            codeExample: `const fahrenheit: number = (celsius * 9) / 5 + 32;`,
            challengeId: 'ts-variables-temp',
            subTopics: [
              {
                id: 'ts-sub-math-ops',
                title: 'Arithmetic & Math.round()',
                definition:
                  'Combine `*`, `/`, and `+` with `Math.round()` to compute clean numeric outputs.',
                exampleCode: `const rounded = Math.round(77.6); // 78`,
              },
              {
                id: 'ts-sub-fn-sig',
                title: 'Typed Function Signatures',
                definition:
                  'Specify parameter types and return types so TypeScript verifies every call site.',
                exampleCode: `function double(n: number): number {\n  return n * 2;\n}`,
              },
            ],
          },
        ],
      },
      {
        id: 'ts-stage-2',
        stepNumber: '02',
        level: 'Beginner',
        title: 'Conditionals, Loops, Arrays & Functions',
        subtitle: 'Branching decisions, iteration, and structured objects',
        nodes: [
          {
            id: 'ts-node-flow',
            title: 'If/Else Decisions & For/While Loops',
            side: 'left',
            summary:
              'Conditionals choose which branch runs; loops repeat statements across items in an array or until a condition flips.',
            keyTakeaways: [
              'Use `for (const item of items)` for clean array iteration',
              'Guard edge cases early with `if (items.length === 0) return;`',
            ],
            codeExample: `const scores: number[] = [72, 91, 58];\nfor (const s of scores) {\n  if (s >= 60) console.log("Pass:", s);\n}`,
            subTopics: [
              {
                id: 'ts-sub-ifelse',
                title: 'if / else if / Ternary',
                definition:
                  'Control branching flow with `if/else` blocks or concise `cond ? a : b` ternary expressions.',
                exampleCode: `const label = score >= 60 ? "Pass" : "Retry";`,
              },
              {
                id: 'ts-sub-loops',
                title: 'for...of & while Loops',
                definition:
                  '`for...of` visits each element directly, while `while` keeps running while its condition holds.',
                exampleCode: `let total = 0;\nfor (const n of [2, 4, 6]) total += n;`,
              },
            ],
          },
          {
            id: 'ts-node-arrays-funcs',
            title: 'Arrays, Interfaces & Arrow Functions',
            side: 'right',
            summary:
              'Group lists with `T[]` and model structured records using TypeScript `interface` definitions.',
            keyTakeaways: [
              'Transform lists cleanly with `.map()` and `.filter()`',
              'Use `interface` to enforce object property types',
            ],
            codeExample: `interface Student { name: string; streak: number; }\nconst greet = (s: Student): string => \`Hi \${s.name}\`;`,
            subTopics: [
              {
                id: 'ts-sub-array-methods',
                title: 'Array map() & filter()',
                definition:
                  'Create transformed or filtered arrays without mutating the original list.',
                exampleCode: `const high = [40, 85, 92].filter((s) => s >= 80);`,
              },
              {
                id: 'ts-sub-interfaces',
                title: 'Object Interfaces',
                definition:
                  'Describe required and optional (`?`) properties on objects at compile time.',
                exampleCode: `interface Task { id: string; done: boolean; }`,
              },
            ],
          },
        ],
      },
      {
        id: 'ts-stage-3',
        stepNumber: '03',
        level: 'Intermediate',
        title: 'Type Narrowing, Stacks & Async Flow',
        subtitle: 'Discriminated unions, bracket parsing, and async cancellation',
        nodes: [
          {
            id: 'ts-node-strict-types',
            title: 'Discriminated Unions & Narrowing',
            side: 'left',
            summary:
              'Model explicit success and failure states with a shared literal `ok` tag so TypeScript narrows fields automatically.',
            keyTakeaways: [
              'Prefer discriminated unions over optional boolean flags',
              'Use `unknown` instead of `any` for external JSON payloads',
            ],
            codeExample: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };`,
            subTopics: [
              {
                id: 'ts-sub-unions',
                title: 'Tagged Union Narrowing',
                definition:
                  'Checking `if (res.ok)` tells TypeScript that `res.value` is safely accessible.',
                exampleCode: `if (res.ok) console.log(res.value);`,
              },
              {
                id: 'ts-sub-generics',
                title: 'Reusable Generics (<T>)',
                definition:
                  'Parameterize functions and interfaces over types while retaining full type inference.',
                exampleCode: `function first<T>(arr: T[]): T | undefined { return arr[0]; }`,
              },
            ],
          },
          {
            id: 'ts-node-brackets',
            title: 'Balanced Bracket Parser',
            side: 'right',
            summary:
              'Use a LIFO stack and delimiter lookup table to validate nested brackets in O(n) time.',
            keyTakeaways: [
              'Push opening brackets and verify matching pairs on pop',
              'Track maximum stack depth cleanly',
            ],
            codeExample: `const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };`,
            challengeId: 'ts-balanced-brackets',
            subTopics: [
              {
                id: 'ts-sub-stack',
                title: 'LIFO Stack Pattern',
                definition:
                  'Arrays act as O(1) stacks via `.push()` and `.pop()` for nested grammar validation.',
                exampleCode: `const stack: string[] = [];\nstack.push('(');\nconst last = stack.pop();`,
              },
              {
                id: 'ts-sub-record',
                title: 'Record<K, V> Lookup Maps',
                definition:
                  'Map closing symbols to their opening counterparts without repetitive if/else chains.',
                exampleCode: `if (stack.pop() !== pairs[ch]) return -1;`,
              },
            ],
          },
          {
            id: 'ts-node-async',
            title: 'Async/Await & AbortController',
            side: 'center',
            summary:
              'Coordinate asynchronous I/O with `try/catch` and cancel obsolete requests using `AbortSignal`.',
            keyTakeaways: [
              'Pass `signal` into `fetch()` to avoid race conditions',
              'Use `Promise.allSettled` when independent tasks can fail individually',
            ],
            codeExample: `const ctrl = new AbortController();\nawait fetch("/api/data", { signal: ctrl.signal });`,
            subTopics: [
              {
                id: 'ts-sub-async-await',
                title: 'Async/Await Error Handling',
                definition:
                  'Wrap `await` calls in `try/catch` to handle rejected promises predictably.',
                exampleCode: `try { const r = await fetch(url); } catch (e) { console.error(e); }`,
              },
              {
                id: 'ts-sub-abort',
                title: 'AbortSignal Timeouts',
                definition:
                  'Attach `AbortSignal.timeout(3000)` to prevent hung network requests.',
                exampleCode: `fetch(url, { signal: AbortSignal.timeout(3000) });`,
              },
            ],
          },
        ],
      },
      {
        id: 'ts-stage-4',
        stepNumber: '04',
        level: 'Advanced',
        title: 'Rate Control & Distributed Reliability',
        subtitle: 'Sliding windows and idempotent event streams',
        nodes: [
          {
            id: 'ts-node-rate-limiter',
            title: 'Sliding Window Rate Limiter',
            side: 'left',
            summary:
              'Enforce strict per-client request quotas across a rolling window with O(1) amortized head-pointer eviction.',
            keyTakeaways: [
              'Evict expired timestamps older than `ts - windowMs`',
              'Prevent boundary burst spikes seen in fixed counters',
            ],
            codeExample: `while (head < accepted.length && ts - accepted[head] >= windowMs) head++;`,
            challengeId: 'ts-rate-limiter',
            subTopics: [
              {
                id: 'ts-sub-head-ptr',
                title: 'Head-Pointer Queue Eviction',
                definition:
                  'Advance an integer `head` index instead of calling `array.shift()` (which costs O(n)).',
                exampleCode: `const activeCount = accepted.length - head;`,
              },
              {
                id: 'ts-sub-window-bounds',
                title: 'Half-Open Window Boundaries',
                definition:
                  'Check `ts - old >= windowMs` accurately so requests at exact boundaries are handled consistently.',
                exampleCode: `if (activeCount < limit) accepted.push(ts);`,
              },
            ],
          },
          {
            id: 'ts-node-dedupe',
            title: 'Idempotent Event Deduplicator',
            side: 'right',
            summary:
              'Deduplicate out-of-order queue messages by retaining only the highest monotonic revision per ID.',
            keyTakeaways: [
              'Index incoming batches in a `Map<string, Event>`',
              'Ignore stale retries with lower version numbers',
            ],
            codeExample: `if (!prev || ev.version > prev.version) best.set(ev.id, ev);`,
            challengeId: 'ts-event-dedupe',
            subTopics: [
              {
                id: 'ts-sub-map-dedupe',
                title: 'Map Key Deduplication',
                definition:
                  'Use `Map` for O(1) key lookup while keeping insertion and comparison explicit.',
                exampleCode: `const best = new Map<string, Event>();`,
              },
              {
                id: 'ts-sub-sort-locale',
                title: 'Deterministic ID Sorting',
                definition:
                  'Sort final output consistently with `a.id.localeCompare(b.id)`.',
                exampleCode: `Array.from(best.values()).sort((a, b) => a.id.localeCompare(b.id));`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    languageId: 'python',
    title: 'Python Flowchart Roadmap (Beginner to Advanced)',
    description:
      'From variables, lists, and loops to O(n) hash maps and defensive production log pipelines.',
    stages: [
      {
        id: 'py-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Variables, Types & Basic Operations',
        subtitle: 'Readable syntax, numbers, strings, booleans, and f-strings',
        nodes: [
          {
            id: 'py-node-vars',
            title: 'Variables, Strings & Numbers',
            side: 'left',
            summary:
              'Python creates variables with `=` without explicit type keywords. Core types are `int`, `float`, `str`, and `bool`.',
            keyTakeaways: [
              'Use `snake_case` for variable and function names',
              'Use f-strings (`f"Hi {name}"`) for clean text formatting',
            ],
            codeExample: `name = "Maya"\nage = 24\nis_active = True\nprint(f"{name} is {age}")`,
            subTopics: [
              {
                id: 'py-sub-types',
                title: 'int, float, str & bool',
                definition:
                  'Dynamic built-in types for whole numbers, decimals, text, and logical true/false values.',
                exampleCode: `count = 5\nratio = 0.75\ntag = "python"`,
              },
              {
                id: 'py-sub-fstring',
                title: 'f-Strings & Division (// vs /)',
                definition:
                  '`/` performs floating-point division while `//` performs floor integer division.',
                exampleCode: `half = 5 / 2    # 2.5\nwhole = 5 // 2  # 2`,
              },
            ],
          },
          {
            id: 'py-node-lists',
            title: 'Lists, Tuples & If/Else Basics',
            side: 'right',
            summary:
              'Store ordered mutable sequences in `list` (`[...]`), immutable records in `tuple`, and branch with `if / elif / else`.',
            keyTakeaways: [
              'Indentation (4 spaces) defines every Python code block',
              'Access elements from the end with negative indexing (`items[-1]`)',
            ],
            codeExample: `scores = [75, 92, 54]\nif scores[0] >= 60:\n    print("Passed")`,
            subTopics: [
              {
                id: 'py-sub-list-slice',
                title: 'List Slicing & Negative Indexing',
                definition:
                  'Extract sub-lists cleanly using `items[start:stop]` without manual loops.',
                exampleCode: `top_two = [98, 91, 80][:2]  # [98, 91]`,
              },
              {
                id: 'py-sub-elif',
                title: 'if / elif / else Branching',
                definition:
                  'Chain mutually exclusive conditions clearly using `elif` and fallback `else`.',
                exampleCode: `if x > 0: label = "pos"\nelif x < 0: label = "neg"\nelse: label = "zero"`,
              },
            ],
          },
        ],
      },
      {
        id: 'py-stage-2',
        stepNumber: '02',
        level: 'Beginner',
        title: 'Loops, Functions & Practice Drill',
        subtitle: 'Automating repetition with for/while loops and def functions',
        nodes: [
          {
            id: 'py-node-loops',
            title: 'For Loops, While Loops & Functions',
            side: 'left',
            summary:
              'Iterate over collections with `for item in items:`, repeat conditionally with `while`, and package logic with `def`.',
            keyTakeaways: [
              'Use `enumerate(items)` when you need both index and value',
              'Keep functions small with a clear `return` value',
            ],
            codeExample: `def double_all(nums):\n    return [n * 2 for n in nums]`,
            subTopics: [
              {
                id: 'py-sub-for-range',
                title: 'for...in & range()',
                definition:
                  'Iterate directly over sequences or generate numeric steps with `range(start, stop)`.',
                exampleCode: `for i in range(1, 4):\n    print(i)`,
              },
              {
                id: 'py-sub-def',
                title: 'Defining Functions (def)',
                definition:
                  'Declare reusable functions with optional default arguments and type hints.',
                exampleCode: `def greet(name: str = "Student") -> str:\n    return f"Hello, {name}"`,
              },
            ],
          },
          {
            id: 'py-node-grade-challenge',
            title: 'Variables, Loops & Passing Score Counter',
            side: 'right',
            summary:
              'Practice Python variables, a for-loop, and an if-statement in an interactive challenge.',
            keyTakeaways: [
              'Initialize a counter variable before starting the loop',
              'Increment when `score >= 60` and return the count',
            ],
            codeExample: `passed = 0\nfor s in scores:\n    if s >= 60: passed += 1`,
            challengeId: 'py-basics-grade',
            subTopics: [
              {
                id: 'py-sub-accumulator',
                title: 'Accumulator Pattern',
                definition:
                  'Start a counter at `0` outside the loop and increment it inside matching conditions.',
                exampleCode: `total = 0\nfor n in nums: total += n`,
              },
              {
                id: 'py-sub-edge-empty',
                title: 'Empty List Safety',
                definition:
                  'A `for` loop over `[]` executes zero times, naturally returning the initial `0` count.',
                exampleCode: `count_passing_scores([]) # returns 0`,
              },
            ],
          },
        ],
      },
      {
        id: 'py-stage-3',
        stepNumber: '03',
        level: 'Intermediate',
        title: 'Dictionaries, Sets & Linear Algorithms',
        subtitle: 'Hash lookups, comprehensions, and O(n) problem solving',
        nodes: [
          {
            id: 'py-node-dicts',
            title: 'Dictionaries, Sets & Comprehensions',
            side: 'left',
            summary:
              'Dictionaries (`dict`) map keys to values in O(1) average time, while `set` tracks unique items instantaneously.',
            keyTakeaways: [
              'Use `.get(key, default)` to prevent `KeyError` crashes',
              'Use generator expressions on large files to save memory',
            ],
            codeExample: `ages = {"ada": 36, "linus": 54}\nprint(ages.get("grace", 0))`,
            subTopics: [
              {
                id: 'py-sub-dict-get',
                title: 'Safe Dictionary Lookups',
                definition:
                  '`.get()` returns a fallback default instead of raising an exception when a key is missing.',
                exampleCode: `counts[k] = counts.get(k, 0) + 1`,
              },
              {
                id: 'py-sub-set',
                title: 'Set Deduplication',
                definition:
                  'Convert any iterable into a `set` for O(1) membership checks (`x in seen`).',
                exampleCode: `unique_ids = set([1, 2, 2, 3])`,
              },
            ],
          },
          {
            id: 'py-node-twosum',
            title: 'Single-Pass Complement Lookup',
            side: 'right',
            summary:
              'Replace quadratic nested loops with a single-pass dictionary complement map.',
            keyTakeaways: [
              'Compute `complement = target - num` during one scan',
              'Check `complement in seen` before inserting `num`',
            ],
            codeExample: `seen = {}\nfor i, num in enumerate(nums):\n    if target - num in seen: return [seen[target - num], i]`,
            challengeId: 'py-two-sum-pairs',
            subTopics: [
              {
                id: 'py-sub-enumerate',
                title: 'enumerate() Index + Value',
                definition:
                  'Yields `(index, value)` tuples cleanly without managing a manual `i += 1` counter.',
                exampleCode: `for idx, val in enumerate(["a", "b"]): print(idx, val)`,
              },
              {
                id: 'py-sub-complement',
                title: 'Hash Complement Pattern',
                definition:
                  'Store seen numbers as dictionary keys so finding the matching pair takes O(1) time.',
                exampleCode: `seen[num] = i`,
              },
            ],
          },
        ],
      },
      {
        id: 'py-stage-4',
        stepNumber: '04',
        level: 'Advanced',
        title: 'Type Hints & Production Log Pipelines',
        subtitle: 'Static typing with dataclasses and defensive telemetry aggregation',
        nodes: [
          {
            id: 'py-node-typing',
            title: 'Type Hints & Frozen Dataclasses',
            side: 'left',
            summary:
              'Annotate function boundaries for static `mypy`/`pyright` verification and define immutable value models with `@dataclass(frozen=True)`.',
            keyTakeaways: [
              'Frozen dataclasses prevent accidental mutation across threads',
              'Use `Protocol` for structural duck-typing interfaces',
            ],
            codeExample: `from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Event: route: str; status: int`,
            subTopics: [
              {
                id: 'py-sub-dataclass',
                title: '@dataclass(frozen=True)',
                definition:
                  'Automatically generates `__init__`, `__repr__`, and equality while blocking field reassignment.',
                exampleCode: `@dataclass(frozen=True)\nclass Point: x: int; y: int`,
              },
              {
                id: 'py-sub-protocol',
                title: 'typing.Protocol Contracts',
                definition:
                  'Define expected methods structurally without forcing classes to inherit from a base class.',
                exampleCode: `from typing import Protocol\nclass Serializable(Protocol):\n    def to_json(self) -> str: ...`,
              },
            ],
          },
          {
            id: 'py-node-logs',
            title: 'Production Log Error Aggregator',
            side: 'right',
            summary:
              'Parse noisy log lines defensively and rank failing 5xx routes using `collections.Counter`.',
            keyTakeaways: [
              'Validate field count and `.isdigit()` before casting `int()`',
              'Return ranked incidents via `counts.most_common()`',
            ],
            codeExample: `from collections import Counter\ncounts = Counter()\ncounts[route] += 1`,
            challengeId: 'py-log-anomaly',
            subTopics: [
              {
                id: 'py-sub-counter',
                title: 'collections.Counter',
                definition:
                  'Specialized dictionary subclass for tallying hashable objects and extracting top-N frequencies.',
                exampleCode: `Counter(["/a", "/b", "/a"]).most_common(1)`,
              },
              {
                id: 'py-sub-safe-split',
                title: 'Defensive Line Parsing',
                definition:
                  'Strip whitespace and skip malformed lines rather than crashing a production log pipeline.',
                exampleCode: `parts = line.strip().split()\nif len(parts) != 3: continue`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    languageId: 'rust',
    title: 'Rust Flowchart Roadmap (Beginner to Advanced)',
    description:
      'Learn variables, mutability, and pattern matching before conquering borrowing, slices, and ring buffers.',
    stages: [
      {
        id: 'rs-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Variables, Mutability & Scalar Types',
        subtitle: 'Why Rust defaults to immutable variables and how `mut` works',
        nodes: [
          {
            id: 'rs-node-vars',
            title: 'Variables (let vs. let mut) & Types',
            side: 'left',
            summary:
              'Variables declared with `let` cannot be changed unless you opt into mutability with `let mut`.',
            keyTakeaways: [
              'Integers (`i32`, `u64`, `usize`) and floats (`f64`) have explicit bit widths',
              'Shadowing (`let x = x + 1;`) creates a new immutable binding',
            ],
            codeExample: `let x: i32 = 5;\nlet mut count: i32 = 0;\ncount += x;`,
            subTopics: [
              {
                id: 'rs-sub-let-mut',
                title: 'let vs. let mut',
                definition:
                  'Immutability by default prevents accidental state changes; `mut` makes intent visible to every reader.',
                exampleCode: `let limit = 10;\nlet mut total = 0;\ntotal += limit;`,
              },
              {
                id: 'rs-sub-scalars',
                title: 'Scalar Types & Tuples',
                definition:
                  'Fixed-width numbers (`i32`, `u32`, `usize`), `bool`, `char` (4-byte Unicode), and fixed tuples.',
                exampleCode: `let pair: (i32, bool) = (42, true);`,
              },
            ],
          },
          {
            id: 'rs-node-basics-challenge',
            title: 'Variables, Mutability & Sum Loop',
            side: 'right',
            summary:
              'Practice `let mut` variables, `for` loops over slices, and `if` conditionals in Rust.',
            keyTakeaways: [
              'Iterate over `&[i32]` without copying or consuming the slice',
              'Accumulate only values matching `n > 0`',
            ],
            codeExample: `let mut total = 0;\nfor &n in nums { if n > 0 { total += n; } }`,
            challengeId: 'rust-basics-mut',
            subTopics: [
              {
                id: 'rs-sub-for-slice',
                title: 'Looping Over Slices (&[T])',
                definition:
                  'Borrowing a slice `&[i32]` lets a function read arrays or `Vec<i32>` without taking ownership.',
                exampleCode: `for &item in items { println!("{}", item); }`,
              },
              {
                id: 'rs-sub-expr-return',
                title: 'Expression-Based Returns',
                definition:
                  'In Rust, the final expression without a semicolon is automatically returned from a block or function.',
                exampleCode: `fn square(x: i32) -> i32 { x * x }`,
              },
            ],
          },
        ],
      },
      {
        id: 'rs-stage-2',
        stepNumber: '02',
        level: 'Beginner',
        title: 'Functions, Match & Option / Result',
        subtitle: 'Replacing null pointers with compile-time verified variants',
        nodes: [
          {
            id: 'rs-node-match',
            title: 'Pattern Matching & Enums',
            side: 'center',
            summary:
              'Rust eliminates null-pointer bugs by representing missing values with `Option<T>` and errors with `Result<T, E>`.',
            keyTakeaways: [
              'The compiler verifies every `match` covers all possible variants',
              'Propagate `Result` errors cleanly with the `?` operator',
            ],
            codeExample: `match maybe_val {\n  Some(v) => println!("Found {}", v),\n  None => println!("Empty"),\n}`,
            subTopics: [
              {
                id: 'rs-sub-option',
                title: 'Option<T> (Some / None)',
                definition:
                  'Forces callers to handle the `None` case explicitly before reading the inner value `T`.',
                exampleCode: `let first = nums.first().copied().unwrap_or(0);`,
              },
              {
                id: 'rs-sub-result',
                title: 'Result<T, E> & ? Operator',
                definition:
                  'Represents recoverable errors (`Ok(val)` or `Err(e)`); `?` returns early on `Err`.',
                exampleCode: `let n: i32 = input.trim().parse()?;`,
              },
            ],
          },
        ],
      },
      {
        id: 'rs-stage-3',
        stepNumber: '03',
        level: 'Intermediate',
        title: 'Ownership, Borrowing & Zero-Copy Slices',
        subtitle: 'Compile-time memory safety without garbage collection',
        nodes: [
          {
            id: 'rs-node-borrow',
            title: 'Borrowing Rules & Lifetimes',
            side: 'left',
            summary:
              'At any point, you may have either one `&mut` reference or any number of immutable `&` references—never both.',
            keyTakeaways: [
              'Accept `&str` instead of `&String` in parameters',
              'Lifetime elision connects output slices to input slices automatically',
            ],
            codeExample: `fn first_word(s: &str) -> Option<&str> {\n  s.split_whitespace().next()\n}`,
            subTopics: [
              {
                id: 'rs-sub-move-borrow',
                title: 'Move vs. Borrow Semantics',
                definition:
                  'Passing ownership moves the value; passing `&T` borrows read-only access without moving.',
                exampleCode: `fn print_len(s: &str) { println!("{}", s.len()); }`,
              },
              {
                id: 'rs-sub-str-slice',
                title: '&str vs. String',
                definition:
                  '`String` owns heap-allocated UTF-8 bytes; `&str` is a lightweight borrowed view into any string.',
                exampleCode: `let owned = String::from("hello");\nlet view: &str = &owned[0..2];`,
              },
            ],
          },
          {
            id: 'rs-node-scanner',
            title: 'Zero-Copy Token Scanner',
            side: 'right',
            summary:
              'Borrow the longest whitespace-delimited token directly from the input slice with zero heap allocations.',
            keyTakeaways: [
              'Chain `split_whitespace()` with `max_by_key`',
              'Avoid `.to_string()` inside hot parsing paths',
            ],
            codeExample: `input.split_whitespace().max_by_key(|t| t.len())`,
            challengeId: 'rust-slice-ownership',
            subTopics: [
              {
                id: 'rs-sub-iterators',
                title: 'Zero-Cost Iterators',
                definition:
                  'Iterator combinators compile down to tight machine loops with no intermediate collections.',
                exampleCode: `(1..=5).filter(|x| x % 2 == 0).sum::<i32>()`,
              },
              {
                id: 'rs-sub-max-by',
                title: 'max_by_key Combinator',
                definition:
                  'Returns `Option<Item>` holding the maximum element according to a key closure.',
                exampleCode: `words.iter().max_by_key(|w| w.len())`,
              },
            ],
          },
        ],
      },
      {
        id: 'rs-stage-4',
        stepNumber: '04',
        level: 'Advanced',
        title: 'Fixed-Memory Systems Structures',
        subtitle: 'Bounded capacity, modulo wraparound, and predictable latency',
        nodes: [
          {
            id: 'rs-node-ring',
            title: 'Bounded Ring Buffer Enqueue',
            side: 'center',
            summary:
              'Index a preallocated `Vec<i32>` modulo capacity `(head + len) % cap` for constant-time overwrite queues.',
            keyTakeaways: [
              'Check `cap == 0` before performing modulo arithmetic',
              'Advance `head = (head + 1) % cap` when overwriting full slots',
            ],
            codeExample: `let idx = (self.head + self.len) % cap;\nself.buf[idx] = val;`,
            challengeId: 'rust-lockfree-ring',
            subTopics: [
              {
                id: 'rs-sub-modulo',
                title: 'Circular Modulo Indexing',
                definition:
                  'Wrap linear indices around a fixed array boundary without shifting elements in memory.',
                exampleCode: `self.head = (self.head + 1) % cap;`,
              },
              {
                id: 'rs-sub-cap-guard',
                title: 'Zero-Capacity Invariants',
                definition:
                  'Return early if buffer length is zero to avoid division/modulo-by-zero panics.',
                exampleCode: `if cap == 0 { return; }`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    languageId: 'go',
    title: 'Go Flowchart Roadmap (Beginner to Advanced)',
    description:
      'Start with `:=` variables, slices, and loops, then master contexts and goroutine worker pools.',
    stages: [
      {
        id: 'go-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Variables, Types & Basic Slices',
        subtitle: 'Go’s clean syntax: `var`, `:=`, slices, and `for` loops',
        nodes: [
          {
            id: 'go-node-vars',
            title: 'Variables (var vs. :=) & Zero Values',
            side: 'left',
            summary:
              'Go initializes unpopulated variables to predictable zero values (`0`, `""`, `false`) and provides short declaration `:=` inside functions.',
            keyTakeaways: [
              'Go uses a single loop keyword (`for`) for all loop styles',
              'Uppercase names are exported outside the package',
            ],
            codeExample: `count := 0\nvar label string // ""\nfor i := 0; i < 3; i++ { count++ }`,
            subTopics: [
              {
                id: 'go-sub-short-decl',
                title: 'Short Declaration (:=) & Zero Values',
                definition:
                  '`:=` infers the variable type automatically; `var` explicitly sets a type with a safe zero default.',
                exampleCode: `name := "Go"\nvar retries int // defaults to 0`,
              },
              {
                id: 'go-sub-for-only',
                title: 'for, while-style & range',
                definition:
                  'Use `for i := 0; ...`, `for cond { ... }`, or `for idx, val := range slice`.',
                exampleCode: `for _, v := range []int{1, 2, 3} {\n  fmt.Println(v)\n}`,
              },
            ],
          },
          {
            id: 'go-node-evens',
            title: 'Go Variables, Slices & Even Filter',
            side: 'right',
            summary:
              'Practice declaring slices, iterating with `range`, and collecting even values using `append`.',
            keyTakeaways: [
              'Ignore unused index variables with `_` in `range`',
              'Grow a slice dynamically with `append(slice, item)`',
            ],
            codeExample: `evens := []int{}\nfor _, n := range nums {\n  if n%2 == 0 { evens = append(evens, n) }\n}`,
            challengeId: 'go-basics-loops',
            subTopics: [
              {
                id: 'go-sub-slices',
                title: 'Slices & append()',
                definition:
                  'Slices are dynamic views over backing arrays that grow smoothly via `append`.',
                exampleCode: `s := make([]int, 0, 4)\ns = append(s, 10, 20)`,
              },
              {
                id: 'go-sub-multi-return',
                title: 'Multiple Return Values',
                definition:
                  'Go functions commonly return `(value, error)` pairs instead of throwing exceptions.',
                exampleCode: `func divide(a, b int) (int, error) { ... }`,
              },
            ],
          },
        ],
      },
      {
        id: 'go-stage-2',
        stepNumber: '02',
        level: 'Intermediate',
        title: 'Structs, Contexts & Error Propagation',
        subtitle: 'Cancellation boundaries and explicit `%w` error wrapping',
        nodes: [
          {
            id: 'go-node-ctx',
            title: 'Context-Aware Retry Backoff',
            side: 'left',
            summary:
              'Select on `ctx.Done()` alongside timers so canceled HTTP/RPC calls release goroutines immediately.',
            keyTakeaways: [
              'Pass `ctx context.Context` as the first parameter',
              'Never block with `time.Sleep` inside cancelable loops',
            ],
            codeExample: `select {\ncase <-ctx.Done(): return ctx.Err()\ncase <-time.After(delay):\n}`,
            challengeId: 'go-context-timeout',
            subTopics: [
              {
                id: 'go-sub-select',
                title: 'Multiplexing with select',
                definition:
                  '`select` waits on multiple channel operations simultaneously and executes whichever is ready first.',
                exampleCode: `select { case msg := <-ch: use(msg) case <-ctx.Done(): return }`,
              },
              {
                id: 'go-sub-ctx-err',
                title: 'ctx.Done() & ctx.Err()',
                definition:
                  'When a deadline expires or caller cancels, `ctx.Done()` closes immediately and `ctx.Err()` explains why.',
                exampleCode: `if err := ctx.Err(); err != nil { return err }`,
              },
            ],
          },
          {
            id: 'go-node-errors',
            title: 'Error Wrapping (%w) & Interfaces',
            side: 'right',
            summary:
              'Wrap errors with `fmt.Errorf("...: %w", err)` and define small implicit interfaces.',
            keyTakeaways: [
              'Inspect wrapped sentinel errors using `errors.Is`',
              'Keep interfaces small (1–2 methods) at the consumer side',
            ],
            codeExample: `if err != nil { return fmt.Errorf("fetch user: %w", err) }`,
            subTopics: [
              {
                id: 'go-sub-errors-is',
                title: 'errors.Is & errors.As',
                definition:
                  'Unwrap error chains safely to match sentinel errors or typed error structs.',
                exampleCode: `if errors.Is(err, context.Canceled) { return }`,
              },
              {
                id: 'go-sub-interfaces',
                title: 'Implicit Interfaces',
                definition:
                  'Any struct implementing the required method signatures satisfies an interface automatically.',
                exampleCode: `type Reader interface { Read(p []byte) (int, error) }`,
              },
            ],
          },
        ],
      },
      {
        id: 'go-stage-3',
        stepNumber: '03',
        level: 'Advanced',
        title: 'Bounded Concurrency Patterns',
        subtitle: 'Worker pools, WaitGroups, and leak-free channel lifecycles',
        nodes: [
          {
            id: 'go-node-pool',
            title: 'Bounded Goroutine Worker Pool',
            side: 'center',
            summary:
              'Fan out jobs across a fixed pool of N workers reading from a buffered channel and synchronizing with `sync.WaitGroup`.',
            keyTakeaways: [
              'Close input channels from the sender once all jobs are queued',
              'Always call `defer wg.Done()` inside worker goroutines',
            ],
            codeExample: `var wg sync.WaitGroup\nfor w := 0; w < workers; w++ {\n  wg.Add(1)\n  go func() { defer wg.Done() }()\n}`,
            challengeId: 'go-worker-pool',
            subTopics: [
              {
                id: 'go-sub-waitgroup',
                title: 'sync.WaitGroup Lifecycle',
                definition:
                  'Call `wg.Add(1)` before spawning each goroutine, `defer wg.Done()` inside it, and `wg.Wait()` to join.',
                exampleCode: `wg.Add(1)\ngo func() { defer wg.Done(); work() }()`,
              },
              {
                id: 'go-sub-buffered-ch',
                title: 'Buffered Channels & close()',
                definition:
                  'Closing a channel after sending lets `for job := range ch` terminate cleanly across all workers.',
                exampleCode: `ch := make(chan int, len(jobs))\nclose(ch)`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    languageId: 'sql',
    title: 'SQL Flowchart Roadmap (Beginner to Advanced)',
    description:
      'Begin with SELECT, WHERE, and ORDER BY before mastering joins, window frames, and B-Tree index tuning.',
    stages: [
      {
        id: 'sql-stage-1',
        stepNumber: '01',
        level: 'Beginner',
        title: 'Tables, Columns & Filtering Rows',
        subtitle: 'Reading data cleanly with SELECT, FROM, WHERE, and ORDER BY',
        nodes: [
          {
            id: 'sql-node-basics',
            title: 'Relational Tables & Basic Filtering',
            side: 'left',
            summary:
              'SQL queries declare *what* data you want: `SELECT` picks columns, `FROM` picks the table, and `WHERE` filters rows.',
            keyTakeaways: [
              'List exact column names instead of `SELECT *` in production',
              'Combine conditions with `AND`, `OR`, `IN`, and `IS NOT NULL`',
            ],
            codeExample: `SELECT name, email\nFROM users\nWHERE role = 'student'\nORDER BY name ASC;`,
            subTopics: [
              {
                id: 'sql-sub-select-where',
                title: 'SELECT, FROM & WHERE',
                definition:
                  'Filter rows before sorting or grouping so the database processes only relevant records.',
                exampleCode: `SELECT id, title FROM courses WHERE active = true;`,
              },
              {
                id: 'sql-sub-order-limit',
                title: 'ORDER BY & LIMIT',
                definition:
                  'Sort result rows ascending (`ASC`) or descending (`DESC`) and cap page size with `LIMIT`.',
                exampleCode: `SELECT name, xp FROM learners ORDER BY xp DESC LIMIT 10;`,
              },
            ],
          },
          {
            id: 'sql-node-select-challenge',
            title: 'Basic SELECT, WHERE & ORDER BY',
            side: 'right',
            summary:
              'Write your first relational query filtering qualifying students and ordering highest scores first.',
            keyTakeaways: [
              'Compare numeric columns cleanly with `>=`',
              'Sort descending using `ORDER BY score DESC`',
            ],
            codeExample: `SELECT id, name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC;`,
            challengeId: 'sql-basics-select',
            subTopics: [
              {
                id: 'sql-sub-comparisons',
                title: 'Numeric & Text Comparisons',
                definition:
                  'Use `=`, `<>`, `>=`, `BETWEEN`, and `LIKE` inside `WHERE` predicates.',
                exampleCode: `WHERE score BETWEEN 80 AND 100`,
              },
              {
                id: 'sql-sub-nulls',
                title: 'Handling NULL Safely',
                definition:
                  'Never test `col = NULL`; always use `IS NULL` or `IS NOT NULL` (and `COALESCE` for defaults).',
                exampleCode: `SELECT COALESCE(bio, 'No bio') FROM users;`,
              },
            ],
          },
        ],
      },
      {
        id: 'sql-stage-2',
        stepNumber: '02',
        level: 'Intermediate',
        title: 'Aggregations, CTEs & Window Functions',
        subtitle: 'GROUP BY summaries, readable CTEs, and partitioned rolling analytics',
        nodes: [
          {
            id: 'sql-node-window',
            title: 'Rolling 7-Day Revenue Window',
            side: 'left',
            summary:
              'Compute moving totals per region in a single sorted pass using `OVER (PARTITION BY ... ROWS BETWEEN ...)`.',
            keyTakeaways: [
              'Window functions preserve individual rows unlike `GROUP BY`',
              'Specify `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` for exact row windows',
            ],
            codeExample: `SUM(daily_total) OVER (\n  PARTITION BY region\n  ORDER BY order_date\n  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n)`,
            challengeId: 'sql-cohort-retention',
            subTopics: [
              {
                id: 'sql-sub-partition',
                title: 'PARTITION BY Grouping',
                definition:
                  'Resets the window calculation boundary for each distinct category such as `region` or `user_id`.',
                exampleCode: `RANK() OVER (PARTITION BY dept ORDER BY salary DESC)`,
              },
              {
                id: 'sql-sub-rows-frame',
                title: 'ROWS BETWEEN Frames',
                definition:
                  'Defines the exact sliding subset of preceding/following rows included in the aggregate.',
                exampleCode: `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`,
              },
            ],
          },
          {
            id: 'sql-node-cte',
            title: 'Readable CTE Pipelines (WITH)',
            side: 'right',
            summary:
              'Break multi-step queries into named intermediate steps using `WITH cte_name AS (...)`.',
            keyTakeaways: [
              'Filter early inside CTEs before joining big tables',
              'Use `INNER JOIN` vs `LEFT JOIN` deliberately',
            ],
            codeExample: `WITH active_orders AS (\n  SELECT user_id, amount FROM orders WHERE status = 'paid'\n)\nSELECT user_id, SUM(amount) FROM active_orders GROUP BY user_id;`,
            subTopics: [
              {
                id: 'sql-sub-joins',
                title: 'INNER vs. LEFT JOIN',
                definition:
                  '`INNER JOIN` keeps matching rows from both tables; `LEFT JOIN` preserves all left rows even without a match.',
                exampleCode: `SELECT u.name, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id;`,
              },
              {
                id: 'sql-sub-having',
                title: 'WHERE vs. HAVING',
                definition:
                  '`WHERE` filters rows before aggregation; `HAVING` filters grouped buckets after `GROUP BY`.',
                exampleCode: `SELECT region, COUNT(*) FROM orders GROUP BY region HAVING COUNT(*) > 10;`,
              },
            ],
          },
        ],
      },
      {
        id: 'sql-stage-3',
        stepNumber: '03',
        level: 'Advanced',
        title: 'Execution Plans & Index SARGability',
        subtitle: 'B-Tree range scans and EXPLAIN ANALYZE optimization',
        nodes: [
          {
            id: 'sql-node-sargable',
            title: 'Eliminate Non-SARGable Filter Scan',
            side: 'center',
            summary:
              'Keep indexed columns bare on the left side of comparisons so the planner chooses a fast B-Tree Index Range Scan.',
            keyTakeaways: [
              'Avoid wrapping indexed columns in `EXTRACT()`, `YEAR()`, or `LOWER()`',
              'Use half-open timestamp bounds: `>= start AND < end`',
            ],
            codeExample: `WHERE created_at >= '2026-01-01'\n  AND created_at < '2027-01-01'`,
            challengeId: 'sql-index-sargable',
            subTopics: [
              {
                id: 'sql-sub-btree',
                title: 'B-Tree Range Scan Bounds',
                definition:
                  'Half-open intervals (`>= start AND < next_year`) match sorted index keys directly without missing leap-second timestamps.',
                exampleCode: `WHERE ts >= '2026-01-01' AND ts < '2026-02-01'`,
              },
              {
                id: 'sql-sub-explain',
                title: 'Reading EXPLAIN ANALYZE',
                definition:
                  'Inspect actual execution costs to spot full `Seq Scan` bottlenecks and replace them with `Index Scan`.',
                exampleCode: `EXPLAIN ANALYZE SELECT id FROM audit_events WHERE created_at >= '2026-01-01';`,
              },
            ],
          },
        ],
      },
    ],
  },
];

export const CAREER_FLOW_STAGES: RoadmapStage[] = [
  {
    id: 'career-stage-l3',
    stepNumber: 'L3',
    level: 'Beginner',
    title: 'Junior Engineer Foundations',
    subtitle: 'Variables, clean loops, stacks, hash lookups, and cancellation basics',
    nodes: [
      {
        id: 'career-node-l3-vars',
        title: 'Variables & Loop Fundamentals',
        side: 'left',
        summary:
          'Write clean, bug-free functions using proper variable scoping, conditionals, and loops.',
        keyTakeaways: [
          'Prefer immutable variables (`const` / `let`) whenever reassignment is unnecessary',
          'Handle empty inputs and boundary conditions before looping',
        ],
        codeExample: `const fahrenheit: number = (celsius * 9) / 5 + 32;\nreturn Math.round(fahrenheit);`,
        challengeId: 'ts-variables-temp',
        subTopics: [
          {
            id: 'career-sub-vars',
            title: 'Scope & Immutability',
            definition: 'Keep variables tightly scoped and immutable unless mutation is required.',
            exampleCode: `const tax = amount * 0.1;`,
          },
          {
            id: 'career-sub-bounds',
            title: 'Empty Input Guards',
            definition: 'Check empty arrays or blank strings before indexing.',
            exampleCode: `if (nums.length === 0) return 0;`,
          },
        ],
      },
      {
        id: 'career-node-l3-algo',
        title: 'Stacks & Hash Lookups',
        side: 'right',
        summary:
          'Master foundational data structures used in everyday parsing and deduplication.',
        keyTakeaways: [
          'Replace O(n^2) loops with single-pass dictionaries',
          'Validate nested structures cleanly with stacks',
        ],
        codeExample: `const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };`,
        challengeId: 'ts-balanced-brackets',
        subTopics: [
          {
            id: 'career-sub-stack',
            title: 'Stack Matching',
            definition: 'Track opening delimiters in LIFO order to catch mismatches immediately.',
            exampleCode: `if (stack.pop() !== pairs[ch]) return -1;`,
          },
          {
            id: 'career-sub-hash',
            title: 'O(1) Hash Lookup',
            definition: 'Trade O(n) memory for O(1) membership checks using a Map or Set.',
            exampleCode: `if (seen.has(target - n)) return true;`,
          },
        ],
      },
    ],
  },
  {
    id: 'career-stage-l4',
    stepNumber: 'L4',
    level: 'Intermediate',
    title: 'Mid-Level Production Ownership',
    subtitle: 'Rate limiting, defensive log triage, and SQL window analytics',
    nodes: [
      {
        id: 'career-node-l4-window',
        title: 'Sliding Window Rate Limiter',
        side: 'left',
        summary:
          'Protect production APIs from traffic spikes using rolling time windows.',
        keyTakeaways: [
          'Model capacity constraints accurately at boundary timestamps',
          'Amortize queue eviction to O(1) per request',
        ],
        codeExample: `while (head < accepted.length && ts - accepted[head] >= windowMs) head++;`,
        challengeId: 'ts-rate-limiter',
        subTopics: [
          {
            id: 'career-sub-evict',
            title: 'Rolling Eviction',
            definition: 'Advance a head pointer past expired timestamps instead of resizing arrays.',
            exampleCode: `const active = accepted.length - head;`,
          },
          {
            id: 'career-sub-quota',
            title: 'Burst Protection',
            definition: 'Avoid fixed-window seam bursts by measuring `[now - windowMs, now]`.',
            exampleCode: `if (active < limit) accepted.push(ts);`,
          },
        ],
      },
      {
        id: 'career-node-l4-sql',
        title: 'Analytic SQL Window Frames',
        side: 'right',
        summary:
          'Replace slow multi-pass reporting scripts with single-scan window aggregations.',
        keyTakeaways: [
          'Partition and frame ordered datasets cleanly',
          'Verify row ordering guarantees in window expressions',
        ],
        codeExample: `SUM(daily_total) OVER (PARTITION BY region ORDER BY order_date)`,
        challengeId: 'sql-cohort-retention',
        subTopics: [
          {
            id: 'career-sub-over',
            title: 'OVER (PARTITION BY ...)',
            definition: 'Compute aggregates across related rows without collapsing row granularity.',
            exampleCode: `SUM(amount) OVER (PARTITION BY account_id)`,
          },
          {
            id: 'career-sub-preceding',
            title: 'Sliding Window Frame',
            definition: 'Include the current row and N preceding rows in a rolling calculation.',
            exampleCode: `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`,
          },
        ],
      },
    ],
  },
  {
    id: 'career-stage-l5',
    stepNumber: 'L5',
    level: 'Advanced',
    title: 'Senior Systems & Architecture',
    subtitle: 'Bounded worker pools, idempotency, and index query tuning',
    nodes: [
      {
        id: 'career-node-l5-pool',
        title: 'Bounded Goroutine Worker Pool',
        side: 'left',
        summary:
          'Prevent resource exhaustion under burst load with fixed worker concurrency.',
        keyTakeaways: [
          'Coordinate worker shutdown cleanly with WaitGroups',
          'Prevent goroutine leaks on partial failures',
        ],
        codeExample: `for w := 0; w < workers; w++ { wg.Add(1); go worker() }`,
        challengeId: 'go-worker-pool',
        subTopics: [
          {
            id: 'career-sub-pool-cap',
            title: 'Concurrency Bounds',
            definition: 'Cap simultaneous workers to protect downstream database connection pools.',
            exampleCode: `workers := min(runtime.NumCPU(), 8)`,
          },
          {
            id: 'career-sub-graceful',
            title: 'Graceful Channel Drain',
            definition: 'Close job channels once queued so workers finish remaining work cleanly.',
            exampleCode: `close(jobsCh); wg.Wait()`,
          },
        ],
      },
      {
        id: 'career-node-l5-dedupe',
        title: 'Idempotent Event Deduplicator',
        side: 'right',
        summary:
          'Guarantee state correctness across at-least-once distributed queues.',
        keyTakeaways: [
          'Track monotonic entity revisions per idempotency key',
          'Ignore stale out-of-order deliveries deterministically',
        ],
        codeExample: `if (!prev || ev.version > prev.version) best.set(ev.id, ev);`,
        challengeId: 'ts-event-dedupe',
        subTopics: [
          {
            id: 'career-sub-revision',
            title: 'Monotonic Version Guard',
            definition: 'Reject out-of-order retries whose version is less than or equal to stored state.',
            exampleCode: `if (ev.version <= current.version) return;`,
          },
          {
            id: 'career-sub-order',
            title: 'Deterministic Output',
            definition: 'Produce identical output ordering regardless of queue delivery jitter.',
            exampleCode: `results.sort((a, b) => a.id.localeCompare(b.id));`,
          },
        ],
      },
    ],
  },
  {
    id: 'career-stage-l6',
    stepNumber: 'L6+',
    level: 'Advanced',
    title: 'Staff / Principal Low-Latency Systems',
    subtitle: 'Zero-churn memory layouts and O(1) cache architectures',
    nodes: [
      {
        id: 'career-node-l6-ring',
        title: 'Bounded Ring Buffer Enqueue',
        side: 'left',
        summary:
          'Eliminate dynamic resizing in telemetry and kernel queues with circular modulo buffers.',
        keyTakeaways: [
          'Maintain strict capacity invariants without reallocating',
          'Wrap head pointers safely when buffers saturate',
        ],
        codeExample: `let idx = (self.head + self.len) % cap;`,
        challengeId: 'rust-lockfree-ring',
        subTopics: [
          {
            id: 'career-sub-wrap',
            title: 'Modulo Wraparound',
            definition: 'Reuse fixed buffer slots continuously in O(1) time.',
            exampleCode: `self.head = (self.head + 1) % cap;`,
          },
          {
            id: 'career-sub-zero-alloc',
            title: 'Zero Heap Churn',
            definition: 'Preallocate storage once at startup for predictable p99 tail latency.',
            exampleCode: `vec![0; capacity]`,
          },
        ],
      },
      {
        id: 'career-node-l6-lru',
        title: 'O(1) LRU Cache Eviction',
        side: 'right',
        summary:
          'Combine intrusive-style list splicing with hash index stability for constant-time cache hits.',
        keyTakeaways: [
          'Preserve iterator validity across promotions',
          'Meet strict p99 latency budgets under memory pressure',
        ],
        codeExample: `order_.splice(order_.begin(), order_, it->second);`,
        challengeId: 'cpp-lru-cache',
        subTopics: [
          {
            id: 'career-sub-splice',
            title: 'Constant-Time Splice',
            definition: 'Relink list nodes in place without allocating or freeing memory.',
            exampleCode: `order_.splice(order_.begin(), order_, it->second);`,
          },
          {
            id: 'career-sub-iter-stable',
            title: 'Iterator Stability',
            definition: 'Store list iterators inside an `unordered_map` so cache lookups stay O(1).',
            exampleCode: `std::unordered_map<int, std::list<std::pair<int,int>>::iterator> index_;`,
          },
        ],
      },
    ],
  },
];
