# Transactional outbox pattern

The database saved but the event vanished

The order commits and the process crashes before publishing OrderCreated. A downstream service never sees the change.

Write the business row and an outbox event in the same local transaction. A relay reads committed events, publishes them and records progress. A rollback removes both rows together.



A relay can crash after publishing but before marking completion. Consumers must tolerate duplicates. Track the oldest pending event, clean up safely and preserve per-entity ordering where needed.

Drain 25 pending events with 25 successful publications.

One event per order. The relay resumes after an outage. Count distinct completed events.

Committed orders = 25 and Relay completions = 25. A relay can crash after publishing but before marking completion. Consumers must tolerate duplicates. Track the oldest pending event, clean up safely and preserve per-entity ordering where needed.

Does an outbox give automatic exactly-once delivery?

The local transaction removes the missing-event gap. The relay can still publish twice.

How would you test this in a controlled experiment?

Drain 25 pending events with 25 successful publications. One event per order. The relay resumes after an outage. Count distinct completed events. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://microservices.io/patterns/data/transactional-outbox.html