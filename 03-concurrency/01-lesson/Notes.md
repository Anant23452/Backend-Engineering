# Why concurrency matters

Overlap the waits

A dashboard loads several independent records. Awaiting each read before starting the next forces the full network waits to add up.

Concurrency lets multiple operations make progress over the same period. Parallelism means work actually executes simultaneously. A JavaScript thread can initiate many network reads while executing one callback at a time.



Bound the number of outstanding requests. A faster dashboard that exhausts a shared pool can make everyone else slower. Test partial failure and cancellation as well as speed.

Finish 12 reads within 240 ms using the smallest concurrency.

Independent 80 ms reads in equal waves. No upstream contention.

Reads = 12 and Concurrent reads = 4. Bound the number of outstanding requests. A faster dashboard that exhausts a shared pool can make everyone else slower. Test partial failure and cancellation as well as speed.

Why avoid unlimited Promise.all?

Starting all requests immediately can exhaust sockets or exceed a provider quota. A bounded scheduler controls pressure.

How would you test this in a controlled experiment?

Finish 12 reads within 240 ms using the smallest concurrency. Independent 80 ms reads in equal waves. No upstream contention. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop