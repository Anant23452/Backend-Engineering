# Caching and cache hit ratio

What does a cache hit really save?

Newbert repeatedly builds a public repository summary. Reading the same unchanged result from a nearby cache can remove expensive work. A cache stores a reusable copy. The authoritative source still determines what is correct.

In cache-aside, read the cache first. On a hit, return the value. On a miss, load from the source and populate the cache with an expiry. Hit ratio equals hits divided by hits plus misses. For an empty interval the ratio is undefined. Use differences in counters over the same time window.

Here each lookup costs 5 ms. A miss adds 200 ms including refill. With 80 hits and 20 misses the mean is 45 ms, yet p95 is 205 ms. If the cache fails, all traffic can reach the source at once. Limit concurrency and merge simultaneous fills for the same key.

Include user, tenant and input version where needed. After a successful edit invalidate affected entries or use versioned keys. A longer TTL can improve hits while increasing stale reads. A cache for repository data should never accidentally serve another student’s private analysis.

Serve 100 requests with a mean at or below 25 ms while keeping the source cost at 200 ms or higher. Then inspect p95 at the lowest passing hit count.

100 sequential requests. A hit costs 5 ms and a miss adds the selected penalty.

90 hits save enough work for a 25 ms mean. Ten misses remain, so the 95th response still takes 205 ms. A better mean can hide a slow tail.

How do 95 hits differ from 94 in this model?

With 95 hits the nearest-rank p95 is a hit. With 94 it is a miss. The mean changes smoothly while this percentile jumps.

What happens when a popular key expires?

Many clients may miss simultaneously. Coalesce concurrent fills, stagger expiry across keys and protect the source with bounded demand.

Expect miss, hit, miss, hit. Change the input version after time 10 and check the next lookup. In Redis inspect INFO stats over two snapshots. Server-wide keyspace counters can mix workloads, so record application-level metrics per operation too.

https://redis.io/docs/latest/commands/info/