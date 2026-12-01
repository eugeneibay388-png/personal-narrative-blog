# Security Specification — Shared Blog Comments & Reactions

## 1. Data Invariants
1. **Comment Ownership & Identity**: A comment document can only be created by an authenticated, email-verified user whose `authorUid` strictly matches `request.auth.uid`. No PII (`email`, `phone`, `address`) is stored in `/comments` or `/reactionVotes`.
2. **Strict Schema & Size Boundaries**: `authorName` must be 1–60 characters; `message` must be 1–600 characters; `status` must equal `'published'`; shadow keys are rejected via `keys().hasOnly(...)`.
3. **Immutable Creation Metadata**: On `update`, `authorUid` and `createdAt` cannot change; only `authorName`, `message`, and `updatedAt` may change via `affectedKeys().hasOnly(...)`, and `updatedAt` must equal `request.time`.
4. **One Vote Per User Per Topic**: `/reactionVotes/{voteId}` enforces deterministic document ID `voteId == incoming().topicId + '_' + request.auth.uid`, valid `topicId` (`'johnson'`, `'swap'`, or `'memorable'`), and `createdAt == request.time`.
5. **Query Security**: `allow list` explicitly checks `resource.data.status == 'published'` for comments and `resource.data.topicId in ['johnson', 'swap', 'memorable']` for reaction votes.
6. **Moderation**: Authors may edit/delete only their own comments; only verified admin (`eugeneibay388@gmail.com` with `email_verified == true` or `/admins/{uid}`) may delete any comment.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Comment Create**: `{ authorUid: "anon", authorName: "Bot", message: "Spam", status: "published", createdAt: SERVER_TIME }` without `request.auth`.
2. **Identity Spoofing on Create**: Signed-in user `uidA` sends `{ authorUid: "uidB", authorName: "Impostor", message: "Hi", status: "published", createdAt: SERVER_TIME }`.
3. **Unverified Email Write**: User with `email_verified: false` attempts to create a comment or reaction vote.
4. **Shadow Field Injection**: Valid user sends `{ authorUid: uid, authorName: "A", message: "Hi", status: "published", createdAt: SERVER_TIME, isAdmin: true }`.
5. **Oversized Message Poisoning**: Valid user sends `message` of 5,000 characters (`> 600`).
6. **Oversized Name Poisoning**: Valid user sends `authorName` of 200 characters (`> 60`).
7. **ID Poisoning**: Creating `/comments/invalid$id!with@chars` or >128 character document ID.
8. **Backdated Timestamp Attack**: Sending a hardcoded past timestamp for `createdAt` instead of `request.time`.
9. **Immutable Field Tampering on Update**: Author attempts to change `authorUid` or `createdAt` during an update.
10. **Cross-User Delete / Update**: User `uidB` attempts to update or delete a comment authored by `uidA`.
11. **Duplicate Reaction Vote Stuffing**: User `uidA` attempts to create `/reactionVotes/johnson_fake2` (`voteId != topicId + '_' + request.auth.uid`).
12. **Admin Privilege Escalation**: Non-admin user attempts to write `/admins/{uid}` or query `/admins`.
