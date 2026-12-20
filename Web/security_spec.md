# CodeForge Security Rules Specification (Phase 0)

## 1. Data Invariants
1. **Owner-Only Profile Access**: Every `/users/{userId}` document is readable and writable exclusively by `request.auth.uid == userId`, with `allow list: if false` and `allow delete: if false`.
2. **PII Isolation**: User contact PII (`email`, `phone`, `timezone`) is stored exclusively under `/users/{userId}/private/info` and is never readable or listable by any other user.
3. **Atomic Parent Link**: Creating `/users/{userId}/private/info` enforces `existsAfter(/databases/$(database)/documents/users/$(userId))`, and updating it enforces `exists(...)` on the parent user document.
4. **Immutable Ownership & Timestamps**: `uid` and `createdAt` cannot be modified after document creation; `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. **Strict Keys & Bounds**: Every create and update validates exact required/allowed keys (`hasAll` + `hasOnly`), string `.size()` bounds, regex patterns (`isValidId`, phone), numeric ranges, and enum sets.

## 2. Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Unauthenticated Profile Create**: Calling `setDoc('/users/alice', validUser)` with `auth == null`.
2. **Cross-Owner User Profile Write**: User `alice` creating `/users/bob` or `/users/alice` with `uid: "bob"`.
3. **Ghost / Shadow Field Injection**: Creating `/users/alice` with extra shadow key `isAdmin: true` or `roleOverride: "staff"`.
4. **Client-Forged Timestamp**: Creating `/users/alice` with backdated `createdAt: Timestamp(2020-01-01)`.
5. **Cross-User PII Read**: User `bob` calling `getDoc('/users/alice/private/info')`.
6. **Wrong Private Subdocument ID**: Writing `/users/alice/private/other` instead of `info`.
7. **Orphaned PII Create**: Creating `/users/alice/private/info` without creating `/users/alice` in the same batch.
8. **Blanket User List Scrape**: User `alice` querying `getDocs(collection(db, 'users'))`.
9. **Immutable Timestamp Tampering**: Updating `/users/alice` while modifying `createdAt`.
10. **Invalid Enum / Value Poisoning**: Updating `/users/alice` with `targetJobLevel: "CEO"` or `xp: -500`.
11. **Oversized Display Name**: Creating `/users/alice` with 100-char `displayName` (`> 80`).
12. **ID Poisoning**: Creating `/users/invalid id with spaces!` failing `^[a-zA-Z0-9_\-]+$`.
