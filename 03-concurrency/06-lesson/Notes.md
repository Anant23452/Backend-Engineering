# Race conditions and critical sections

Two writes lose an update

Two requests read a counter of 10. Both calculate 11. Both save 11. A valid individual write has overwritten another valid result.

A race depends on timing. The critical section is the read, decision and update that must behave as one step. Await points allow handlers to interleave even on one JavaScript thread.



Use a database atomic increment or conditional update. For stock, include available quantity in the update predicate and check whether it matched. A process-local flag cannot protect multiple servers.

Apply 20 increments without losing any.

All unsafe operations read 10 before any write. Atomic mode applies every increment once.

Concurrent increments = 20 and Atomic increment = 1. Use a database atomic increment or conditional update. For stock, include available quantity in the update predicate and check whether it matched. A process-local flag cannot protect multiple servers.

Why is a single JavaScript thread insufficient?

Read and write can be separated by asynchronous I/O. Another request can read the old value during that gap.

How would you test this in a controlled experiment?

Apply 20 increments without losing any. All unsafe operations read 10 before any write. Atomic mode applies every increment once. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.mongodb.com/docs/manual/core/write-operations-atomicity/