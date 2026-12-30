# Database transactions, ACID, isolation and MVCC

Who can see an unfinished transfer?

A debit commits but the credit fails. A transaction should make all related changes visible together or roll them back together.

Atomicity groups the changes. Consistency preserves defined invariants. Isolation controls concurrent observations. Durability protects acknowledged commits under the configured guarantees. MVCC keeps versions so a reader can use a snapshot.



Read committed can see different committed values across statements. A transaction snapshot can keep a stable view yet allow write skew. Serializable execution protects against nonserializable outcomes and may abort a transaction for retry.

Keep both reads identical through a committed increase of 60.

A second transaction commits a change between two reads. The reader performs no writes. Mode 0 uses fresh statement snapshots.

Committed change = 60 and Stable snapshot = 1. Read committed can see different committed values across statements. A transaction snapshot can keep a stable view yet allow write skew. Serializable execution protects against nonserializable outcomes and may abort a transaction for retry.

Why can snapshot isolation allow write skew?

Two transactions can read the same invariant and write different rows without a direct write conflict. Protect the invariant explicitly.

How would you test this in a controlled experiment?

Keep both reads identical through a committed increase of 60. A second transaction commits a change between two reads. The reader performs no writes. Mode 0 uses fresh statement snapshots. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.postgresql.org/docs/current/transaction-iso.html