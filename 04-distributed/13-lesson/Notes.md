# Fault tolerance and high availability

Surviving one server failure

A deployment loses an entire node. The surviving nodes are healthy but may lack capacity for the traffic that moves to them.

Redundancy helps when instances fail independently. Use health checks, automatic failover and enough spare capacity. Define recovery time and acceptable data loss separately.



Shared storage, one region or one configuration error can defeat redundancy. Practice failover and restore backups in an isolated environment. Check real user success during the exercise.

Find the fewest nodes that can survive one failure without dropping traffic.

250 requests per second, 100 per healthy node, instant redistribution and no shared dependency failures.

Nodes = 4 and Failed nodes = 1. Shared storage, one region or one configuration error can defeat redundancy. Practice failover and restore backups in an isolated environment. Check real user success during the exercise.

How does recovery time differ from recovery point?

Recovery time limits the outage duration. Recovery point limits how much recent data can be lost.

How would you test this in a controlled experiment?

Find the fewest nodes that can survive one failure without dropping traffic. 250 requests per second, 100 per healthy node, instant redistribution and no shared dependency failures. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://sre.google/sre-book/handling-overload/