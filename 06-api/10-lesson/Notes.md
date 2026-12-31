# API contracts and documentation

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l10) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l10)

A developer reading your DevTinder documentation sees GET /chat/:targetUserId and one response example. They still have to ask what an empty room returns, how to fetch older messages and whether the last cursor disappears. An example shows one legal response. A contract explains the set of responses callers can rely on.

- 1. State one operation precisely
- 2. What OpenAPI describes
- 3. Write the operation
- 4. Define the reusable page
- 5. Walk the page boundary
- 6. Document failure bodies too
- 7. Inspect the actual response
- 8. Test the consumer as well
- 9. Choose a source of truth
- 10. Plan a complete example
- 11. Review a change
- 12. Separate mocks from proof
- 13. Diagnose a missing cursor
- 14. Present the handover

## PairDesk 22 · Verify a page envelope

A page requires items as an array of objects with a positive safe integer id and a string body. The next key must be present and either null or a positive safe integer. Allow additional fields. Return true or false.

Check the root first. Validate every item. Treat missing next differently from an explicit null.

Generate fixtures from a pinned contract, validate actual responses and test cursor progression separately. The exercise covers a small schema subset.

## Interview questions

**What distinguishes an example from a contract?**

An example is one instance. A contract also defines required fields, allowed values, failures and behavior.

**Why allow extra response fields?**

Tolerant readers can ignore additions. Still explicitly control sensitive fields at the provider.

**How do you prove a generated client works?**

Use the pinned generated client with an isolated provider and assert the actual serialized behavior on edge fixtures.

**What breaks without a schema diff?**

Ordering, units, default scope or retry behavior can change while all types stay the same.

**How would you document an empty room?**

Return 200 with items as an empty array and next explicitly null. Show 403 separately for a denied member.
