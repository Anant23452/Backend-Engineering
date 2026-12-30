# Statelessness and horizontal scaling

Where did my session go?

A user signs in on server A. A load balancer sends the next request to B and the session disappears. Adding replicas has exposed a dependency on local memory.

Move the session to a shared store or verify a signed credential on every instance. Persist uploads outside the process. A stateless handler can use durable data, provided the next request can reach any healthy replica.



Sticky routing hides the issue until A fails. A shared store becomes a dependency with its own latency and availability budget. Test a rolling restart with a saved session.

Serve all sessions across at least four instances.

120 requests spread uniformly. One instance holds the session. Values are expected counts. Shared store 1 is healthy.

Instances = 4 and Shared store = 1. Sticky routing hides the issue until A fails. A shared store becomes a dependency with its own latency and availability budget. Test a rolling restart with a saved session.

Why can a stateless API still use MongoDB?

State can live in MongoDB. No specific application process owns the next request.

How would you test this in a controlled experiment?

Serve all sessions across at least four instances. 120 requests spread uniformly. One instance holds the session. Values are expected counts. Shared store 1 is healthy. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.mongodb.com/docs/manual/