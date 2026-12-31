# Offset vs. cursor pagination

[Open lesson 7](https://anant23452.github.io/Backend-Engineering/#m5-l7)

Page through a changing chat without losing messages that share a timestamp.

## Part A — Reproduce the moving boundary

- 1. How offset works

- 2. A deletion skips a row

- 3. Deep pages cost more

## Part B — Replace rank with a key

- 4. Define a total order

- 5. Expand the tuple comparison

- 6. Construct the next cursor

## Part C — Implement it in DevTinder

- 7. A MongoDB history query

- 8. Why reverse a copy?

- 9. A cursor is not a snapshot

- 10. Match the physical index

## Part D — Catch the missing tie

- 11. Continue after message 104

- 12. Break the solution deliberately

## Part E — Choose an API contract

- 13. What happens after deletion?

- 14. Build a regression test

## Practice

Return the next three message IDs from room 7 after the pair (900,104), newest first. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Try an inclusive pair comparison and observe which row now repeats.

## Interview practice

**How do you avoid duplicates when merging Socket.IO and history?**

Retain stable IDs in client state, merge both sources by ID and render by the server’s ordering tuple. Recover missed events after reconnect.

**Can pagination continue after deleting the boundary record?**

Yes if the cursor contains the complete tuple. An implementation that looks up the deleted ID to recover the other values may fail.

**What if ordering is time descending but ID ascending?**

Select earlier times or equal times with a larger ID. Match the index directions and test both sides of a tied boundary.

**How would you test a history endpoint?**

Use equal timestamps, insert and delete a head between requests, cross an empty final page, and check both missing and repeated IDs in the permitted room.

**Why is a cursor usually cheaper deep in a feed?**

An aligned index can seek to a saved key and walk the next page. An offset often traverses a growing prefix first. Residual filters can still add work.
