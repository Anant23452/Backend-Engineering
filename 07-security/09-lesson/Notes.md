# SQL and NoSQL injection

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l9) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l9)

DevTinder adds a “review” tag to chat. The team wants a filter, two sort options and a page size. The UI already has a search object. Why should the API translate those three choices into a much smaller set of database operations?

- 1. Understand the failure
- 2. Give each check one job
- 3. Pick a wire format
- 4. Prepare one statement
- 5. Sort order is structure
- 6. Debug a valid but empty result
- 7. Keep the filter shape stable
- 8. Why copying a request causes surprises
- 9. Check the response independently
- 10. Compare response size with storage work
- 11. Constrain the database identity
- 12. Reproduce a regression
- 13. Write the adapter
- 14. Explain it at review

## PairDesk 33 · Build a safe message search

Return null unless room is a positive safe integer, tag is exactly help or review, and limit is an integer from 1 to 30. Otherwise return an object with just room, tag and limit. Discard extra keys. Here room has already passed a membership check.

Check types before using a value. Construct a new object with the allowed fields only.

Bind values in SQL. Construct a fixed filter in MongoDB using validated primitives. Keep access scope and ordering under server control.

## Interview questions

**Why use validation and parameter binding together?**

Validation enforces business rules such as ranges. Binding separates values from SQL grammar.

**How do you adapt this example to MongoDB?**

Validate scalar types, resolve the authorized room, construct a fixed filter and project only the required fields.

**What catches swapped placeholders?**

Give the viewer and room different IDs in a fixture and verify the returned row identities and access conditions.

**Why can a query with a limit still be slow?**

The database may scan or sort many candidates before returning the allowed rows. Inspect its plan.

**How would you test privacy in search?**

Use two rooms and a viewer entitled to only one. Assert exact permitted rows and fields, including on empty and later pages.
