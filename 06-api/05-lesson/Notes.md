# gRPC and Protocol Buffers

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l5) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l5)

A DevTinder request needs 20 profile cards. Your Node.js API calls a profile service owned by another team. One team changes userId to a number while the other still sends a string. A passing unit test for each service fails to protect the boundary between them. How can both ends agree before deployment?

- 1. A remote procedure call
- 2. Read a .proto file
- 3. Decode one field by hand
- 4. Four method shapes
- 5. Connection reuse and queuing
- 6. Budget the complete path
- 7. Compute a deadline at dispatch
- 8. Observe a cancellation
- 9. Interpret the final status
- 10. Distinguish missing from empty
- 11. Deploy without breaking old readers
- 12. Bound a stream
- 13. Explain high client latency and fast handlers
- 14. Decide whether gRPC fits

## PairDesk 17 · Pass the remaining deadline

An inbox call forwards the original timeout even when most of it has elapsed. Return the remaining whole milliseconds after elapsed time and reply reserve, capped at the service limit. Return 0 to skip exhausted calls.

Subtract elapsed and reserve before capping. Never pass a negative value to a client.

Use a monotonic clock for local elapsed time. Cancel downstream work on caller cancellation. Track how many calls started after their budget expired.

## Interview questions

**Why can a deadline still leave a saved message?**

The database commit may occur before the client times out. Query by the same idempotency key.

**Why reuse channels?**

Repeated connection setup costs time. Measure active streams and queueing before adding capacity.

**Is a field rename always safe?**

A stable number can preserve binary decoding while names used by source code and JSON clients change.

**How would you protect a slow consumer?**

Bound the queue, respect flow control, checkpoint processed work and resume or disconnect deliberately.

**How do you prove propagation works?**

Inject a delay at the first hop and observe that the child allowance shrinks. Verify no child starts after the budget is gone.
