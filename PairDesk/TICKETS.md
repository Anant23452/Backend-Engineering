# PairDesk implementation tickets

Run commands from PairDesk with Node.js 24. Start creates your own file once. Check runs the exercise against temporary data. Demo traces the reference.

## 01 · Keep a new room in the inbox

GET /inbox · support ticket

Alice just joined room 9. The room vanishes until somebody sends the first message. The endpoint returns 200, so a status-only smoke test missed the bug.

```sh
node lab.cjs start 01
node lab.cjs check 01
```

Expect a failure mentioning “Room 9 must survive with zero messages”. Edit `work/01.cjs` and run the check again.

1. Read members and messages in database.cjs. Write the expected rows for Alice, including an empty room and excluding the hidden message.
2. Run the starter. Compare its array with [[7,3],[9,0]]. Identify the table that must supply one row even when the other table has no match.
3. Keep deletion filtering in the join and count a child identifier. Move that filter to WHERE once, run the check and explain what vanished.

**Acceptance criteria** — Alice sees 7 with 3 messages and 9 with 0. Carol sees 8 only.

**Extension** — Newbert · Return all students with their public project counts, including students with no projects. Add a fixture containing only private repositories.

**Explain it** — Why does a successful HTTP result tell us so little about missing rows?

<details><summary>Review after your attempt</summary>

members defines the result set. An ordinary inner join discards unmatched rooms before grouping. A left join keeps the membership with NULL child fields. COUNT(m.id) ignores these placeholders while COUNT(*) would produce one. Filtering the placeholder in WHERE would lose the room again.

Compare with [the implementation](src/01.cjs) and run `node lab.cjs demo 01`.

</details>

## 02 · Protect a send against retries

POST /rooms/7/messages · data integrity

An unreliable connection reuses key K. The second request now contains different text, yet it receives the original successful response. A user can believe an edit was saved when it was discarded.

```sh
node lab.cjs start 02
node lab.cjs check 02
```

Expect a failure mentioning “Same key and a different body must conflict”. Edit `work/02.cjs` and run the check again.

1. Locate commitSend in database.cjs. Trace access check, insert, preview update and commit. Find where conflict becomes HTTP 409 in src/15.cjs.
2. Observe three requests, same key with original body, identical retry and changed text. Compare row IDs, the created flag and the stored body.
3. Keep one insert per (room, sender, send_key). Reject a reused key when the durable payload differs. Compare all meaningful fields if you later add attachments.

**Acceptance criteria** — First request creates one row, identical retry returns it, changed payload conflicts. Bob may reuse Alice’s key.

**Extension** — Internship applications · A student retries a submission with a different résumé version. Keep the first submission and respond with a clear conflict.

**Explain it** — If the response disappears after commit, what tells the next server that this is a retry?

<details><summary>Review after your attempt</summary>

The unique constraint arbitrates concurrent inserts. DO NOTHING prevents a second write but says nothing about intent. Retrieve the original under the complete composite identity and check it before reporting success. A deleted key stays unavailable. The transaction owns both the message and the derived preview.

Compare with [the implementation](src/02.cjs) and run `node lab.cjs demo 02`.

</details>

## 03 · Repair a misleading preview

Projection repair · inbox freshness

Room 7 shows Zebra from message 39 instead of Apple from message 41. A deleted row 42 also exists. Product wants the newest visible message and an empty preview after all messages are removed.

```sh
node lab.cjs start 03
node lab.cjs check 03
```

Expect a failure mentioning “Newest visible ID must win, independent of the text”. Edit `work/03.cjs` and run the check again.

1. Write down the visible IDs before running anything. Check the sort field in the statement feeding LIMIT 1.
2. Repair the selection using the stable order. Run twice, then trace the simulated removal of 41. Inspect the next winner.
3. Follow the empty-room case to DELETE FROM previews. Explain why skipping that step could expose removed text.

**Acceptance criteria** — The preview moves from 41 to 40 after removal and disappears when all rows are hidden.

**Extension** — Retail orders · Rebuild the current shipping status from ordered events even when a cancellation arrives before an older shipment event.

**Explain it** — How would you repair one wrong summary without rewriting the entire table?

<details><summary>Review after your attempt</summary>

The message table owns the fact. The preview table answers a repeated read. Ordering by text chooses the largest string, independent of recency. The upsert replaces a single room projection. Changing the source and preview in one transaction prevents an intermediate view here. A separate worker would need a repair policy.

Compare with [the implementation](src/03.cjs) and run `node lab.cjs demo 03`.

</details>

## 04 · Deny a former participant

GET and POST · access policy

Carol has a membership record in room 7 to preserve history. She left yesterday. A lookup that checks only the existence of the row still returns true.

```sh
node lab.cjs start 04
node lab.cjs check 04
```

Expect a failure mentioning “An inactive member must be denied”. Edit `work/04.cjs` and run the check again.

1. Trace the two call sites in server.cjs and database.cjs. Compare how a history read checks access and how a send checks it again inside its transaction.
2. Test three pairs. Alice in room 7 should pass, Carol in room 7 and Alice in room 8 should fail.
3. Bind user and room in placeholder order. Include active status. Keep the composite foreign key, which also protects stored history.

**Acceptance criteria** — The three decisions are true, false and false. A nonexistent relationship fails the database constraint too.

**Extension** — College clubs · Preserve event attendance after a student leaves, while rejecting new member-only bookings.

**Explain it** — When can a reference be valid while an action is forbidden?

<details><summary>Review after your attempt</summary>

A Boolean conversion maps a missing row to false. The query must prove all three facts together. A foreign key can enforce that the relationship exists, while application policy controls whether it can still act. The demo selector is a test fixture. A deployed service must use its verified session identity and current block policy.

Compare with [the implementation](src/04.cjs) and run `node lab.cjs demo 04`.

</details>

## 05 · Fix a backwards index

Storage review · history access

Your query returns three messages but scans through thousands of rows from a busy neighboring room. The index contains the right names in the wrong order.

```sh
node lab.cjs start 05
node lab.cjs check 05
```

Expect a failure mentioning “Use room first, then id”. Edit `work/05.cjs` and run the check again.

1. Find the bulk insert in checks.cjs. It adds 5,000 records for room 8. Predict where the three room 7 rows appear in a global descending index.
2. Run the before-and-after plan. Inspect the actual leading key with PRAGMA index_info('by_room'). Put the equality field first.
3. Keep the partial predicate aligned with the history query. Check the returned order before and after. Re-run the installer twice.

**Acceptance criteria** — The columns are room and id in that order. The ordered search returns 41, 40, 39.

**Extension** — Job listings · Design a partial index for the latest active positions in one city. Test a city that has very few jobs compared with its neighbor.

**Explain it** — Why is a correct answer insufficient evidence that the index layout is right?

<details><summary>Review after your attempt</summary>

An equality on room chooses one contiguous range. Descending IDs within that range let the engine stop early. Hidden messages do not occupy this partial index. CREATE INDEX IF NOT EXISTS cannot repair an already deployed index with the same name. The check removes it only in its disposable fixture. Ship a versioned replacement in a real migration.

Compare with [the implementation](src/05.cjs) and run `node lab.cjs demo 05`.

</details>

## 06 · Remove a hidden sort

Plan inspection · performance regression

A refactor wrapped the ordering key in arithmetic. The IDs are correct and an index is present, but the production-like plan now allocates a temporary sort.

```sh
node lab.cjs start 06
node lab.cjs check 06
```

Expect a failure mentioning “The new plan still sorts”. Edit `work/06.cjs` and run the check again.

1. Compare the displayed plan before and after creating the ordered index. Locate the detail containing TEMP B-TREE.
2. Remove the unnecessary expression from the query. Keep room, deletion and limit semantics exactly the same.
3. Explain the difference between the result assertion and the plan assertion. Vary the fixture size and record actual output without claiming a speedup from plan text alone.

**Acceptance criteria** — The final plan searches by_room without a temporary ordering tree. IDs remain 41, 40, 39.

**Extension** — Newbert · Compare repository activity queries with and without an expression on the timestamp. Present the result IDs and access path together.

**Explain it** — How would you show that your optimization preserved the response contract?

<details><summary>Review after your attempt</summary>

The planner can use an index for the filter yet fail to derive ordering from an expression. Sorting id+0 has the same numeric result here but changes what the optimizer recognizes. Inspect the details in your SQLite version. Plan wording can vary across engines and versions.

Compare with [the implementation](src/06.cjs) and run `node lab.cjs demo 06`.

</details>

## 07 · Stop dropping the boundary message

GET /rooms/7/messages?limit=2 · pagination

The first response displays 41 and 40. The next response skips 39. A live message also appears between the two requests.

```sh
node lab.cjs start 07
node lab.cjs check 07
```

Expect a failure mentioning “The cursor belongs to the last visible row”. Edit `work/07.cjs` and run the check again.

1. Set breakpoints after the query and after slice. Compare found, items and the ID a client actually saw last.
2. Use the extra item only to determine whether another page exists. Continue strictly before the final displayed key.
3. Test one new head and then an empty final page. Confirm the unrelated room and the deleted record never enter the merged history.

**Acceptance criteria** — Cursor 40 returns ID 39 next. The second page has a null continuation.

**Extension** — Activity feed · Paginate commits with tied timestamps and insert a new push between requests. Show the exact pairs returned.

**Explain it** — How would you avoid losing a message when a new socket event arrives during scrolling?

<details><summary>Review after your attempt</summary>

The additional item is evidence that another page exists. Using its ID as an exclusive bound excludes it from both responses. The lab uses an increasing integer key. A production sort by timestamp must also carry a tie-breaker such as the message ID.

Compare with [the implementation](src/07.cjs) and run `node lab.cjs demo 07`.

</details>

## 08 · Reopen a database after an interrupted write

File-backed SQLite · recovery drill

The write service is configured to use the rollback journal. Your operational requirement specifies WAL with FULL synchronization, and a committed message must survive a writer process exit.

```sh
node lab.cjs start 08
node lab.cjs check 08
```

Expect a failure mentioning “The writer never enabled WAL mode”. Edit `work/08.cjs` and run the check again.

1. Inspect crash.cjs without running it directly. It commits one message, begins another transaction, then intentionally exits the child process with code 73.
2. Check the journal mode reported after reopening the temporary database. Configure WAL and FULL before starting transactions.
3. Explain why the uncommitted row stays hidden. Rerun the check with the starter and note that a rollback journal can also recover the committed row.

**Acceptance criteria** — The reopened mode is wal. Only drill-committed is visible.

**Extension** — Offline attendance · Save a local check-in, crash a separate writer mid-batch and demonstrate which entries can be synchronized after restart.

**Explain it** — How does a process crash differ from losing the storage device?

<details><summary>Review after your attempt</summary>

The check verifies a configuration choice plus a recovery invariant. It does not establish that WAL is the only safe journal mode. An abrupt process exit leaves the host operating system running. Real power-loss resilience also depends on the filesystem and storage device. All changes here occur in a temporary directory.

Compare with [the implementation](src/08.cjs) and run `node lab.cjs demo 08`.

</details>

## 09 · Refuse a gap in a read model

Two SQLite files · change application

A projection has applied events 1 and 2. A batch contains 3 and 5. A dashboard claiming it has replayed through 5 would hide the missing fourth event.

```sh
node lab.cjs start 09
node lab.cjs check 09
```

Expect a failure mentioning “Reject a gap even after a valid event”. Edit `work/09.cjs` and run the check again.

1. Find the watermark table and the second database in checks.cjs. Replay 2 and explain why no new row should appear.
2. Accept the exact successor, skip already applied sequence numbers and raise Missing event on a forward gap. The catch block rolls back the whole batch.
3. Read the durable position after rejecting [3,5]. Reapply [3,4,5]. Explain why the rows and progress marker must share one transaction.

**Acceptance criteria** — The failed batch leaves two copies and watermark 2. The repaired stream advances to 5.

**Extension** — Inventory service · Replay warehouse adjustments into a dashboard, intentionally omit one event and verify that the stock total never advertises false freshness.

**Explain it** — If replaying a batch fails halfway, which offset should the worker acknowledge?

<details><summary>Review after your attempt</summary>

This is application-level replication of a contiguous event sequence. A native database log can use nonconsecutive positions and a different protocol. Here duplicates are assumed immutable and a missing sequence is a real gap. Acknowledging it early could make the lost record unreachable by normal retries.

Compare with [the implementation](src/09.cjs) and run `node lab.cjs demo 09`.

</details>

## 10 · Move exactly one ownership interval

Routing library · shard expansion

Three shards own tokens 20, 50 and 80. Adding D at 65 should move only (50,65]. Two versions of the router disagree exactly at token boundaries.

```sh
node lab.cjs start 10
node lab.cjs check 10
```

Expect a failure mentioning “An exact token belongs to its owner”. Edit `work/10.cjs` and run the check again.

1. Trace position 20 with a strict comparison, then check 95. Write down the owner before running the test.
2. Use the first token at or beyond a position. When none qualifies, wrap to the first. Keep the explicit empty-ring error.
3. Compare the owner before and after for every position from 0 to 99. Verify that 51 through 65 move and 50 stays on B.

**Acceptance criteria** — Exactly 15 sample positions move. Position 20 and position 95 both resolve to A.

**Extension** — Image storage · Assign photo buckets to storage workers. Calculate both the count of moved buckets and the traffic in each one.

**Explain it** — If exactly 15% of keys move, why could almost all traffic move?

<details><summary>Review after your attempt</summary>

A routing function is a pure calculation. Updating it does not copy data. Real migration needs a consistent copy, replay, verification and a single writer at cutover. The lab isolates the rule clients must agree on before that operation.

Compare with [the implementation](src/10.cjs) and run `node lab.cjs demo 10`.

</details>

## 11 · Restart a partially completed migration

Deployment rehearsal · backfill worker

An old application edited body after the new content column had already been populated. A null-only scan reports success but one non-null value still says Stale.

```sh
node lab.cjs start 11
node lab.cjs check 11
```

Expect a failure mentioning “Reconcile the non-null stale copy too”. Edit `work/11.cjs` and run the check again.

1. Compare the old source and the new copy for ID 39. Establish that old writers have drained and body is still authoritative.
2. Select at most two mismatches in primary-key order. Use a null-safe comparison in both the candidate selection and the update guard.
3. Run four batches. Record the affected row counts and explain why an additional invocation must leave zero work.

**Acceptance criteria** — The batch counts are 2, 2, 1, 0. No row disagrees after the final batch.

**Extension** — Student profiles · Migrate display name to preferred name while old clients still save edits. Write down a safe stop condition for the cutover.

**Explain it** — How could a migration show zero missing values and still lose newer data?

<details><summary>Review after your attempt</summary>

The inner selection determines which keys can be fixed. A perfect outer guard cannot repair a row the inner query never chose. SQLite IS NOT handles missing and differing values. Reverse the copy direction only after planning a new source of truth.

Compare with [the implementation](src/11.cjs) and run `node lab.cjs demo 11`.

</details>

## 12 · Recover one missing message without resurrecting a deletion

Local backup · disaster recovery

A cleanup removes messages 40 and 41 in room 7 and another row in room 8. Message 40 was intentionally removed. Message 39 has a newer edit. The incident owner approves recovery for room 7 only.

```sh
node lab.cjs start 12
node lab.cjs check 12
```

Expect a failure mentioning “Only message 41 should return”. Edit `work/12.cjs` and run the check again.

1. Follow backup(db,path) in checks.cjs. It creates a separate SQLite snapshot and checks its integrity before simulating the damage.
2. Compare live IDs, reviewed backup rows and the removals ledger. Restrict the candidate room, honor the ledger and preserve newer live values.
3. Run twice. Show that only 41 returns on the first run and the second changes nothing. Explain where a live service would rebuild the inbox projection.

**Acceptance criteria** — The two runs insert 1 then 0 rows. Live text for 39 remains Edited. IDs 40 and 43 stay absent.

**Extension** — Newbert · Recover missing public project entries while keeping intentional removals and newer profile edits. Produce a dry-run list before an insert.

**Explain it** — Which evidence tells you that a missing row is eligible for recovery?

<details><summary>Review after your attempt</summary>

NOT EXISTS consults the removal ledger. An always-false subquery effectively disables that check. An ID conflict retains current data but may mask a disagreement. This controlled rehearsal assumes stable global IDs and approved candidates. Review real conflicts and side effects before repairing a production dataset.

Compare with [the implementation](src/12.cjs) and run `node lab.cjs demo 12`.

</details>

## 13 · Fix a response that breaks for multilingual users

HTTP response encoder · transport boundary

ASCII replies work. A message containing Hindi text and an emoji exposes a mismatch between the response header and encoded body.

```sh
node lab.cjs start 13
node lab.cjs check 13
```

Expect a failure mentioning “Count UTF-8 bytes”. Edit `work/13.cjs` and run the check again.

1. Print the JSON string length and UTF-8 byte count for both sample strings. Include the JSON field names and punctuation.
2. Encode once and make the length describe exactly what res.end sends. Keep the JSON content type and private-data caching policy.
3. After the unit checks pass, the test runs a real HTTP server on a free loopback port and reads the returned body using fetch.

**Acceptance criteria** — Every advertised length matches the serialized bytes. The HTTP create, replay, conflict and event assertions pass.

**Extension** — Notifications · Add multilingual public titles. Test ASCII, emoji, an empty string and escaped quotes through the actual client.

**Explain it** — At what layer would you look if the same query works for English but fails for an emoji?

<details><summary>Review after your attempt</summary>

JavaScript string length counts UTF-16 code units. HTTP length describes octets of the selected representation. Buffer.byteLength measures encoded bytes without allocating another complete string. A production framework can handle this when you let it serialize and set the headers.

Compare with [the implementation](src/13.cjs) and run `node lab.cjs demo 13`.

</details>

## 14 · Reassemble one record across multiple TCP reads

Socket parser · stream framing

A chat bridge expects one line per event. Sometimes half a message arrives in one data callback and two complete messages arrive in the next.

```sh
node lab.cjs start 14
node lab.cjs check 14
```

Expect a failure mentioning “Preserve bytes and incomplete frames between reads”. Edit `work/14.cjs` and run the check again.

1. Observe the raw input and the forced split inside a UTF-8 character. Inspect the pieces array immediately before removing its final element.
2. Preserve decoder state across bytes and preserve the unfinished line across chunks. Emit only complete records. Reject oversized records.
3. Read the real loopback results. TCP sends two lines over a stream. UDP delivers one packet containing a newline. Explain why the shared delimiter has different meaning.

**Acceptance criteria** — The parser emits A🌱, B and C. The TCP loopback emits one and two. The UDP loopback receives one datagram.

**Extension** — Device telemetry · Decode a sensor feed with a truncated final record and three readings concatenated in one read. Decide when the incomplete tail should expire.

**Explain it** — Why can one call to write produce multiple data events at the receiver?

<details><summary>Review after your attempt</summary>

StringDecoder retains the bytes of an incomplete character. Your rest variable retains already decoded text belonging to an incomplete application frame. Use one decoder per connection. This exercise drops an unterminated final record by design and bounds decoded line length.

Compare with [the implementation](src/14.cjs) and run `node lab.cjs demo 14`.

</details>

## 15 · Keep one resource identity across a REST retry

POST resource contract · API behavior

The database saves one message but the API claims it created a second one on every retry. A client increments the new-message counter twice.

```sh
node lab.cjs start 15
node lab.cjs check 15
```

Expect a failure mentioning “An identical replay returns 200”. Edit `work/15.cjs` and run the check again.

1. Trace the created Boolean from the database insert. Compare a first create, a replay and incompatible reuse before changing the HTTP mapping.
2. Use the same ID and Location on a replay. Return 201 for a new message, 200 for a matching replay and 409 for conflicting reuse in this API.
3. Run the real endpoint checks. The test follows Location as Bob and checks that the next streamed event belongs to the next new message.

**Acceptance criteria** — The status sequence is 201, 200, 409. A GET of Location returns the same public resource. A repeated send produces no second event.

**Extension** — Booking API · Model a reservation retried after a lost reply. A second key should still respect the unique seat rule. Add a separate test for that business conflict.

**Explain it** — How do you prove that the retry returned the same resource and produced no additional event?

<details><summary>Review after your attempt</summary>

Translate the durable result into a public representation. The DTO exposes selected fields only. The contract chooses 200 for replay. Idempotency concerns the intended effect and does not require identical response codes. Emit events only when a new row committed.

Compare with [the implementation](src/15.cjs) and run `node lab.cjs demo 15`.

</details>

## 16 · Batch authors in request order

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l4)

A room contains messages by 7, 3 and 7. The data store returns rows in a different order and may omit a profile. Return an array of names in requested order. Use null for a missing profile.

Index rows by ID, then iterate the requested IDs. Check a duplicate and an absent author.

**Check in production** — Use a request-scoped loader after checking visibility. Capture the query count for one room and a full page.

**Explain it** — Why can a fast batch return another person’s name?

The same decision runs in the optional local HTTP fixture via POST /practice/16. The request body is the example JSON. Run `node lab.cjs check 16` on your own attempted file.

## 17 · Pass the remaining deadline

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l5)

An inbox call forwards the original timeout even when most of it has elapsed. Return the remaining whole milliseconds after elapsed time and reply reserve, capped at the service limit. Return 0 to skip exhausted calls.

Subtract elapsed and reserve before capping. Never pass a negative value to a client.

**Check in production** — Use a monotonic clock for local elapsed time. Cancel downstream work on caller cancellation. Track how many calls started after their budget expired.

**Explain it** — How can a server complete work after the caller sees a timeout?

The same decision runs in the optional local HTTP fixture via POST /practice/17. The request body is the example JSON. Run `node lab.cjs check 17` on your own attempted file.

## 18 · Recover an interrupted chat

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l6)

Bob already saw some message IDs. A reconnect brings a backfill overlapping a batch of live IDs. Return every distinct numeric ID in ascending order.

Merge all three arrays. Deduplicate before sorting. JavaScript sorts numbers as strings unless you supply a comparator.

**Check in production** — Read only an authorized room. In a real chat, merge records by immutable ID and sort by the room’s durable sequence. Bound the buffer.

**Explain it** — Which message can disappear if history finishes before you subscribe?

The same decision runs in the optional local HTTP fixture via POST /practice/18. The request body is the example JSON. Run `node lab.cjs check 18` on your own attempted file.

## 19 · Keep old phones working

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l7)

Both clients read the same saved message. Return {id,text} for v1 and {id,content} for v2. Return {error:"unsupported"} for any other version. Preserve empty strings and never expose internal fields.

Branch on the declared version. Build a fresh object for each representation and include only its public fields.

**Check in production** — Put adapters after the shared authorized read. Run golden response tests for both clients during rollout.

**Explain it** — Which metric tells you when you can remove v1?

The same decision runs in the optional local HTTP fixture via POST /practice/19. The request body is the example JSON. Run `node lab.cjs check 19` on your own attempted file.

## 20 · Route a room request

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l8)

Given a normalized path and method, accept only GET or POST on /rooms/{positive decimal ID}/messages. Return 404 for unknown paths, 405 for unsupported methods, 401 for missing identity, 429 for depleted quota and 200 for forwarding, in that order.

Match the entire path, then check the method. Compare a logged-out user with an authenticated user who has zero credits.

**Check in production** — Forward to a fixed upstream and replace untrusted identity headers with verified context. The room service must still check membership.

**Explain it** — Why might a correctly authenticated request still receive a 403 from the service?

The same decision runs in the optional local HTTP fixture via POST /practice/20. The request body is the example JSON. Run `node lab.cjs check 20` on your own attempted file.

## 21 · Validate a message at the boundary

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l9)

The JSON body has already been parsed. Return 422 unless it is a non-array object with exactly one field named body containing a string. Trim surrounding whitespace, require 1–5 Unicode code points after trimming and return 200 for valid input. The tiny limit makes edge cases easy to test.

Test missing, null and array values before access. Use the string iterator to count code points. Reject extra fields even when the body is valid.

**Check in production** — Separate the raw byte limit from the product rule. Map validation failures to safe field codes and construct a new command with only permitted properties.

**Explain it** — Why does a five-emoji string behave differently under length and a code-point count?

The same decision runs in the optional local HTTP fixture via POST /practice/21. The request body is the example JSON. Run `node lab.cjs check 21` on your own attempted file.

## 22 · Verify a page envelope

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l10)

A page requires items as an array of objects with a positive safe integer id and a string body. The next key must be present and either null or a positive safe integer. Allow additional fields. Return true or false.

Check the root first. Validate every item. Treat missing next differently from an explicit null.

**Check in production** — Generate fixtures from a pinned contract, validate actual responses and test cursor progression separately. The exercise covers a small schema subset.

**Explain it** — What can pass a schema check yet break pagination?

The same decision runs in the optional local HTTP fixture via POST /practice/22. The request body is the example JSON. Run `node lab.cjs check 22` on your own attempted file.

## 23 · Apply one entitlement once

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l11)

Each event is already decoded. The fixture supplies verified, eventId, orderId and paid plus a list of prior event IDs and already credited orders. Return reject for unverified, duplicate for a seen event, skip for unpaid or already credited, otherwise credit.

Check the trust decision before looking up an ID. Distinguish an event replay from a new event for the same purchase.

**Check in production** — Use the provider’s verification library on original bytes. Claim the delivery and entitlement with durable unique keys, inside the correct transactions. Never grant a plan from a browser redirect.

**Explain it** — Can two distinct event IDs refer to the same business effect?

The same decision runs in the optional local HTTP fixture via POST /practice/23. The request body is the example JSON. Run `node lab.cjs check 23` on your own attempted file.

## 24 · Catch a false green build

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m6-l12)

The fixture summarizes one send and its retry. Return true only for 201 then 200, the same positive safe integer ID, exactly one stored row and exactly one event. A status-only check passes corrupted runs.

Compare the IDs and both side-effect counts. Change one observation at a time to see what your test misses.

**Check in production** — Drive the real HTTP handler with the same key twice, query an isolated store and inspect the event stream after a known checkpoint.

**Explain it** — How can two successful responses hide a duplicate write?

The same decision runs in the optional local HTTP fixture via POST /practice/24. The request body is the example JSON. Run `node lab.cjs check 24` on your own attempted file.

## 25 · Decide whether Alice may read

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l1)

A trusted session resolver supplies viewer, a positive integer or null. A repository supplies active member IDs in members. Return 401 for no viewer, 403 for a signed-in nonmember and 200 for an active member. Ignore claimedUser from the client.

Look up viewer in members. Compare the first case with the valid room before changing the status logic.

**Check in production** — Build the viewer from server-side authentication middleware. Fetch messages only inside the authorized room scope. Recheck socket activity after membership changes.

**Explain it** — What can still go wrong if you only check membership at join time?

The same decision runs in the optional local HTTP fixture via POST /practice/25. The request body is the example JSON. Run `node lab.cjs check 25` on your own attempted file.

## 26 · Check both session clocks

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l2)

A server record has absoluteEnd and idleEnd in seconds on the same clock as now. Return active only when revoked is false and now precedes both limits. Otherwise return login. Times in this exercise are finite nonnegative integers.

Draw two vertical lines for the deadlines. Equality with either means the session has expired.

**Check in production** — Validate server state on each protected operation. Extend an idle deadline only for permitted activity and keep the original absolute limit.

**Explain it** — Why can the browser still have a cookie when the server rejects it?

The same decision runs in the optional local HTTP fixture via POST /practice/26. The request body is the example JSON. Run `node lab.cjs check 26` on your own attempted file.

## 27 · Route the next auth action

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l3)

Given a validated client state, return use if the access token is still valid. If the refresh grant is absent or revoked return login when renewal is needed. Otherwise return wait if this session already has a renewal in progress, or renew if it does not. A disabled session always returns login.

Check disabled first, then access validity, then the refresh grant and in-flight flag.

**Check in production** — Use one in-flight operation per session. Rotate refresh credentials atomically at the authorization server and cap the original request replay.

**Explain it** — What should happen when a timed-out refresh actually completed on the server?

The same decision runs in the optional local HTTP fixture via POST /practice/27. The request body is the example JSON. Run `node lab.cjs check 27` on your own attempted file.

## 28 · Finish the right login

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l4)

An OIDC library reports verified and nonceOK. The server has already checked that the transaction belongs to this browser. Return reject for used transactions, missing or mismatched state, failed verification or a failed nonce check. Otherwise return establish. State values are strings.

Check the pending transaction before accepting the library result. A match against an empty expected value is meaningless.

**Check in production** — Use a supported OIDC client for the code exchange and token validation. Atomically consume each correlated transaction once. Establish a fresh local session only after success.

**Explain it** — What identifies the same person across two sign-ins from one issuer?

The same decision runs in the optional local HTTP fixture via POST /practice/28. The request body is the example JSON. Run `node lab.cjs check 28` on your own attempted file.

## 29 · Scope a moderation decision

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l5)

A reviewer may see a reported message only when role is reviewer, actorOrg matches roomOrg, assigned is true and suspended is false. Attributes come from trusted stores. Return a Boolean and deny incomplete cases. Organization IDs are nonempty strings.

One role grants eligibility. Every remaining condition narrows it. Avoid accepting two missing organization fields as a match.

**Check in production** — Retrieve role, assignment, organization and account status from controlled sources. Apply the same policy to list, detail, export and live routes.

**Explain it** — How could a list still reveal a denied room without showing its messages?

The same decision runs in the optional local HTTP fixture via POST /practice/29. The request body is the example JSON. Run `node lab.cjs check 29` on your own attempted file.

## 30 · Choose a protection by purpose

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l6)

Return password-hash for password, authenticated-encryption for private-export, signature for release, mac for internal-event and reject for anything else. The input names the purpose only. Never enter a real password or key.

Ask whether the original must be recovered and whether every verifier can also create a valid tag.

**Check in production** — Use established libraries and managed keys. Password verification, confidential storage and proof of origin are different operations. This exercise selects a policy only.

**Explain it** — If a signed document is public, what prevents a reader from seeing its contents?

The same decision runs in the optional local HTTP fixture via POST /practice/30. The request body is the example JSON. Run `node lab.cjs check 30` on your own attempted file.

## 31 · Check the gateway fleet

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l7)

Each fictional gateway reports trusted, nameOK and validNow as booleans from a TLS client, plus daysLeft as an integer. Return block when any check is missing or false, or daysLeft is missing, noninteger or negative. Otherwise return renew for 14 days or less and ready above 14. Zero means under one full day.

Check hard failures before looking at the warning threshold.

**Check in production** — Use your platform’s TLS validator. Inspect the certificate served by every region using the expected server name. Track expiry separately from handshake failures.

**Explain it** — Can an unexpired certificate still fail validation?

The same decision runs in the optional local HTTP fixture via POST /practice/31. The request body is the example JSON. Run `node lab.cjs check 31` on your own attempted file.

## 32 · Guard a cookie-backed update

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l8)

For this private browser-only POST, return 401 when sessionOK is not true. Otherwise require origin to be exactly https://app.example.test and csrfOK to be true, or return 403. Finally require member to be true for 204, else 403. Flags are trusted middleware results.

A known origin does not replace a validated request token. Keep membership independent.

**Check in production** — Restrict credentialed reads to approved origins, require a CSRF defense on cookie-based changes, then authorize the room. Render message bodies as text.

**Explain it** — If the browser cannot read a response, what evidence tells you whether the update happened?

The same decision runs in the optional local HTTP fixture via POST /practice/32. The request body is the example JSON. Run `node lab.cjs check 32` on your own attempted file.

## 33 · Build a safe message search

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l9)

Return null unless room is a positive safe integer, tag is exactly help or review, and limit is an integer from 1 to 30. Otherwise return an object with just room, tag and limit. Discard extra keys. Here room has already passed a membership check.

Check types before using a value. Construct a new object with the allowed fields only.

**Check in production** — Bind values in SQL. Construct a fixed filter in MongoDB using validated primitives. Keep access scope and ordering under server control.

**Explain it** — Which protection still matters after every input has the right type?

The same decision runs in the optional local HTTP fixture via POST /practice/33. The request body is the example JSON. Run `node lab.cjs check 33` on your own attempted file.

## 34 · Decide whether to fetch a preview

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l10)

A verified viewer asks for a file. Check member and sameRoom first. Unless both are true return hidden. Only the cards and images providers are supported. For any other provider or unless egressOK is true and redirected is false, return blocked. Otherwise return preview. These are simulated decisions, no network calls.

An approved provider does not grant permission to read the file. Check file visibility before inspecting delivery details.

**Check in production** — Scope the lookup to the actor and room. Use a managed client with a fixed provider mapping, verified TLS, restricted network destinations and bounded responses. Reject redirects for this feature.

**Explain it** — How would you prove a hidden file triggered no external work?

The same decision runs in the optional local HTTP fixture via POST /practice/34. The request body is the example JSON. Run `node lab.cjs check 34` on your own attempted file.

## 35 · Limit the mail worker

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l11)

A fictional notification job needs only the mailer identity, send action, its own environment and the chat-notices resource. Allow staging or prod when target equals environment. Return false for any other input or if denied is anything except false. Return a boolean. All labels are simulated.

Check the explicit denial and the full combination of actor, action, resource and environment.

**Check in production** — Use a workload identity and narrowly scoped grants. A secret reference is a name. Reading a secret and invoking a service can require separate authorizations.

**Explain it** — How would you explain an access denial when the role already has an allow?

The same decision runs in the optional local HTTP fixture via POST /practice/35. The request body is the example JSON. Run `node lab.cjs check 35` on your own attempted file.

## 36 · Review a private export

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m7-l12)

Return the first applicable outcome. If signedIn is not true return 401. If canExport is not true return 403. If sameRoom is not true return 404. Only format summary is supported, otherwise return 400. Require quotaOK to be true, otherwise return 429. Return 202 only for an accepted job. Treat all flags as trusted policy results.

Decide in order. A signed-in member can read a conversation without having permission to export it.

**Check in production** — Enforce current object and operation access. Reserve capacity and persist a job atomically. Recheck access at download and project only approved fields.

**Explain it** — How would you prove that a rejected export created no job?

The same decision runs in the optional local HTTP fixture via POST /practice/36. The request body is the example JSON. Run `node lab.cjs check 36` on your own attempted file.

## 37 · Acknowledge a committed chat

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l1)

The repository reports allowed, committed, and pushed as booleans. Return forbidden unless allowed is true. For an authorized send return pending unless committed is true. After commit return saved even when live push fails. The send already has a retry key.

Compare the case where a socket emitted early with the case where history is durable but Bob is offline.

**Check in production** — Commit the message and an outbox entry together. Acknowledge the committed ID to Alice. Live delivery and reconciliation have their own evidence.

**Explain it** — What would you tell Alice if the connection closed after commit but before the acknowledgement?

The same decision runs in the optional local HTTP fixture via POST /practice/37. The request body is the example JSON. Run `node lab.cjs check 37` on your own attempted file.

## 38 · Check a module dependency

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l2)

Given from, to and surface, return a boolean. Internal calls inside the same module are allowed. Across modules only chat to connections and notifications to chat are allowed, and only through public. All module names in the examples are known.

Separate the same-module decision from the allowed direction and public surface checks.

**Check in production** — Enforce module entry points with static import checks. Add contract tests for behavior and protect data ownership at the repository boundary.

**Explain it** — Can two modules share a database safely while keeping separate owners?

The same decision runs in the optional local HTTP fixture via POST /practice/38. The request body is the example JSON. Run `node lab.cjs check 38` on your own attempted file.

## 39 · Deduplicate notification jobs

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l3)

The notification store has an array of previously recorded event IDs in seen. Incoming contains event IDs in arrival order. Return only the new IDs to enqueue, in first-seen order, ignoring repeats within this batch and previous batches. IDs are strings. Do not modify the input.

Start the set with stored IDs. Add an ID immediately when accepting it so a later occurrence in this batch is skipped.

**Check in production** — In production enforce a durable unique constraint on consumer and event ID. Record the receipt and the delivery job in one local transaction before acknowledging the broker.

**Explain it** — What could still duplicate an email after the worker creates just one local job?

The same decision runs in the optional local HTTP fixture via POST /practice/39. The request body is the example JSON. Run `node lab.cjs check 39` on your own attempted file.

## 40 · Select a ready endpoint

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l4)

The client receives nodes in stable order. Keep nodes with ready true and draining false. Pick index turn modulo the eligible count. Return its id or null if none qualify. turn is a nonnegative integer. Missing health information is ineligible.

Filter first, then wrap the counter using the filtered length. A draining replica can still have an open port.

**Check in production** — Use an infrastructure-supported service name or a maintained discovery client. Mark readiness separately from process liveness and bound the lifetime of stale information.

**Explain it** — Why might one caller keep hitting an old replica even after the service registry changes?

The same decision runs in the optional local HTTP fixture via POST /practice/40. The request body is the example JSON. Run `node lab.cjs check 40` on your own attempted file.

## 41 · Plan the inbox response

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l5)

Identity and assembly together take fixed ms. After authorization, history takes history ms, and an independent avatar takes avatar ms in parallel. If fixed plus history exceeds budget return unavailable. Otherwise return full if the avatar also fits, or basic if it does not. All durations are nonnegative integers and equality fits.

Reserve the fixed time first. Only history is required. Parallel durations overlap.

**Check in production** — Carry a deadline, cancel optional work and bound queues. Return the permitted history even if the decorative avatar must use a placeholder.

**Explain it** — Would you apply the same fallback to an unavailable membership decision?

The same decision runs in the optional local HTTP fixture via POST /practice/41. The request body is the example JSON. Run `node lab.cjs check 41` on your own attempted file.

## 42 · Implement the send decision

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l6)

A controller supplies member as a trusted boolean, body as user input and duplicate as the result of checking an identical retry. Return forbidden unless member is true. Then return invalid unless body is a string with 1 to 80 JavaScript code units after trimming. Finally return existing for duplicate true, otherwise create.

Decide permission before sharing retry results. Keep HTTP status codes outside the function.

**Check in production** — Use one application service behind both transports. Enforce authorization and retry identity at commit and map the resulting outcome at the edge.

**Explain it** — What should a Socket.IO handler and an HTTP controller be able to share?

The same decision runs in the optional local HTTP fixture via POST /practice/42. The request body is the example JSON. Run `node lab.cjs check 42` on your own attempted file.

## 43 · Adapt the history store

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l7)

SQL rows have id and body. Document rows have seq and text. For source sql or doc, return an array of objects containing only id and body in ascending numeric ID order. Preserve the input. Return null for other sources. Rows in a supported source use the stated schema and unique numeric IDs.

Map each row into the public shape first. Sort that new array with a numeric comparator. Avoid spreading internal fields.

**Check in production** — Run the same repository contract against each adapter, including ordering, access scope, cursor boundaries and error mappings. Fetch bounded pages in the intended order.

**Explain it** — Why could an in-memory repository pass tests while the database adapter loses a message?

The same decision runs in the optional local HTTP fixture via POST /practice/43. The request body is the example JSON. Run `node lab.cjs check 43` on your own attempted file.

## 44 · Decide an invitation transition

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l8)

The actor must equal recipient. Otherwise return forbidden. If state is not pending return closed. For a pending invitation require expected to equal version or return conflict. For an authorized current command return accepted for accept, declined for decline and invalid for any other action. IDs and versions are positive integers.

Write a small decision table. Check the actor first, then current state, version and action. Return the first applicable outcome.

**Check in production** — Enforce the transition in a version-checked write. Publish the outcome only after commit. Re-read current state on a conflict instead of overwriting it.

**Explain it** — Which rule belongs to the invitation itself and which belongs to the application layer?

The same decision runs in the optional local HTTP fixture via POST /practice/44. The request body is the example JSON. Run `node lab.cjs check 44` on your own attempted file.

## 45 · Advance a room preview

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l9)

The inbox holds applied, the last contiguous room sequence, and preview, the displayed text. A new event has seq and text. Return an object with applied, preview and result. For seq at or below applied preserve both values and set result to duplicate. For a gap preserve both and return gap. Only the next sequence advances both fields with result updated.

Compare with applied plus one. A higher number alone does not prove that all previous events were processed.

**Check in production** — Commit the projection and its checkpoint together. Request missing events from a retained source or rebuild from an authoritative snapshot. Recheck access when reading the projection.

**Explain it** — If a preview only displays the latest message, why would a sequence gap matter?

The same decision runs in the optional local HTTP fixture via POST /practice/45. The request body is the example JSON. Run `node lab.cjs check 45` on your own attempted file.

## 46 · Replay an invitation stream

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l10)

Start at none, version 0. Each event has v and type. Require the next consecutive version starting at 1. Allow opened only from none, then accepted or declined only from pending. Return the final state string or invalid on any gap, duplicate, unknown event or illegal transition. An empty stream returns none.

Walk through every event in order. Check the version before applying the transition. Never sort or silently remove evidence of a broken stream.

**Check in production** — Read authoritative events in stream order, validate their schema and apply pure transitions. Use expected-version append and keep notifications outside rehydration.

**Explain it** — Why does this reader reject a duplicate when the inbox projector ignored one?

The same decision runs in the optional local HTTP fixture via POST /practice/46. The request body is the example JSON. Run `node lab.cjs check 46` on your own attempted file.

## 47 · Choose a rollout destination

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l11)

The simulator assigns one deterministic integer bucket from 0 to 99. Percent is an integer from 0 to 100. Route to v2 when v2Ready is true and bucket is strictly below percent. Otherwise use v1 if v1Ready is true. Return unavailable if the selected route has no allowed healthy destination. This policy never expands the canary on stable failure.

Check the strict boundary at bucket 10 for a 10% canary. Then test an unhealthy canary with a healthy stable version.

**Check in production** — Validate the actual mesh policy and observed traffic. Define fallback explicitly and compare error, latency and saturation signals per version before increasing traffic.

**Explain it** — Why might a real weighted route send a different share than the deterministic classroom model?

The same decision runs in the optional local HTTP fixture via POST /practice/47. The request body is the example JSON. Run `node lab.cjs check 47` on your own attempted file.

## 48 · Classify a delivery incident

[Run the browser assignment](https://anant23452.github.io/Backend-Engineering/#practice-m8-l12)

Given the latest send’s saved flag and queue signals, return storage if saved is not true. Otherwise return caught-up for pending equal to zero. With work waiting return worker if workerUp is not true. For a running worker return lag when oldestSec is at least 30, otherwise in-flight. Counts and seconds are nonnegative integers. This classifies the first investigation, not a proven cause.

A worker can be down with no delayed messages yet. Distinguish an immediate delivery symptom from a capacity alert. Compare 29 and 30 seconds.

**Check in production** — Combine user-visible receipt delay, queue age, worker health and a trace of one known event. Verify recovery by reconciling actual IDs and side effects.

**Explain it** — What evidence would you need if the queue were empty but Bob still saw nothing?

The same decision runs in the optional local HTTP fixture via POST /practice/48. The request body is the example JSON. Run `node lab.cjs check 48` on your own attempted file.
