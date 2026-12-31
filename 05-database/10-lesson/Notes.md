# Consistent hashing and partitioning

[Open lesson 10](https://anant23452.github.io/Backend-Engineering/#m5-l10)

Route rooms to shards, move ownership and measure the effect of a hot room.

## Part A — Decide what to split

- 1. Partitioning, sharding and copies

- 2. Select a partition key

- 3. Range versus hash

## Part B — Break modulo routing

- 4. Add a server

- 5. Put owners on a ring

- 6. Implement the boundary rule

## Part C — Balance work and migrate safely

- 7. Virtual nodes

- 8. A hot key defeats a balanced map

- 9. A routing change does not copy rows

- 10. Cross-shard queries

## Part D — Route the fixtures

- 11. Resolve the next clockwise token

- 12. Predict a rebalance

## Part E — Operate the cluster

- 13. Detect imbalance with the right metric

- 14. Explain the alternative

## Practice

Return room ID and clockwise owner for every key. Include equality and wrap to the smallest token. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Add token D at 65. Only the sample with position 57 should move.

## Interview practice

**Why is adding a modulo shard disruptive?**

Changing the divisor changes the remainder for many keys. Moving ownership requires copying, catching up and publishing new routing information without split writes.

**Does consistent hashing guarantee consistent reads?**

No. It controls placement as membership changes. Read consistency depends on replication, visibility and routing policies.

**How would you handle a hot celebrity room?**

Measure reads and writes separately. Cache repeated reads and control bursts. Split writes only with an explicit plan for merging order and handling idempotency.

**How do you move a range safely?**

Keep one writer, snapshot and copy, apply the log tail, fence the old owner, verify, publish a new epoch and handle stale routes. Plan for writes on the destination before rolling back.

**Why can a global top 20 use 20 candidates per shard?**

Under one comparable unique order and disjoint ownership, any row ranked below 20 locally already has at least 20 rows ahead of it globally. Merge and keep the best 20.
