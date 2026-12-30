# Measuring bottlenecks and tracing requests

The average hides a slow feed

DevTinder reports 100 requests. Most finish quickly, but students complain that the feed sometimes freezes. A single average blends different experiences. Start by defining the boundary you care about, such as API entry to response completion.

Group comparable requests by route, release and workload. Sort their durations. For the nearest-rank p95, take the value at position ceil(0.95 × count), counting from one. With 100 samples, five slow requests can hide above that position. Also examine p99, errors and sample volume.

Open a slow trace and compare it with a typical one. Here authentication takes 30 ms. Profile and match reads then start together. Both must finish before a 20 ms response step. The critical path follows the slower read. Cutting 50 ms from the shorter branch can save zero time.

A long client-side database span may include pool checkout, network travel and server execution. Add separate timings before changing the query. Never add percentiles from different services to estimate an end-to-end percentile. Calculate it from whole requests.

Change the slow group from five requests to six. Keep six or more slow requests and bring p95 to 250 ms or less without hiding any samples.

100 requests. Normal reads take 150 ms. The 50 ms outside the parallel reads is fixed.

At six slow requests the 95th value is slow. The 150 ms parallel branch sets a 200 ms floor. Keep the other read at 200 ms or below.

Why can p95 stay low while users time out?

The slowest five percent can sit above p95. A dashboard that excludes timeouts can also hide failures. Count attempts, failures and the tail together.

Why does a faster parallel branch sometimes save nothing?

The response waits for the last required branch. Shortening the earlier one leaves the completion time unchanged.

Instrument an Express handler with performance.now() at entry and the response finish event. Record aborted requests separately. Compare 100 identical calls before and after a change. The sample above prints 850.

https://sre.google/sre-book/monitoring-distributed-systems/