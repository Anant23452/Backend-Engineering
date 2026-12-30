# Load testing and capacity planning

Plan for tomorrow’s peak

A demo performs well with one user. Registration day could send hundreds of requests each second. The first bottleneck may be the database or even the load generator.

Define a request mix and latency and error objectives. Warm up, increase offered load in steps, hold each step and watch achieved throughput, p95, errors and saturation. Run a longer soak to detect gradual leaks.



Use an authorized isolated test environment. A closed client loop may slow down when responses slow and hide demand. Confirm the generator sustains the requested arrival rate. Leave room for failures and validate estimates experimentally.

Handle 700 requests per second at no more than 70 percent utilization with the fewest nodes.

Each node has a measured hypothetical capacity of 100 requests per second. Assume linear scaling and uniform traffic.

Peak requests per sec = 700 and Instances = 10. Use an authorized isolated test environment. A closed client loop may slow down when responses slow and hide demand. Confirm the generator sustains the requested arrival rate. Leave room for failures and validate estimates experimentally.

Why repeat the test after scaling out?

A shared pool, database or downstream quota can limit aggregate capacity. Linear scaling is a planning assumption.

How would you test this in a controlled experiment?

Handle 700 requests per second at no more than 70 percent utilization with the fewest nodes. Each node has a measured hypothetical capacity of 100 requests per second. Assume linear scaling and uniform traffic. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://sre.google/sre-book/monitoring-distributed-systems/