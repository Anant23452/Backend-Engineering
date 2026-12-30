# Distributed locks

A lease expires during work

A worker acquires a lease and pauses. Another acquires the expired lease and writes a newer result. The first wakes up and writes stale output.

A distributed lease coordinates machines for a bounded time. An owner token permits safe conditional release. A monotonically increasing fencing token lets the destination reject an older holder after it has accepted a newer token.



A random owner ID alone cannot order writes. The destination must enforce token ordering atomically. Prefer a conditional database write when it can express the whole invariant. Plan for pauses, network partitions and failed renewals.

Prevent a stale overwrite despite a 200 ms pause.

Lease lasts 100 ms. After expiry another owner writes first. Fencing rejects any lower token.

Pause (ms) = 200 and Fencing enabled = 1. A random owner ID alone cannot order writes. The destination must enforce token ordering atomically. Prefer a conditional database write when it can express the whole invariant. Plan for pauses, network partitions and failed renewals.

Can a lease guarantee the old process stops?

No. It can keep running after expiry. Enforce safety where the protected mutation happens.

How would you test this in a controlled experiment?

Prevent a stale overwrite despite a 200 ms pause. Lease lasts 100 ms. After expiry another owner writes first. Fencing rejects any lower token. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/