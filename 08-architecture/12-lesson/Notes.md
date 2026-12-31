# Microservices observability and failure handling

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l12) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l12)

Alice receives a saved acknowledgement in 80 ms. Bob is online but sees no message for ninety seconds. HTTP success is 100%. You are on call for DevTinder. Within the next few minutes you need to explain what failed, stop it getting worse and prove that recovery did not create duplicates.

- 1. Measure the user’s promise
- 2. Read the four operational signals
- 3. Distinguish the evidence
- 4. Carry correlation across the queue
- 5. Reconstruct the missing time
- 6. Compare independent evidence
- 7. Triage before scaling
- 8. Bound recovery work
- 9. Match recovery to the evidence
- 10. Restore in stages
- 11. Count unique outcomes
- 12. Write a short incident report
- 13. Run the outage
- 14. Give your interview answer

## PairDesk 48 · Classify a delivery incident

Given the latest send’s saved flag and queue signals, return storage if saved is not true. Otherwise return caught-up for pending equal to zero. With work waiting return worker if workerUp is not true. For a running worker return lag when oldestSec is at least 30, otherwise in-flight. Counts and seconds are nonnegative integers. This classifies the first investigation, not a proven cause.

A worker can be down with no delayed messages yet. Distinguish an immediate delivery symptom from a capacity alert. Compare 29 and 30 seconds.

Combine user-visible receipt delay, queue age, worker health and a trace of one known event. Verify recovery by reconciling actual IDs and side effects.

## Interview questions

**How do you investigate fast requests but slow chat?**

Measure commit-to-receipt latency and follow a message ID through the outbox, broker, queue, consumer and device. Compare wait time with processing duration.

**Why would adding workers make things worse?**

A saturated dependency can receive more simultaneous calls and retries. Verify downstream headroom and restore capacity in stages.

**How do logs, traces and metrics work together?**

Metrics establish scope, traces reveal time across operations and structured logs explain decisions. Correlate them with a stable business reference when appropriate.

**What would you alert on after the incident?**

Delivery objective misses, oldest queued age, stalled checkpoints, abnormal failure rates and missing worker health. Keep capacity alerts distinct from user impact.

**How do you know a replay was safe?**

Reconcile stable IDs, compare durable effects and recipient receipts, confirm no unexpected duplicates and keep uncertain operations visible for investigation.
