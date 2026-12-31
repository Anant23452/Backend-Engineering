# API versioning

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l7) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l7)

You rename message.text to message.content. Your updated frontend works, HTTP errors stay flat, and a student using last month’s Android build sees empty bubbles. A response can be syntactically valid and still break the promise your client depends on.

- 1. What a version identifies
- 2. Backward and forward compatibility
- 3. Spot a behavioral break
- 4. Paths, headers and media types
- 5. Understand the cache boundary
- 6. Avoid two implementations of the same business rule
- 7. Normalize input without guessing
- 8. Present a stable response
- 9. Keep retries safe across upgrades
- 10. Expand before switching
- 11. Measure adoption
- 12. Deprecation and removal
- 13. Debug a blank screen
- 14. Defend the decision

## PairDesk 19 · Keep old phones working

Both clients read the same saved message. Return {id,text} for v1 and {id,content} for v2. Return {error:"unsupported"} for any other version. Preserve empty strings and never expose internal fields.

Branch on the declared version. Build a fresh object for each representation and include only its public fields.

Put adapters after the shared authorized read. Run golden response tests for both clients during rollout.

## Interview questions

**Why can an additive change break an app?**

A generated decoder may reject unknown fields or an exhaustive switch may fail on a new value. Test representative clients.

**How do you roll back a client release?**

Keep the old path and compatible storage available. Switch a small cohort back and verify the old response with current data.

**How would you handle a retry crossing versions?**

Normalize equivalent inputs before comparing the durable send key. Return the existing identity through the selected presenter.

**When should a service version be retired?**

After a communicated migration window, usage and ownership checks, compatibility testing and a recovery plan.

**How can HTTP 200 hide breakage?**

A parser may silently substitute an empty field. Observe client parsing and business outcomes in addition to status codes.
