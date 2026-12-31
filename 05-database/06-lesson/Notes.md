# Query execution plans and optimization

[Open lesson 6](https://anant23452.github.io/Backend-Engineering/#m5-l6)

Read a plan, remove a sort and measure what the database actually visits.

## Part A — Turn a slow request into a specific question

- 1. Is the database actually slow?

- 2. Read the query as a contract

- 3. What is a plan?

## Part B — Read from data sources toward the result

- 4. Scan, filter, sort, limit

- 5. Build an index for this exact path

- 6. Interpret counters carefully

- 7. Understand three join strategies

## Part C — Measure without changing the question

- 8. Read a PostgreSQL actual plan

- 9. Read the MongoDB equivalent

- 10. Check expressions and types

## Part D — Test the plan in the browser

- 11. Remove a temporary sort

- 12. Validate the answer too

## Part E — Make a deployment decision

- 13. Include the write side

- 14. Present the evidence

## Practice

Use the index name recent_live. The last statement should explain the original query and use an indexed search without a temporary ordering tree. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Add body to the projection after creating the column. Compare covering and non-covering access in the plan.

## Interview practice

**Explain a slow indexed query.**

The index might be weakly selective, supply the wrong ordering or leave costly filters and table lookups. Check actual rows, loops, buffers and any sort.

**Why are planner costs different from milliseconds?**

They represent relative work under the optimizer’s cost model. Measure actual execution under representative load for elapsed time.

**When would you use a nested loop?**

A small outer page with a cheap indexed lookup per row can be efficient. Multiply inner work by the outer count and test with skewed inputs.

**How would you validate a new chat index?**

Compare the same page IDs and plan, then measure latency, examined entries, write cost and disk usage across quiet and busy rooms.

**How would you investigate bad row estimates?**

Check statistics freshness, column correlation, parameter values and skew. Compare estimates and actual counts at the earliest node where they diverge.
