# Write-ahead logging (WAL)

[Open lesson 8](https://anant23452.github.io/Backend-Engineering/#m5-l8)

Crash a server between a durable commit and a page write, then replay the log.

## Part A — The crash window

- 1. Why a memory update is insufficient

- 2. What write-ahead means

- 3. Distinguish append, write and flush

## Part B — Trace a committed send

- 4. A log sequence number

- 5. Crash at three different points

- 6. Replaying a change safely

## Part C — Control the recovery cost

- 7. Checkpoints

- 8. Group commit

- 9. What about partial pages?

- 10. SQLite uses the term differently

## Part D — Reconstruct committed work

- 11. Identify the messages recovery can expose

- 12. Test the boundary

## Part E — Diagnose a write incident

- 13. A nearly full log volume

- 14. State the durability boundary

## Practice

Return only the message IDs newer than page position 100 with a subsequent commit at or before position 170. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Move the durable position past 210 and verify which transaction becomes visible.

## Interview practice

**Can the database return success before a data-page flush?**

Yes under the described WAL protocol when the commit and earlier records are durable. Recovery can restore a change absent from the older data page.

**What if a durable change lacks a commit?**

Its bytes may be processed during physical recovery. Transaction visibility rules must keep the uncommitted effect out of the committed user view.

**Why can checkpoint tuning affect write load?**

Checkpoints coordinate dirty-page writes. Frequent checkpoints can also increase the number of first modifications needing full-page images in PostgreSQL.

**How would you diagnose growing WAL storage?**

Compare generation rate with archiving and replica consumption. Inspect stalled slots, archive failures and retention requirements before any cleanup.

**Why does a process-kill demonstration have limits?**

The host and its caches remain alive after killing one process. It cannot demonstrate survival of sudden power loss, failed storage or an unavailable recovery copy.
