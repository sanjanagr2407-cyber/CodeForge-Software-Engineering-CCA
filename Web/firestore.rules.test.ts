/**
 * Phase 0 Adversarial Security Test Matrix for firestore.rules
 * Covers adversarial payloads across /users and /users/{id}/private.
 * Run against Firebase Emulator Suite when testing locally with @firebase/rules-unit-testing.
 */

export interface SecurityTestScenario {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update';
  expectedOutcome: 'PERMISSION_DENIED';
  payload: Record<string, unknown>;
  violatedPillar: string;
}

export const SECURITY_TEST_SCENARIOS: SecurityTestScenario[] = [
  {
    id: 1,
    name: 'Unauthenticated user profile creation',
    collectionPath: '/users/user_unauth_1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'user_unauth_1', displayName: 'Anon' },
    violatedPillar: 'Master Gate / Auth Required',
  },
  {
    id: 2,
    name: 'UID spoofing in user profile payload',
    collectionPath: '/users/alice',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'bob', displayName: 'Alice' },
    violatedPillar: 'Identity Integrity',
  },
  {
    id: 3,
    name: 'Cross-owner user profile write',
    collectionPath: '/users/bob',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'bob', displayName: 'Attacker' },
    violatedPillar: 'Path Owner Guard',
  },
  {
    id: 4,
    name: 'Shadow / ghost field injection on user profile',
    collectionPath: '/users/alice',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice', isAdmin: true },
    violatedPillar: 'Validation Blueprints (hasOnly)',
  },
  {
    id: 5,
    name: 'Forged client-side createdAt timestamp',
    collectionPath: '/users/alice',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice', createdAt: '2020-01-01T00:00:00Z' },
    violatedPillar: 'Temporal Integrity (request.time)',
  },
  {
    id: 6,
    name: 'Cross-user PII private document read',
    collectionPath: '/users/alice/private/info',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: {},
    violatedPillar: 'PII Isolation',
  },
  {
    id: 7,
    name: 'Invalid private subdocument ID',
    collectionPath: '/users/alice/private/other',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice', email: 'alice@example.com' },
    violatedPillar: 'Path Hardening',
  },
  {
    id: 8,
    name: 'Orphaned private PII creation without parent user doc',
    collectionPath: '/users/alice/private/info',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice', email: 'alice@example.com' },
    violatedPillar: 'Atomicity Guarantee (existsAfter)',
  },
  {
    id: 9,
    name: 'Blanket collection list scrape on users',
    collectionPath: '/users',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: {},
    violatedPillar: 'Secure List Queries',
  },
  {
    id: 10,
    name: 'Invalid targetJobLevel enum on profile update',
    collectionPath: '/users/alice',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { targetJobLevel: 'CEO' },
    violatedPillar: 'Validation Blueprints (Enum Guard)',
  },
  {
    id: 11,
    name: 'Oversized displayName (> 80 chars) on profile create',
    collectionPath: '/users/alice',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice', displayName: 'x'.repeat(81) },
    violatedPillar: 'Mandatory Size Enforcements',
  },
  {
    id: 12,
    name: 'Invalid document ID path poisoning',
    collectionPath: '/users/bad id with spaces!',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'alice' },
    violatedPillar: 'Path Variable Hardening (isValidId)',
  },
];
