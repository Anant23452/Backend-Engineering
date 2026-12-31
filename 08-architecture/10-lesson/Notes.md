# Event sourcing

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l10) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l10)

Bob says he accepted an invitation yesterday. Today the screen says declined. A row containing only the latest status cannot explain the sequence. What if the invitation’s official record were the ordered business facts that produced its state?

- 1. What event sourcing changes
- 2. Separate three similar-looking records
- 3. Follow invitation 81
- 4. Name facts in the past tense
- 5. Write a deterministic transition
- 6. Inspect a bad stream
- 7. Check the expected version
- 8. Rehearse simultaneous choices
- 9. Keep replay quiet
- 10. Start from a snapshot
- 11. Evolve the reader
- 12. Decide where the cost is justified
- 13. Implement the stream fold
- 14. Present a recovery test

## PairDesk 46 · Replay an invitation stream

Start at none, version 0. Each event has v and type. Require the next consecutive version starting at 1. Allow opened only from none, then accepted or declined only from pending. Return the final state string or invalid on any gap, duplicate, unknown event or illegal transition. An empty stream returns none.

Walk through every event in order. Check the version before applying the transition. Never sort or silently remove evidence of a broken stream.

Read authoritative events in stream order, validate their schema and apply pure transitions. Use expected-version append and keep notifications outside rehydration.

## Interview questions

**How does event sourcing differ from an audit log?**

The authoritative event stream must reconstruct state. An audit trail attached to a mutable table may be incomplete for that purpose.

**How do you correct a business mistake?**

Model an explicit corrective action with a defined effect and preserve the history that led to it. Handle data retention separately.

**Why reject duplicate versions here but allow repeated deliveries?**

Repeated broker delivery can reference one valid stored event. Two records at the same authoritative stream position violate this store’s contract.

**How would you verify a new snapshot reader?**

Compare a full replay with a snapshot plus later events, including an old schema fixture and a deliberately missing snapshot.

**When would you avoid event sourcing?**

When current state and modest audit history solve the requirement and the cost of replay, retention and version evolution has no clear benefit.
