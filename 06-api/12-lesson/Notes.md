# API testing and contract testing

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l12) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l12)

PairDesk’s API returns 201 for a new message and 200 for a retry. Both responses contain the same ID. Every endpoint test passes, yet Bob receives two alerts. The defect is in publication after a replay. To catch it, a test must observe what the system did beyond the response.

- 1. Turn a ticket into observable behavior
- 2. Choose the smallest useful test
- 3. Start with a red test
- 4. Build deterministic fixtures
- 5. Drive HTTP and inspect storage
- 6. Mutate the observed result
- 7. Describe one interaction
- 8. Verify both sides
- 9. Select meaningful matchers
- 10. Exercise negative cases
- 11. Force overlap deliberately
- 12. Debug a flaky build
- 13. Gate a change
- 14. Deliver a portfolio demonstration

## PairDesk 24 · Catch a false green build

The fixture summarizes one send and its retry. Return true only for 201 then 200, the same positive safe integer ID, exactly one stored row and exactly one event. A status-only check passes corrupted runs.

Compare the IDs and both side-effect counts. Change one observation at a time to see what your test misses.

Drive the real HTTP handler with the same key twice, query an isolated store and inspect the event stream after a known checkpoint.

## Interview questions

**How does contract testing differ from OpenAPI validation?**

OpenAPI describes the provider surface. Consumer interactions verify specific dependencies between deployed versions. Check behavior separately.

**How would you test one message delivered twice?**

Start from a known state, repeat the same key, then inspect both response IDs, the scoped row count and the emitted event sequence.

**What makes a provider test repeatable?**

A named state with deterministic seed data, isolated storage, explicit cleanup and controlled external dependencies.

**Why avoid using the implementation as the oracle?**

If both result and expectation share a bug, they agree on an incorrect answer. Derive expected results from the contract.

**How would you explain a green build followed by a production bug?**

State exactly which assumptions the tests covered. Compare environment, concurrency, dependency versions and observed side effects, then capture the missing case.
