# OWASP vulnerabilities and secure API design

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l12) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l12)

DevTinder is about to ship “Export conversation summary”. A user requests a private summary, a worker generates it and the website shows a download button later. You are reviewing the release. What evidence would convince you that the right person receives the right file exactly when policy permits it?

- 1. Define the protected outcome
- 2. Use the OWASP API Security Top 10
- 3. Separate the three authorization questions
- 4. Authentication and cost
- 5. Protect business workflows
- 6. Review the integration surface
- 7. Keep the decision small
- 8. Connect policy to durable work
- 9. Minimize the output
- 10. Revoke access mid-flight
- 11. Measure what changed
- 12. Debug a partial release
- 13. Build the admission handler
- 14. Give your interview answer

## PairDesk 36 · Review a private export

Return the first applicable outcome. If signedIn is not true return 401. If canExport is not true return 403. If sameRoom is not true return 404. Only format summary is supported, otherwise return 400. Require quotaOK to be true, otherwise return 429. Return 202 only for an accepted job. Treat all flags as trusted policy results.

Decide in order. A signed-in member can read a conversation without having permission to export it.

Enforce current object and operation access. Reserve capacity and persist a job atomically. Recheck access at download and project only approved fields.

## Interview questions

**How do you separate object, property and function authorization?**

Check access to this room, restrict the exposed fields and verify the user can perform the export action.

**Why use a transaction and outbox?**

Commit the reservation, job and notification intent together. Deliver the event reliably and make the worker safe for duplicate events.

**Why does a quota differ from a retry key?**

A quota constrains legitimate new work. A retry key identifies repeated attempts at one logical operation.

**How do you verify a denial?**

Check the expected response plus unchanged job count, quota and artifact state. At download verify that no private content was sent.

**What would you present in a security interview?**

Walk through one protected asset, the actor and action, two failure timelines, the enforcing code and test evidence. State what still requires production validation.
