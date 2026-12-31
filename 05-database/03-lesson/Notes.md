# Normalization and denormalization

[Open lesson 3](https://anant23452.github.io/Backend-Engineering/#m5-l3)

Fix conflicting profile names and maintain a fast, repairable inbox preview.

## Part A — Find the repeated fact

- 1. When repetition becomes a bug

- 2. Three anomalies

- 3. Work out functional dependencies

## Part B — Decompose the table

- 4. First normal form

- 5. Second normal form

- 6. Third normal form and BCNF

- 7. Check the join in both directions

## Part C — Intentionally duplicate one answer

- 8. Why an inbox is different

- 9. Pick the authoritative fact

- 10. Count the work

## Part D — Repair a stale inbox

- 11. Rebuild the latest visible message per room

- 12. Why the filter goes inside

## Part E — Operate a derived view

- 13. Choose how to update

- 14. Detect drift

## Practice

Return room, sequence and body for the newest visible message in each room, sorted by room. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Set the latest visible row to deleted and predict its replacement. Change the assertion to check that fallback.

## Interview practice

**How do you distinguish a snapshot from accidental duplication?**

Ask whether the product expects a later edit to change the displayed fact. Historical billing names may be fixed. A current username normally comes from one authoritative record.

**Explain second and third normal form with the chat model.**

Move the sender’s name out of the composite membership because user ID alone determines it. Move college name into a college relation because college ID determines it independently of the user.

**When would you deliberately denormalize?**

After measuring a costly repeated read. Define its source, freshness target, update rule, drift alarm and rebuild procedure before adding the copy.

**How do you handle a deleted preview winner?**

Read the highest remaining visible sequence or mark the room empty. Invalidate stale projections and prevent an older event from bringing the removed body back.

**Why can a surrogate ID be insufficient?**

Adding a row ID does not change the underlying rules. A natural pair may still be a candidate key, and copied attributes can still be determined by only part of it.
