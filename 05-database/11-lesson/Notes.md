# Database migrations and schema evolution

[Open lesson 11](https://anant23452.github.io/Backend-Engineering/#m5-l11)

Roll out a new message field while old and new Node.js workers overlap.

## Part A — Treat a schema as a shared contract

- 1. Inventory every reader and writer

- 2. Define success in data terms

- 3. Classify the operation

## Part B — Expand before switching

- 4. Add the new field first

- 5. Deploy compatible writers

- 6. Beware the stale non-null value

## Part C — Move history without overwhelming the database

- 7. Backfill in bounded batches

- 8. Resume after a crash

- 9. Understand the operational budget

- 10. Create indexes carefully

## Part D — Repair an interrupted migration

- 11. Fix missing and mismatched fields

- 12. Validate before changing reads

## Part E — Contract and roll back

- 13. Switch reads separately

- 14. Remove only after the rollback window

## Practice

Copy the authoritative body into content only when different. Return ID and content in ID order. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Run the backfill a second time and inspect the affected count before reading results.

## Interview practice

**Explain expand and contract.**

Add fields compatibly, move writers, backfill and validate, switch readers, then remove the obsolete dependency after the rollback window. Each change has a separate stop condition.

**How can a backfill miss a changed row?**

An old writer can modify a row below the progress marker. Drain those writers and reconcile by comparing authoritative values, or capture changes during the backfill.

**How would you budget a large migration?**

Sample throughput, lock waits, log growth, disk headroom and replica lag. Use bounded transactions and throttle to protect foreground latency.

**How do you reverse a bad cutover?**

Switch readers back while the former source is still kept current. Preserve conflicting values for investigation. If old writes have stopped, reconcile first.

**What makes an additive change risky?**

Positional inserts, strict decoders, metadata locks and engine-specific rewrite behavior can break assumptions. Run old and new clients against a realistic expanded copy.
