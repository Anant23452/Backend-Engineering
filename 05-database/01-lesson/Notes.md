# SQL vs. NoSQL

[Open lesson 1](https://anant23452.github.io/Backend-Engineering/#m5-l1)

Choose storage for a chat message, a profile and a connection using the queries they must support.

## Part A — What the database promises

- 1. Start with the operation

- 2. What SQL means

- 3. What NoSQL includes

## Part B — Put the same message in two models

- 4. A relational read

- 5. A document read

- 6. What changes when you split the data?

- 7. Draw the transaction boundary

## Part C — Compare costs on one workload

- 8. Estimate before benchmarking

- 9. A second example from Newbert

- 10. Avoid multiplying stores too early

## Part D — Query the two representations

- 11. Which rooms can Alice see?

- 12. Interpret the result

## Part E — Make a decision you can defend

- 13. Benchmark under the same promise

- 14. What would you ship?

## Practice

Return (room, total) for Alice’s active rooms in ascending order, including empty rooms. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Replace the membership filter with an inner join and predict which active room disappears.

## Interview practice

**Which database would you choose for DevTinder?**

Start from history by room, membership checks and retry-safe sends. A relational schema makes references explicit. MongoDB also fits with bounded documents, an ordered message index and carefully enforced access. Test the expensive room before deciding.

**Can a SQL database store flexible data?**

Yes. A JSON column can hold optional profile attributes. Keep frequently constrained identities and references explicit, and index the fields that serve measured queries.

**When is a cache a poor sole source of truth?**

When eviction or loss would remove a fact that cannot be reconstructed. A cached inbox is replaceable if the authoritative messages and membership state survive.

**Why could separate messages increase cost?**

Each send creates a record and updates indexes. The read may require additional lookup work. In return, the parent avoids unbounded growth and history becomes independently pageable.

**What result would change your choice?**

If realistic mixed traffic shows severe contention or unacceptable query latency despite a suitable access path, test another model using the same correctness and recovery requirements.
