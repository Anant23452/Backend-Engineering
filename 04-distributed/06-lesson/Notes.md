# Apache Kafka

Kafka partitions set a parallelism limit

Adding consumers to a lagging topic stops helping. The group already has one active consumer for every partition.

Kafka keeps an ordered log per partition. Consumers track their position using offsets. Within one standard consumer group each partition has one assigned reader at a time. Independent groups maintain separate progress.



Choose keys for required per-entity ordering. Hot keys can skew load. Commit progress after durable handling and prepare for replay after rebalances. Retention limits how far back recovery can go.

Reach 300 records per second on six partitions with no idle readers.

Even load, one consumer group and 50 records per second per active consumer.

Partitions = 6 and Group consumers = 6. Choose keys for required per-entity ordering. Hot keys can skew load. Commit progress after durable handling and prepare for replay after rebalances. Retention limits how far back recovery can go.

Does Kafka order a whole topic?

Ordering applies inside each partition. Cross-partition processing can interleave.

How would you test this in a controlled experiment?

Reach 300 records per second on six partitions with no idle readers. Even load, one consumer group and 50 records per second per active consumer. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://kafka.apache.org/documentation/