# Modular monolith

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l2) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l2)

DevTinder works until the Connections team changes how accepted pairs are stored. Suddenly chat history disappears, a mute action fails and one socket handler still accepts the pair. The deployment was fine. Three callers had quietly become owners of the same rule.

- 1. What makes a module useful?
- 2. Divide by responsibility
- 3. Distinguish public from remote
- 4. Start from the question Chat asks
- 5. Use the public operation
- 6. Replay a storage migration
- 7. Keep event direction separate from imports
- 8. Check the edges
- 9. Close the database shortcut
- 10. Change one caller at a time
- 11. Debug an inconsistent result
- 12. Measure the trade
- 13. Write the rule
- 14. Prepare for extraction

## PairDesk 38 · Check a module dependency

Given from, to and surface, return a boolean. Internal calls inside the same module are allowed. Across modules only chat to connections and notifications to chat are allowed, and only through public. All module names in the examples are known.

Separate the same-module decision from the allowed direction and public surface checks.

Enforce module entry points with static import checks. Add contract tests for behavior and protect data ownership at the repository boundary.

## Interview questions

**How is a modular monolith different from a typical monolith?**

It deliberately enforces feature ownership, dependency direction and public interfaces while retaining one release.

**What belongs in a public entry point?**

Business operations with stable input and result types. Keep schema details, storage adapters and internal state transitions private.

**How do you remove a cycle?**

Identify the decision being shared. Assign an owner, introduce a higher-level orchestrator or publish an appropriate event after commit.

**How do you know every caller migrated?**

Combine static checks with end-to-end tests through REST and sockets. Compare decisions on equivalent relationship fixtures.

**What is the first warning sign before extraction?**

A boundary that relies on shared mutable objects or a cross-module transaction needs an explicit remote consistency design first.
