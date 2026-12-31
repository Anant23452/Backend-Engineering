# CQRS pattern

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l9) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l9)

DevTinder shows message 42 inside the conversation, but the inbox preview still shows message 41. Alice worries that the send failed. The database has 42. The inbox cache was just refreshed. How can both screens disagree?

- 1. Commands and queries
- 2. Why chat makes a good example
- 3. Start with the simplest useful separation
- 4. Trace message 42
- 5. Read your own write
- 6. Keep the newer local result
- 7. Write down the ordering assumption
- 8. Commit derived state atomically
- 9. Work through a recovery
- 10. Compare three versions
- 11. Plan a rebuild
- 12. Measure the cost
- 13. Protect the checkpoint
- 14. Defend the extra model

## PairDesk 45 · Advance a room preview

The inbox holds applied, the last contiguous room sequence, and preview, the displayed text. A new event has seq and text. Return an object with applied, preview and result. For seq at or below applied preserve both values and set result to duplicate. For a gap preserve both and return gap. Only the next sequence advances both fields with result updated.

Compare with applied plus one. A higher number alone does not prove that all previous events were processed.

Commit the projection and its checkpoint together. Request missing events from a retained source or rebuild from an authoritative snapshot. Recheck access when reading the projection.

## Interview questions

**How would you implement CQRS without a broker?**

Use separate command and query handlers over one store. Update a summary in the command transaction when immediate visibility matters.

**How would you explain read-your-writes to Alice?**

Track the confirmed room version and avoid replacing her saved preview with an older result. Reconcile once the read view catches up.

**What is wrong with simply applying the largest sequence?**

It can discard intermediate work such as unread increments. That may be fine for a pure last-value view but violates this projection contract.

**How do you detect a stuck projector?**

Compare source progress, checkpoint, queue age and failures per partition. Inspect a known event across publication and commit.

**Does CQRS imply event sourcing?**

No. CQRS separates responsibilities. Event sourcing changes what the system stores as authoritative history.
