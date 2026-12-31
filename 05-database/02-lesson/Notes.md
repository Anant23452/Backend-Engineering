# Schema design and data modeling

[Open lesson 2](https://anant23452.github.io/Backend-Engineering/#m5-l2)

Design rooms, messages and retry keys so a reconnect cannot duplicate a send.

## Part A — From screens to facts

- 1. Model what one row means

- 2. Identify access patterns

- 3. Separate identifiers

## Part B — Design the invariants

- 4. Canonicalize a direct conversation

- 5. Give the retry key a scope

- 6. Why checking first can fail

- 7. Validate beyond the happy path

## Part C — Order, time and compatibility

- 8. Choose a clock for each job

- 9. Model absence deliberately

- 10. Keep private and public data separate

## Part D — Replay three requests

- 11. Save each logical send once

- 12. Explore the boundary

## Part E — Evolve the shape

- 13. Bound what grows

- 14. Prepare a schema review

## Practice

Keep the original K1 and insert both distinct sends. Return sender, send key and body in that order. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Give Bob a different client key and change the expected row accordingly. Confirm a new Alice key stores a new intent.

## Interview practice

**How would you handle a reconnect after an uncertain send?**

Keep the client key and resend the same request. Check access, resolve a unique conflict to the saved row and reconcile the local bubble using its server ID.

**Why separate message identity from ordering?**

An ID can be unique without being chronological. Use an explicit sequence for strict room order or an immutable time and ID pair for stable pagination.

**What does a unique constraint leave unresolved?**

It prevents two stored rows under the constrained key. The API must still decide whether parameters match, what response to return and how to handle external effects.

**How would you add group chat?**

Give a group its own ID, model individual membership episodes and roles, and keep the message key scoped to that room. A two-user pair no longer describes membership.

**What should happen after a message is removed?**

Honor the removal policy. If retries can arrive later, keep a minimal send identity for the documented replay window so an old send cannot silently recreate deleted content.
