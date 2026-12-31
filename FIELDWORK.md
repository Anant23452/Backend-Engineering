# Field assignments for Modules 1–4

Run the baseline example from the full course repository root, then implement the extension and capture your own result. These are self-reviewed.

## 1.1 · Profiling vs. tracing

**Profile a slow mentor feed**

Run the demo once with node --cpu-prof. Double only the ranking loop, then double only the timer. Read the resulting profile in your developer tools.

`node --cpu-prof 01-performance/01-lesson/code/demo.cjs`

Show the two timing tables and explain which delay consumes CPU.

## 1.2 · Measuring bottlenecks and tracing requests

**Investigate a disappearing p95**

Collect 100 request times on your own local PairDesk GET /inbox. Add an artificial delay to just five, then six samples and sort a copy numerically.

`node 01-performance/02-lesson/code/example.cjs`

Report the nearest-rank p50 and p95, sample count and the changed boundary.

## 1.3 · N+1 query problem

**Batch an inbox query**

In PairDesk src/01.cjs compare a query per room with one grouped left join. Seed 40 empty memberships and one busy room. Count prepared-statement executions per request.

`node 01-performance/03-lesson/code/example.cjs`

Show the same ordered IDs including empty rooms and compare statement counts.

## 1.4 · Database indexes

**Prove an index helps**

Run PairDesk ticket 06. Change only the order expression, inspect both query plans and check the result IDs before comparing latency.

`node 01-performance/04-lesson/code/example.cjs`

Attach a search plan, a sort plan and the assertion protecting correctness.

## 1.5 · Connection pooling

**Limit pooled work**

Build a Node.js queue for 24 mock lookups. Limit in-flight promises to eight. Record enqueue, start and finish times. Reject one operation and release its slot in finally.

`node 01-performance/05-lesson/code/example.cjs`

Report maximum concurrency and longest queue wait with and without the rejection.

## 1.6 · Caching and cache hit ratio

**Cache Newbert repository summaries**

Wrap a fixture repository reader in a Map with owner, repo and revision in the key. Run 100 reads, then change one revision. Count stale and repeated hits separately.

`node 01-performance/06-lesson/code/example.cjs`

Report the ratio, the underlying call count and a test that a changed revision misses.

## 1.7 · Utilization and queueing

**Catch a growing queue**

Feed a local timer worker 90 jobs per second for five seconds. Repeat with capacity above and below demand. Stop intake and time the drain.

`node 01-performance/07-lesson/code/example.cjs`

Record queue length every second and identify the first unsafe rate.

## 2.1 · Statelessness and horizontal scaling

**Remove process-local assumptions**

Start two readers over a shared disposable SQLite file in a test. Alternate calls for Alice and show why a Map on only one reader loses her state. Keep user data out of the screenshots.

`node 02-scalability/01-lesson/code/example.cjs`

Demonstrate the same room list after either reader restarts.

## 2.2 · WebSockets and distributed chat architecture

**Reconnect two chat tabs**

Run PairDesk serve with Alice and Bob in separate tabs. Close Bob, send three messages and reopen. Sketch how you would do replay after reconnect with Socket.IO and a last-seen ID.

`node 02-scalability/02-lesson/code/example.cjs`

Show three recovered IDs without duplicates. Explain that PairDesk uses SSE and fetches recent history on reconnect.

## 2.3 · Load balancers and algorithms

**Choose a routing policy**

Write two mock workers with service times of 20 and 90 ms. Compare round robin with least in-flight for 100 synthetic requests. Release counters on errors.

`node 02-scalability/03-lesson/code/example.cjs`

Present per-worker completions and p95 for the same workload.

## 2.4 · Database read replicas and sharding

**Partition a busy application**

Extend PairDesk ticket 10 with weighted room traffic. Compare moved keys and moved requests when the popular room changes owners.

`node 02-scalability/04-lesson/code/example.cjs`

Record the hottest owner and draw a migration plan that keeps a single writer.

## 2.5 · CDN

**Separate public and private caching**

Create two local GET routes, one for a versioned static logo and one for a private inbox. Choose cache headers for each and inspect both response headers in the browser.

`node 02-scalability/05-lesson/code/example.cjs`

Explain the version change on an asset update and why the inbox response uses no-store.

## 2.6 · Serverless computing

**Identify a cold start**

Put a slow fixture initialization before a handler and time the first invocation separately from nine warm invocations. Restart the process and repeat.

`node 02-scalability/06-lesson/code/example.cjs`

Compare first and repeat measurements and label this a local model of initialization.

## 3.1 · Why concurrency matters

**Bound concurrent reads**

Write a promise pool for 12 independent repository fixtures. Count concurrent starts. Inject one rejection without losing successful results.

`node 03-concurrency/01-lesson/code/example.cjs`

Show output order, peak in-flight calls and one explicit failed result.

## 3.2 · Processes and threads

**Offload a CPU task**

Move the ranking loop from the first lesson to a worker_threads worker. Send a small input, return the score and time a heartbeat on the parent.

`node 03-concurrency/02-lesson/code/example.cjs`

Compare score equality, heartbeat delay and worker creation cost.

## 3.3 · Synchronous and asynchronous execution

**Overlap independent tasks**

Run a simulated remote lookup and local preparation first sequentially and then concurrently. Add a third operation depending on the lookup result.

`node 03-concurrency/03-lesson/code/example.cjs`

Show which work overlaps and why the dependent operation must wait.

## 3.4 · Blocking and non-blocking I/O

**Find a blocking call**

In a disposable script compare a synchronous file read with fs.promises.readFile and a heartbeat. Repeat to account for warm caches.

`node 03-concurrency/04-lesson/code/example.cjs`

Name the blocked interval and report the file size and timer observations.

## 3.5 · Node.js event loop and libuv

**Protect the event loop**

Split a large ranking loop into batches using setImmediate. Schedule a timer at the start and compare delay with the unsplit version.

`node 03-concurrency/05-lesson/code/example.cjs`

Show equal scores, observed timer delay and the extra scheduling cost.

## 3.6 · Race conditions and critical sections

**Reproduce a lost update**

Make two asynchronous handlers read the same counter before either writes. Add a barrier to reproduce the race. Replace read-modify-write with one SQL increment.

`node 03-concurrency/06-lesson/code/example.cjs`

Show a deterministic failing count and the repaired result.

## 3.7 · Mutex and semaphore

**Limit concurrent uploads**

Implement a semaphore around mock uploads and a separate mutex for one mutable manifest. Have an upload throw and verify both guards release in finally.

`node 03-concurrency/07-lesson/code/example.cjs`

Report peak uploads and prove another task still completes after a failure.

## 3.8 · Deadlock, livelock and starvation

**Avoid cyclic waits**

Use two simulated locks and bounded timeouts for transfers in opposite directions. Acquire both in sorted account order. Exercise an error after the first acquisition.

`node 03-concurrency/08-lesson/code/example.cjs`

Record the lock order and show every lock becomes available again.

## 3.9 · Optimistic and pessimistic locking

**Detect a stale editor**

Implement a version column in a temporary profiles table. Let two edits use version 4. Update only when the stored version matches.

`node 03-concurrency/09-lesson/code/example.cjs`

Show one affected row and one conflict. Explain when you would serialize instead.

## 3.10 · Database transactions, ACID, isolation and MVCC

**Roll back a multi-step write**

Inject a throw between insert and preview rebuild in a disposable copy of PairDesk commitSend. Assert neither row changed, then run the same request again.

`node 03-concurrency/10-lesson/code/example.cjs`

Show the surviving state after rollback and one successful retry.

## 3.11 · Distributed locks

**Reject a stale lease holder**

Run the existing fencing model. Then add a last_fence column to a scratch SQLite row. Submit tokens 102 and 101 in that order using a conditional update.

`node 03-concurrency/11-lesson/code/example.cjs`

Show that the later arrival with the older token affects zero rows.

## 4.1 · Database consistency models

**Preserve read-your-writes**

Use PairDesk ticket 09 to hold the follower at event 2 while a client requires event 3. Route reads to the source until replay catches up.

`node 04-distributed/01-lesson/code/example.cjs`

Record which source served each read before and after catch-up.

## 4.2 · CAP and PACELC theorems

**Partition a seat reservation**

Make two isolated in-memory seat stores with one final seat. Compare allowing each to sell with rejecting writes on the disconnected side. Reconcile the histories.

`node 04-distributed/02-lesson/code/example.cjs`

Show completed operations and oversells separately. Explain the cost of each policy.

## 4.3 · Synchronous and asynchronous service communication

**Separate acceptance from completion**

Use the existing jobs.mjs example in a fresh folder. Stop the worker after its first inbox write, repeat work and inspect status. Add a status read that distinguishes pending and delivered.

`node 04-distributed/03-lesson/code/example.cjs`

Show one durable inbox entry after replay and explain what the first response promises.

## 4.4 · Message queues and event-driven architecture

**Measure queue backlog**

Build a producer with a bounded in-memory queue. Slow a consumer for five seconds and reject additional jobs once the buffer is full.

`node 04-distributed/04-lesson/code/example.cjs`

Show accepted, rejected and completed counts and oldest pending age.

## 4.5 · RabbitMQ

**Choose when to acknowledge**

Use a local queue fixture with three states for pending, unacknowledged and complete. Simulate a consumer loss before and after durable processing. Write the corresponding RabbitMQ ack decision.

`node 04-distributed/05-lesson/code/example.cjs`

Track redelivery and duplicate outcomes. Record separately if a real broker was used.

## 4.6 · Apache Kafka

**Assign partitions intentionally**

Map room IDs to six partitions and assign them to three consumers. Stop one and redistribute. Keep per-room order while simulating replay from a saved offset.

`node 04-distributed/06-lesson/code/example.cjs`

Show idle readers, new assignments and the last handled offset. Distinguish this model from a broker deployment.

## 4.7 · Delivery guarantees and idempotency

**Deduplicate repeated work**

Run PairDesk ticket 02. Extend the test with seven copies of one request and a second sender using the same key.

`node 04-distributed/07-lesson/code/example.cjs`

Show one effect per sender and a conflict for a changed payload.

## 4.8 · Rate limiting and throttling

**Enforce a shared limit**

Run the existing token bucket example. Give two simulated API workers a single quota for Alice, then give each its own quota. Compare Bob’s independent budget.

`node 04-distributed/08-lesson/code/example.cjs`

List accepted and rejected requests for each identity in both runs.

## 4.9 · Timeouts, retries and exponential backoff

**Keep retries within a deadline**

Run the earlier local retry client against its recover and outage cases. Add a timestamp per attempt. Stop retrying if the remaining deadline cannot fit another call.

`node 04-distributed/09-lesson/code/example.cjs`

Record status, delay and downstream attempt count across both runs.

## 4.10 · Circuit breaker and bulkhead patterns

**Keep history healthy during an outage**

Give a mock notification endpoint its own bounded concurrency pool and an open-circuit fallback. Keep a separate queue for chat history.

`node 04-distributed/10-lesson/code/example.cjs`

Show history latency while the notification worker is stalled and during recovery.

## 4.11 · Distributed transactions and Saga pattern

**Compensate a failed reservation**

Store reserved, confirmed and released states in a scratch table. Simulate a payment refusal and deliver the release command twice.

`node 04-distributed/11-lesson/code/example.cjs`

Assert inventory is restored only once and a confirmed booking cannot be cancelled by replay.

## 4.12 · Transactional outbox pattern

**Close the post-commit notification gap**

Replace PairDesk’s in-memory notification handoff in a branch with an outbox row in the send transaction. Stop before publishing. Restart a polling worker and deduplicate by message ID.

`node 04-distributed/12-lesson/code/example.cjs`

Show a pending event survives restart and a repeated dispatch is harmless.

## 4.13 · Fault tolerance and high availability

**Test a worker failure**

Run three local mock workers on separate ports. Stop one during a synthetic workload and remove it after a bounded health check. Route only to healthy workers.

`node 04-distributed/13-lesson/code/example.cjs`

Report failed requests, time to detect and remaining per-worker load.

## 4.14 · Load testing and capacity planning

**Build a capacity report**

Against your local PairDesk server only, compare 30 requests sequentially and at concurrency four. Record the run duration and latency distribution. Repeat after a warm-up.

`node 04-distributed/14-lesson/code/example.cjs`

Include environment, request counts, actual throughput, p95, errors and the limited scope of the measurement.
