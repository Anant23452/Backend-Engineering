# WebSockets, SSE and long polling

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l6) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l6)

You already save a DevTinder message before broadcasting. Now Bob closes his laptop just before Alice sends two more. The database has both. The browser reconnects successfully and still displays neither. A connected socket tells you where future updates can go. It cannot tell you what the user missed.

- 1. Polling and long polling
- 2. Server-sent events
- 3. WebSockets
- 4. Establish identity and membership
- 5. Keep three acknowledgements separate
- 6. Write the event after commit
- 7. Find the missing interval
- 8. Establish a safe handoff
- 9. Implement the merge
- 10. Restore recent history and older pages
- 11. Cross server boundaries
- 12. Keep memory bounded
- 13. Debug updates arriving in bursts
- 14. Rehearse the interview

## PairDesk 18 · Recover an interrupted chat

Bob already saw some message IDs. A reconnect brings a backfill overlapping a batch of live IDs. Return every distinct numeric ID in ascending order.

Merge all three arrays. Deduplicate before sorting. JavaScript sorts numbers as strings unless you supply a comparator.

Read only an authorized room. In a real chat, merge records by immutable ID and sort by the room’s durable sequence. Bound the buffer.

## Interview questions

**Why did Bob miss a message with a healthy socket?**

It committed before his new subscription. Fetch changes from a durable cursor and merge with buffered live events.

**What would you store for unread counts?**

A per-user last-read position per room. Advance it monotonically according to the product’s read policy.

**How do you handle a slow consumer?**

Bound the queue, coalesce disposable updates and force durable replay when reliable events exceed capacity.

**Does SSE guarantee replay?**

Event IDs carry progress. The server still needs retention, access checks and a way to request a fresh snapshot.

**When would you choose WebSockets?**

Use them when both parties initiate frequent low-latency messages and the service can manage connection lifecycle and backpressure.
