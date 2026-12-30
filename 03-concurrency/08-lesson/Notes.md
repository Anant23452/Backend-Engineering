# Deadlock, livelock and starvation

Busy yet making no progress

Transfer A holds account 1 and wants account 2. Transfer B holds account 2 and wants account 1. Neither can continue.

Deadlock is circular waiting. Livelock occurs when both actors keep responding and retrying without completing. Starvation occurs when one actor repeatedly loses access while others progress.



Acquire resources in one global order. Release on failure and retry the entire operation with bounded jitter where safe. Use a fair queue to prevent a hot caller from overtaking others indefinitely.

Finish eight transfers with no circular waits.

Independent pairs lock opposite accounts simultaneously. Ordered mode serializes each pair. No timeout or deadlock detector.

Transfers = 8 and Ordered locking = 1. Acquire resources in one global order. Release on failure and retry the entire operation with bounded jitter where safe. Use a fair queue to prevent a hot caller from overtaking others indefinitely.

How do you distinguish livelock from deadlock?

Look for repeated retries and changing state versus tasks waiting indefinitely on a cycle of held resources.

How would you test this in a controlled experiment?

Finish eight transfers with no circular waits. Independent pairs lock opposite accounts simultaneously. Ordered mode serializes each pair. No timeout or deadlock detector. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.postgresql.org/docs/current/explicit-locking.html