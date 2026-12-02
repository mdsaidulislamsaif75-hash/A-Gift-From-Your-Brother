# Security Specification — A Gift From Your Brother

## 1. Data Invariants
1. A `UserProfile` document at `/users/{userId}` can only be read, created, or updated by the verified authenticated user whose `request.auth.uid == userId` (or an admin), with `uid` matching `userId` and server timestamps (`request.time`).
2. A `BirthdayProgress` document at `/users/{userId}/progress/{progressId}` belongs strictly to the parent `/users/{userId}` owner, enforces bounded arrays (`openedEnvelopes.size() <= 10`, `likedTraits.size() <= 10`), and rejects any unauthenticated or cross-user access.
3. A `BirthdayWish` document at `/users/{userId}/wishes/{wishId}` belongs strictly to `/users/{userId}`, requires `wishText` between 1 and 500 characters, valid `category` enum (`cake_wish`, `dua_note`, `memory_note`), and immutable `createdAt == request.time`.
4. All IDs (`userId`, `progressId`, `wishId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
5. No PII (`email`, `phone`, `address`) is stored in any user-facing collection, and all writes require `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/user123`.
2. Unverified email (`email_verified: false`) attempting write to `/users/user123`.
3. Cross-user read/write: `userA` attempting to read or write `/users/userB/progress/main`.
4. Shadow field injection: `userA` writing `{ uid: 'userA', displayName: 'Mawa', isAdmin: true, ... }` to `/users/userA`.
5. Identity spoofing: `userA` creating `/users/userA/wishes/w1` with `uid: 'userB'`.
6. Timestamp spoofing: `userA` creating `/users/userA/wishes/w1` with a client-forged `createdAt` instead of `request.time`.
7. Oversized `wishText` (> 500 chars) or empty `wishText` (`""`) on `/users/userA/wishes/w1`.
8. Invalid `category` enum (`"admin_override"`) on `/users/userA/wishes/w1`.
9. Unbounded array poisoning: `openedEnvelopes` with 25 items (> 10 max) on `/users/userA/progress/main`.
10. Array element type poisoning: `openedEnvelopes: [123]` instead of string IDs on `/users/userA/progress/main`.
11. Path variable poisoning: document ID containing spaces or > 128 chars on `/users/userA/wishes/invalid id!`.
12. Mutating immutable `uid` or `createdAt` during an `update` on `/users/userA`.
