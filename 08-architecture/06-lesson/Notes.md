# Clean Architecture

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l6) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l6)

In DevTinder the HTTP endpoint rejects an empty message while the socket accepts a line of spaces. You can patch the second controller today. What structure makes it hard for the two handlers to drift apart next month?

- 1. Start with a sentence
- 2. Identify the responsibilities
- 3. Read the dependency rule
- 4. Define one normalization rule
- 5. Coordinate one transaction
- 6. Check what never happened
- 7. Translate the outcome
- 8. Trace a blank message
- 9. Rehearse the decision
- 10. Make failures observable with a fake
- 11. Prove the real adapter
- 12. Debug the wiring
- 13. Make the policy independent
- 14. Review the trade-off

## PairDesk 42 · Implement the send decision

A controller supplies member as a trusted boolean, body as user input and duplicate as the result of checking an identical retry. Return forbidden unless member is true. Then return invalid unless body is a string with 1 to 80 JavaScript code units after trimming. Finally return existing for duplicate true, otherwise create.

Decide permission before sharing retry results. Keep HTTP status codes outside the function.

Use one application service behind both transports. Enforce authorization and retry identity at commit and map the resulting outcome at the edge.

## Interview questions

**How can the core call a database without depending on its driver?**

It defines a small required operation and receives an implementation from startup wiring. Runtime calls reach the concrete adapter through that contract.

**What should a controller do?**

Build the trusted actor and command, invoke the use case and translate known outcomes into the transport response.

**Why return a domain result instead of an HTTP status?**

The same decision can drive sockets, jobs and tests with independent mappings.

**What makes a fake useful?**

It can simulate different outcomes and record protected calls. It should share contract tests with the production adapter where practical.

**When is this structure excessive?**

For a tiny stable operation, a pure function and one injected dependency may be enough. Add boundaries where policy or integrations change independently.
