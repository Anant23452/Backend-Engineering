# Optimistic and pessimistic locking

Detect a conflict or prevent it?

Two editors load the same student plan. Blindly saving the last copy discards another edit.

Optimistic concurrency checks the version in the update predicate and advances it atomically. A mismatch means reload, merge or reject. Pessimistic locking reserves access first and makes competing writers wait.



Optimistic control works well with rare collisions. A hot row can cause repeated retries. Pessimistic control needs short transactions, consistent lock order and timeout handling. Never hold a database lock while a human edits.

Commit ten independent increments without any retries.

All optimistic editors start at version 1 with no retries. Lock-first editors reread under the lock before saving.

Simultaneous editors = 10 and Lock first = 1. Optimistic control works well with rare collisions. A hot row can cause repeated retries. Pessimistic control needs short transactions, consistent lock order and timeout handling. Never hold a database lock while a human edits.

What should an API do on a stale version?

Reject the stale update or deliberately merge after rereading. Blind retries can discard intent.

How would you test this in a controlled experiment?

Commit ten independent increments without any retries. All optimistic editors start at version 1 with no retries. Lock-first editors reread under the lock before saving. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.postgresql.org/docs/current/explicit-locking.html