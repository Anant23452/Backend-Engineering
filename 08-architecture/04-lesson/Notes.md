# Service discovery

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l4) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l4)

DevTinder adds a notification preferences service. Yesterday it ran on A and B. This morning A is being replaced by C. The process on C has started, but its configuration is still loading. Which address should Chat use for a new request right now?

- 1. What discovery solves
- 2. Compare two designs
- 3. Read a platform example
- 4. Separate startup, liveness and readiness
- 5. Follow a rolling release
- 6. Implement a minimal readiness endpoint
- 7. Filter, count, then choose
- 8. Handle an empty list
- 9. Ask why an address stayed in use
- 10. Narrow the failure stage
- 11. Reconnect a DevTinder socket
- 12. Budget refresh work
- 13. Run a three-replica handover
- 14. Review a production claim

## PairDesk 40 · Select a ready endpoint

The client receives nodes in stable order. Keep nodes with ready true and draining false. Pick index turn modulo the eligible count. Return its id or null if none qualify. turn is a nonnegative integer. Missing health information is ineligible.

Filter first, then wrap the counter using the filtered length. A draining replica can still have an open port.

Use an infrastructure-supported service name or a maintained discovery client. Mark readiness separately from process liveness and bound the lifetime of stale information.

## Interview questions

**Discovery and balancing sound identical. How do they differ?**

Discovery supplies a current target or endpoint set. A balancing policy chooses where a particular connection or request goes.

**Why can a Service have no usable endpoints?**

The selector may match no workloads or the matching replicas may be starting, draining or unready. Compare labels and endpoint conditions.

**How do you shut down a chat worker?**

Signal drain, stop new assignments, allow bounded completion, notify or disconnect sockets and let clients resume from durable history.

**Why avoid checking every dependency in liveness?**

A shared outage can cause unnecessary simultaneous restarts. Check whether restarting this process can actually help.

**What would you log for an intermittent rollout failure?**

A request ID, logical destination, selected instance and version, connection reuse, failure stage and duration. Compare healthy and failing groups.
