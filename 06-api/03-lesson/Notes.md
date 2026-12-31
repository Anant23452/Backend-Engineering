# REST API design principles

[Open the lesson](https://anant23452.github.io/Backend-Engineering/#m6-l3)

Two developers are building the same feature. One calls POST /sendMessage, the other calls POST /rooms/7/messages. Both can save text. Which contract lets a third developer discover the message later, retry safely and understand an error without reading your database schema?

- 1. REST in practical terms
- 2. Derive routes from the user story
- 3. What stateless means for a retry
- 4. Safe, idempotent and cacheable
- 5. Replace or modify?
- 6. Protect against lost edits
- 7. Define the request contract
- 8. Read the outcome before sending a response
- 9. Identify the remaining failure window
- 10. Use fetch without hiding errors
- 11. Debug by status and stored state
- 12. Test the contract through HTTP
- 13. Port it to your Express service
- 14. Practice your review

## Hands-on lab

Run `node code/example.cjs` from this folder. Add a changed payload under the original key. Confirm that the API reports a conflict and never creates a second message. Then follow [PairDesk ticket 15](../../PairDesk/TICKETS.md).

## Interview questions

**How would you defend the route design?**

Identify the room collection and its message items. Use GET for reads and POST for submissions. Provide a stable URI and an explicit retry contract.

**How do you prove a create is retry-safe?**

Check row identity, count stored effects, replay the same payload, attempt incompatible reuse and verify only genuinely new sends emit notifications.

**How does a version guard differ from a send key?**

A version guard rejects an edit based on stale state. A send key identifies one logical operation across retries. Some workflows need both.

**Why can a stateless service keep a database?**

A resource can have durable state shared across workers. Stateless interaction means a request does not depend on a particular process remembering an earlier exchange.

**What would you change before deploying PairDesk publicly?**

Replace demo identities with verified authentication, enforce authorization across all paths, protect transport and storage, bound resources and design reliable event recovery. Test those changes separately.
