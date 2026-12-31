# Monolithic architecture

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l1) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l1)

Alice sends “Ready to pair?” to Bob in DevTinder. Bob sees the message instantly, refreshes and loses it. Your React view, Express route and Socket.IO event all looked healthy. Before introducing another service, draw the order in which this one application did its work.

- 1. What makes it a monolith?
- 2. Follow one call
- 3. Why a small team might start here
- 4. Define success in user language
- 5. Replay the failure
- 6. Put the transaction in one place
- 7. Thin transport handlers
- 8. Inspect the decision
- 9. Identify process-local state
- 10. Separate CPU from waiting
- 11. Plan for a restart
- 12. Find the next boundary
- 13. Reproduce an early acknowledgement
- 14. Present an architecture decision

## PairDesk 37 · Acknowledge a committed chat

The repository reports allowed, committed, and pushed as booleans. Return forbidden unless allowed is true. For an authorized send return pending unless committed is true. After commit return saved even when live push fails. The send already has a retry key.

Compare the case where a socket emitted early with the case where history is durable but Bob is offline.

Commit the message and an outbox entry together. Acknowledge the committed ID to Alice. Live delivery and reconciliation have their own evidence.

## Interview questions

**Can a monolith scale horizontally?**

Yes. Run identical replicas, externalize required shared state and coordinate cross-worker socket delivery.

**Why can a message vanish after refresh?**

The sender emitted before storage committed or the history read did not yet include the write. Compare the stored ID, commit outcome and read source.

**What does the outbox guarantee?**

The transaction records a publication intent with the write. A relay must still deliver it and a consumer must tolerate repeated delivery.

**How would you test a lost acknowledgement?**

Commit one message, suppress the response in a controlled test, retry with the same key and assert one row, one intent and the original ID.

**When would you keep one deployment?**

When feature boundaries are changing and shared transactions and simple operations outweigh a measured need for independent releases.
