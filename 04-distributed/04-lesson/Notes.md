# Message queues and event-driven architecture

A queue absorbs a burst

A producer creates jobs faster than one email worker can send them. HTTP remains responsive while queued work ages.

A command asks for an action. An event records something that happened. Competing consumers on one work queue divide work. Separate subscriptions let multiple services independently react to an event.



A queue buys time, not permanent capacity. Monitor oldest age, dead letters and completion rate. Apply backpressure before memory or disk is exhausted.

Find the fewest workers to avoid backlog at 90 jobs per second.

An empty queue receives a steady stream for ten seconds. Workers process 20 jobs per second each.

Arrival rate = 90 and Workers = 5. A queue buys time, not permanent capacity. Monitor oldest age, dead letters and completion rate. Apply backpressure before memory or disk is exhausted.

Why use separate queues for email and analytics?

Competing readers on one queue would divide events. Independent subscribers each need their own copy.

How would you test this in a controlled experiment?

Find the fewest workers to avoid backlog at 90 jobs per second. An empty queue receives a steady stream for ten seconds. Workers process 20 jobs per second each. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.rabbitmq.com/tutorials/tutorial-two-javascript