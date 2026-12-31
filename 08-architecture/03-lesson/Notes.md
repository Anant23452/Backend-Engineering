# Microservices architecture

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l3) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l3)

DevTinder’s email provider slows down for an hour. The team wants to deploy a mail fix without restarting the processes holding thousands of chat sockets. You already have a notification module and a durable outbox. Is this a good first service to extract?

- 1. What makes a microservice?
- 2. Give each fact one writer
- 3. Know when to stay together
- 4. Choose a stable contract
- 5. Distinguish publish from processing
- 6. Trace a redelivery
- 7. Commit the receipt with the effect
- 8. Practice idempotency
- 9. Follow the remaining failure window
- 10. Compare without sending twice
- 11. Observe recovery
- 12. Debug a missing notification
- 13. Build and verify
- 14. Make the operational argument

## PairDesk 39 · Deduplicate notification jobs

The notification store has an array of previously recorded event IDs in seen. Incoming contains event IDs in arrival order. Return only the new IDs to enqueue, in first-seen order, ignoring repeats within this batch and previous batches. IDs are strings. Do not modify the input.

Start the set with stored IDs. Add an ID immediately when accepting it so a later occurrence in this batch is skipped.

In production enforce a durable unique constraint on consumer and event ID. Record the receipt and the delivery job in one local transaction before acknowledging the broker.

## Interview questions

**How would you justify this extraction?**

Compare chat restarts, release independence and queue isolation with the cost of new ownership, delivery guarantees and monitoring.

**Why does a single database server not settle the architecture question?**

Separate services can own isolated schemas. Shared mutable tables and coordinated schema releases create tighter coupling than physical location alone.

**Why might a consumer see the same event twice?**

A crash can occur between local commit and broker acknowledgement, or the publisher can repeat a send after a lost confirmation.

**Can your Set replace a receipt table?**

It models one batch. A restart or another worker has a different memory space, so use durable transactional uniqueness for live processing.

**How do you roll back a mail cutover?**

Pause the new sending cohort, reconcile its accepted and uncertain deliveries, then return responsibility to the old sender without resending confirmed jobs.
