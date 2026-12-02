/**
 * Security Rules Verification Suite (Dirty Dozen Adversarial Payloads)
 * Maps each payload in security_spec.md to expected PERMISSION_DENIED behavior.
 */
export const dirtyDozenCases = [
  { id: 1, name: 'Unauthenticated read/write to /users/user123', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Unverified email attempting write to /users/user123', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Cross-user access to /users/userB/progress/main', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Shadow field injection (isAdmin: true) in UserProfile', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Identity spoofing (uid !== auth.uid) in BirthdayWish', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Client-forged createdAt timestamp in BirthdayWish', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Oversized wishText (> 500 chars) or empty string', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Invalid category enum in BirthdayWish', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Unbounded array (> 10 items) in openedEnvelopes', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Array element type poisoning (number in string list)', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Path variable poisoning (spaces or > 128 chars ID)', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Mutating immutable uid or createdAt on update', expected: 'PERMISSION_DENIED' },
] as const;
