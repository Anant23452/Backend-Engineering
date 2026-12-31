# GraphQL

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l4) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l4)

The DevTinder inbox needs a name and the latest message. A profile screen needs skills and a photo. If both screens use one large user response, every scroll moves fields that the inbox throws away. Splitting everything into tiny calls creates a different problem. A single screen now waits for dozens of round trips.

- 1. What GraphQL changes
- 2. Read a type from the inside out
- 3. Variables and selection sets
- 4. Parse, validate, execute
- 5. Put the membership check at the data boundary
- 6. Reproduce the N+1 problem
- 7. Fetch once and restore order
- 8. Handle a field failure
- 9. Control the cost before running
- 10. A mutation still needs a transaction
- 11. Choose the transport for updates
- 12. Debug a misleading success
- 13. When a REST endpoint is enough
- 14. Explain your patch

## PairDesk 16 · Batch authors in request order

A room contains messages by 7, 3 and 7. The data store returns rows in a different order and may omit a profile. Return an array of names in requested order. Use null for a missing profile.

Index rows by ID, then iterate the requested IDs. Check a duplicate and an absent author.

Use a request-scoped loader after checking visibility. Capture the query count for one room and a full page.

## Interview questions

**Can one HTTP request exhaust a pool?**

Yes. Nested resolvers can generate many reads. Measure calls per operation, batch independent keys and cap collection sizes.

**Why return null for a missing key?**

Keeping the position prevents the next user from being attached to the wrong message. Use a nullable boundary if this is expected.

**Does GraphQL replace MongoDB?**

It specifies a client-facing contract. A resolver can query MongoDB, a SQL database or another service.

**What happens if a required name is missing?**

A non-null violation propagates through required parents to the nearest nullable boundary. Here a nullable author can absorb it.

**How would you test a cache leak?**

Request a private profile as an allowed viewer and repeat as a denied viewer. Assert no private fields appear and inspect loader scope.
