# Connection pooling

When a fast query waits in line

A Newbert read takes 50 ms on the database, but the last request in a burst waits much longer. Each operation needs a connection. If all are in use, later requests queue before their query even starts.

A long-lived MongoClient manages pools. Reuse it across requests. The driver checks out a connection, runs an operation and makes the connection available again. Creating a fresh client per request repeats setup and fragments capacity.

If 12 reads arrive together and four connections are available, four run immediately. Four start at 50 ms and four at 100 ms. The last group completes at 150 ms. Queue time and service time should be measured separately.

maxPoolSize applies per server pool per client. Count application instances, reachable servers and monitoring connections when planning capacity. A finite waitQueueTimeoutMS can bound checkout delay. Handle failure without creating a retry storm. Enlarging the pool can overload a saturated database.

Handle a burst of 24 operations in 150 ms or less. Stay within eight connections per instance. Find the smallest working pool.

All reads arrive together. Each holds one connection for 50 ms. No connection setup or other contention.

Three 50 ms waves fit in the budget. Each wave must handle eight operations. Seven connections require a fourth wave.

What does high checkout time with stable query duration suggest?

Connections may be held too long, arrivals may be bursty or pool capacity may be small. Check database headroom before changing limits.

Why avoid creating MongoClient inside each route?

Every client manages its own pools. Repeated construction can create excess sockets and connection setup work across requests.

The last jobs wait 100 ms. In a Node test service create one MongoClient(uri, {maxPoolSize:8, waitQueueTimeoutMS:200}) at startup and close it during shutdown. Compare the driver’s checkout events with query timings at a fixed concurrency.

https://www.mongodb.com/docs/drivers/node/current/connect/connection-options/connection-pools/