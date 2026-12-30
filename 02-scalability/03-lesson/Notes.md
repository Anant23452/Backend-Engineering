# Load balancers and algorithms

Who gets the next request?

A slow server handles the same number of requests as a fast one. Its queue grows while the other has spare capacity.

Round robin rotates through healthy instances. Weighted routing changes the share. Least connections favors fewer active connections, which can be a poor load estimate when one connection carries many streams.



Use readiness checks and drain in-flight requests before removal. Watch latency per upstream. Avoid interpreting equal request counts as equal CPU load.

Keep both servers at or below capacity at 150 requests per second.

Capacities are 120 and 60 requests per second. Split by weight with no routing overhead.

Requests per second = 150 and Fast server share (%) = 70. Use readiness checks and drain in-flight requests before removal. Watch latency per upstream. Avoid interpreting equal request counts as equal CPU load.

What happens at a 50 percent split?

The slow instance receives 75 per second against capacity 60. Its backlog grows by 15 per second.

How would you test this in a controlled experiment?

Keep both servers at or below capacity at 150 requests per second. Capacities are 120 and 60 requests per second. Split by weight with no routing overhead. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nginx.org/en/docs/http/load_balancing.html