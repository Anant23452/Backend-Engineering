# Layered and hexagonal architecture

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l7) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l7)

The DevTinder socket displays “Ready to pair?” correctly. On refresh, the chat contains a bubble with no text. The new document store returns text while the original SQL adapter returned body. Where should that difference be translated?

- 1. Understand layers
- 2. Understand ports and adapters
- 3. Compare the design questions
- 4. State the behavior before the method name
- 5. Translate a document
- 6. Replay the mapping error
- 7. Start with an awkward fixture
- 8. Make both implementations prove it
- 9. Keep one vertical path
- 10. Distinguish the direction of a defect
- 11. Prevent false confidence from a fake
- 12. Choose where abstraction pays
- 13. Implement the adapter
- 14. Explain the migration

## PairDesk 43 · Adapt the history store

SQL rows have id and body. Document rows have seq and text. For source sql or doc, return an array of objects containing only id and body in ascending numeric ID order. Preserve the input. Return null for other sources. Rows in a supported source use the stated schema and unique numeric IDs.

Map each row into the public shape first. Sort that new array with a numeric comparator. Avoid spreading internal fields.

Run the same repository contract against each adapter, including ordering, access scope, cursor boundaries and error mappings. Fetch bounded pages in the intended order.

## Interview questions

**Can layered and hexagonal architecture coexist?**

Yes. Layers divide responsibilities. Ports give explicit contracts to the application boundary and allow dependency inversion.

**How would you migrate SQL history to a document store?**

Define ordering, cursor and field semantics. Implement a second adapter, compare equivalent snapshots and switch gradually with a rollback option.

**Why keep driver rows out of the API?**

Driver types and internal fields can change. Mapping produces the stable minimum shape the caller expects.

**What can a fake miss?**

Real transaction behavior, sorting, precision, query constraints and transport failures. Exercise the actual adapter on representative fixtures.

**Why test beyond the mapping function?**

A correct mapping cannot restore skipped records, authorize the request or repair the wrong query order. Test the whole reader contract.
