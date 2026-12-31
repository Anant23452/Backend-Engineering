# Database replication internals

[Open lesson 9](https://anant23452.github.io/Backend-Engineering/#m5-l9)

Follow a committed write to a standby and handle a stale read after Send.

## Part A — Follow the log across machines

- 1. What replication copies

- 2. Bootstrap a consistent starting point

- 3. Four positions on the path

## Part B — Define success for a send

- 4. Compare acknowledgement points

- 5. Simulate a stale reload

- 6. Read your own write

## Part C — Diagnose the lag

- 7. Measure backlog, then time

- 8. Inspect the path from PostgreSQL

- 9. Design per endpoint

## Part D — Route a read

- 10. Choose a safe replica in SQL

- 11. Test the empty case

## Part E — Fail over deliberately

- 12. Promote without two writers

- 13. What could be missing?

- 14. Replication versus recovery

## Practice

Return one name. Require a healthy replica on history A with replay at least 150. Prefer lowest ms and then name. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Take East offline and check that West is chosen even though its latency is higher.

## Interview practice

**Distinguish physical and logical replication.**

Physical replication follows storage-level changes for a similar standby. Logical replication distributes selected logical changes and requires planning for objects outside the chosen stream.

**How can an acknowledged chat message disappear temporarily?**

The next request may read a replica that has durable bytes without replaying them. Route using a watermark and a fresh snapshot or fall back to the current primary.

**How can it disappear permanently?**

An asynchronous primary can fail before shipping acknowledged work. If a behind replica is promoted and the original copy cannot be recovered, those commits may be lost.

**How do you locate the bottleneck?**

Compare generation, sent, written, flushed and applied positions over several samples. Investigate the growing gap and correlate it with transport, disk and replay counters.

**What does a synchronous standby cost?**

The commit path may wait for a remote network and storage or replay step. A missing required participant can also stall successful commits.
