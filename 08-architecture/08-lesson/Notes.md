# Domain-Driven Design (DDD)

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l8) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l8)

Ask three people what “connection” means in DevTinder. A product manager means an accepted relationship. A chat engineer means permission to enter a room. A platform engineer may mean an open socket. If all three concepts share one connected flag, what happens when Bob closes his laptop?

- 1. Begin with a domain problem
- 2. Agree on precise terms
- 3. Define bounded contexts
- 4. Entity, value object and aggregate
- 5. Draw the state transitions
- 6. Express behavior in the model
- 7. Follow Bob’s two tabs
- 8. Check the version at storage
- 9. Practice the precedence
- 10. Decide what a consumer can infer
- 11. Diagnose a disagreement
- 12. Reason about a hot aggregate
- 13. Implement the decision table
- 14. Challenge the vocabulary

## PairDesk 44 · Decide an invitation transition

The actor must equal recipient. Otherwise return forbidden. If state is not pending return closed. For a pending invitation require expected to equal version or return conflict. For an authorized current command return accepted for accept, declined for decline and invalid for any other action. IDs and versions are positive integers.

Write a small decision table. Check the actor first, then current state, version and action. Return the first applicable outcome.

Enforce the transition in a version-checked write. Publish the outcome only after commit. Re-read current state on a conflict instead of overwriting it.

## Interview questions

**Is a bounded context always a microservice?**

No. It is a modeling boundary. A team can enforce it inside a monolith and extract it later for operational reasons.

**How did you choose the invitation aggregate?**

The recipient, state and version participate in one decision that must have a single committed outcome.

**Why test the version twice?**

An early check gives the user a meaningful result. A conditional write closes the race between reading and saving.

**What makes a domain event different from an integration event?**

One expresses a fact inside the model. The other is a deliberately versioned public contract for other contexts.

**How do you debug accepted but unable to chat?**

Check the committed relationship and newer changes, then event publication, consumer progress and current authorization. A past acceptance alone is insufficient.
