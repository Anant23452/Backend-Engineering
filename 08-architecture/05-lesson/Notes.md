# Inter-service communication

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l5) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l5)

Alice opens DevTinder chat. The page needs her authorized history, a profile picture and a presence badge. Sending her next message may also trigger a notification. If the profile service takes two seconds, which of those operations really has to wait?

- 1. Request and response
- 2. Commands and events
- 3. Put the right work on the path
- 4. Work out the critical path
- 5. Pass a shrinking deadline
- 6. Keep permission checks mandatory
- 7. Compare slow mail with a durable handoff
- 8. Make subscribers tolerant of change
- 9. Choose a retry owner
- 10. Inspect a missing response
- 11. Compare user time with worker lag
- 12. Predict a partial failure
- 13. Write the time calculation
- 14. Explain a design review

## PairDesk 41 · Plan the inbox response

Identity and assembly together take fixed ms. After authorization, history takes history ms, and an independent avatar takes avatar ms in parallel. If fixed plus history exceeds budget return unavailable. Otherwise return full if the avatar also fits, or basic if it does not. All durations are nonnegative integers and equality fits.

Reserve the fixed time first. Only history is required. Parallel durations overlap.

Carry a deadline, cancel optional work and bound queues. Return the permitted history even if the decorative avatar must use a placeholder.

## Interview questions

**How do you choose synchronous or asynchronous communication?**

Ask what the caller must know before continuing. Keep necessary decisions on the path and move independent work behind a durable handoff.

**What does a timeout establish?**

The caller stopped waiting. The owner may still complete the work, so reconcile by operation identity before repeating side effects.

**Can you always parallelize profile and history?**

Only when their inputs are independent and both reads are authorized. Shared capacity and failure policies still matter.

**How would you evolve MessageSaved?**

Make compatible additions, test supported consumers, define a new version for breaking changes and observe migration before retirement.

**Why separate notification delay from API latency?**

The two measurements describe different promises. One ends at the response while the other includes broker, queue and delivery time.
