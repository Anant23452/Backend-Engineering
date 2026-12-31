# Secrets management and IAM

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l11) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l11)

DevTinder messages are arriving, but email notifications have stopped. The queue contains valid events. One worker reports an access denial while another still sends successfully. Before editing permissions, work out what each process is actually trying to do.

- 1. Distinguish configuration from confidential material
- 2. Prefer a workload identity
- 3. Draw the permission table
- 4. Find the stage
- 5. Understand effective permission
- 6. Make the decision explainable
- 7. Inject a narrow capability
- 8. Rotate without stranding consumers
- 9. Measure the overlap
- 10. Compare the two workers
- 11. Handle a suspected disclosure
- 12. Separate transient and permanent failures
- 13. Code the smallest grant
- 14. Defend your decision

## PairDesk 35 · Limit the mail worker

A fictional notification job needs only the mailer identity, send action, its own environment and the chat-notices resource. Allow staging or prod when target equals environment. Return false for any other input or if denied is anything except false. Return a boolean. All labels are simulated.

Check the explicit denial and the full combination of actor, action, resource and environment.

Use a workload identity and narrowly scoped grants. A secret reference is a name. Reading a secret and invoking a service can require separate authorizations.

## Interview questions

**Why might two workers receive different results?**

Compare their effective principals, environment, resource, deployment version and refresh status before changing grants.

**Does a service control policy grant a role access?**

No. It can constrain available permissions. The role still needs an applicable grant and must satisfy other controls.

**How do you rotate a third-party integration?**

Check overlap support, stage a replacement, verify a canary, migrate all consumers, retire the old version and watch errors.

**Why keep notification jobs small?**

A job identifier lets the worker fetch current authorized data and reduces the personal information copied into queues.

**What changes during suspected exposure?**

Prioritize containment and prompt revocation or rotation, review activity, restore healthy consumers and investigate the cause.
