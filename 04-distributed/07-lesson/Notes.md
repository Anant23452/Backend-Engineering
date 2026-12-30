# Delivery guarantees and idempotency

A payment notification arrives twice

A webhook sender misses your response and retries. The event arrived twice, but the account should receive one credit.

At-most-once can lose work. At-least-once may repeat it. Idempotency makes repeated handling converge on the intended single effect. Store a unique event key and the associated mutation within one transaction.



A check followed by an independent write races. Use a uniqueness constraint. External side effects need their own idempotency support. Exactly-once claims depend on the system boundary.

Apply one credit for seven deliveries.

One event ID arrives repeatedly within the deduplication retention window.

Deliveries = 7 and Atomic deduplication = 1. A check followed by an independent write races. Use a uniqueness constraint. External side effects need their own idempotency support. Exactly-once claims depend on the system boundary.

Why can an in-memory Set fail?

It disappears on restart and is invisible to other replicas. Durable shared uniqueness is needed across those boundaries.

How would you test this in a controlled experiment?

Apply one credit for seven deliveries. One event ID arrives repeatedly within the deduplication retention window. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://kafka.apache.org/documentation/