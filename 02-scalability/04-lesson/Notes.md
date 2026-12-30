# Database read replicas and sharding

Read copies or split the data?

Newbert needs to handle more profile reads and writes. A replica holds another copy. A shard owns a subset of keys. These solve different constraints.

Read replicas absorb eligible reads, but an asynchronous replica can lag behind a write. Shard by a stable key that distributes work and matches common filters. Each shard can itself be replicated.



A celebrity account can dominate one shard. Queries without the shard key may fan out. Test read-after-write behavior and measure the busiest shard before expanding.

Use eight nodes with at most 100 writes per primary and 150 reads per copy.

400 writes and 1,200 reads per second. Uniform keys. Reads use all copies including primaries. Ignore replication cost.

Shards = 4 and Copies per shard = 2. A celebrity account can dominate one shard. Queries without the shard key may fan out. Test read-after-write behavior and measure the busiest shard before expanding.

Can a read replica remove a primary write bottleneck?

A replica still applies writes. Partitioning ownership spreads independent writes across primaries.

How would you test this in a controlled experiment?

Use eight nodes with at most 100 writes per primary and 150 reads per copy. 400 writes and 1,200 reads per second. Uniform keys. Reads use all copies including primaries. Ignore replication cost. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.mongodb.com/docs/manual/sharding/