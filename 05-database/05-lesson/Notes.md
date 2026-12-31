# B-trees, B+ trees and LSM trees

[Open lesson 5](https://anant23452.github.io/Backend-Engineering/#m5-l5)

Trace one key through pages, sorted runs, tombstones and compaction.

## Part A — Why storage changes the tree

- 1. Pages and locality

- 2. Estimate the fan-out

- 3. B-tree and B+ tree

## Part B — Follow reads and writes

- 4. Why an ordered range is cheap

- 5. Split a full page

- 6. Covering and clustering

## Part C — Change the write path

- 7. What is a log-structured merge (LSM) tree?

- 8. Find the newest visible version

- 9. Bloom filters and compaction

- 10. Compare amplification

## Part D — Inspect a real ordered index

- 11. Make one range contiguous

- 12. Remove the index for one run

## Part E — Choose with evidence

- 13. Which workload would change your mind?

- 14. An interview trap

## Practice

Return the first three sequence numbers in room 7 starting at 20 inclusive, ordered by sequence. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Change the index to (seq,room). Explain which rows can be interleaved in the range.

## Interview practice

**Why choose a wide tree on disk?**

One page carries many separators. A lookup eliminates large key ranges per page, keeping the number of descents small even for large tables.

**How does a B+ leaf split preserve ranges?**

Redistribute entries in order, maintain sibling links and install a parent separator directing future lookups. Internal splits can propagate to the root.

**When can a tombstone disappear?**

When the engine can prove that older versions cannot resurface and required snapshots remain valid. This depends on overlap, compaction and retention rules.

**Why test sustained LSM throughput?**

A short burst may occupy memory while deferring flush and merge work. A long run exposes compaction debt, read amplification and possible write stalls.

**Why might an index on message bodies be costly?**

Large payloads reduce page density, displace cached pages and amplify writes. Compare the saved lookups with storage and write overhead using actual query projections.
