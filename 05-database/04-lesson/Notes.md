# Relationships and referential integrity

[Open lesson 4](https://anant23452.github.io/Backend-Engineering/#m5-l4)

Enforce membership, prevent orphan messages and test deletion policies.

## Part A — Define the relationship

- 1. Cardinality and optionality

- 2. Parent, child and orphan

- 3. Make the association a first-class record

## Part B — Express rules the database can check

- 4. Reference the composite key

- 5. Why active status needs another check

- 6. Coordinate a removal and a send

## Part C — Decide what deletion means

- 7. Compare the policies

- 8. What could go wrong with a cascade?

- 9. What if you use MongoDB?

## Part D — Test the invariant

- 10. Find the pair that would fail

- 11. Force the failure

- 12. Confirm the environment

## Part E — Explain the design

- 13. Immediate and deferred checks

- 14. Write the test matrix

## Practice

List the candidate ID only for each absent membership pair, in ascending order. Inactive memberships still exist. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Add a candidate with a valid account in the wrong room. The audit should flag it even if both IDs exist separately.

## Interview practice

**Can foreign keys replace authorization?**

No. A key proves a referenced relationship exists. The application still identifies the caller and checks active status, blocks and permitted actions.

**How do you prevent a send racing with removal?**

Within a short transaction, coordinate on the same membership and related guard rows as the revocation path. Recheck state while protected, insert only when allowed and release promptly.

**How do you migrate legacy orphans?**

Find unmatched pairs with an anti-join. Resolve them using authoritative history, quarantine ambiguous records and validate the new constraint before relying on it.

**How do you preserve a departed user’s messages?**

Deactivate the membership, exclude it from access checks and keep the minimum permitted attribution. Choose any anonymization or erasure behavior explicitly.

**What is the danger of a large cascade?**

One statement can trigger many changes and long lock waits. Measure dependencies, log volume, replica delay and recovery cost on a realistic copy first.
