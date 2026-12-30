# Processes and threads

Isolation or shared memory?

A CPU-heavy thumbnail job makes a chat server unresponsive. Moving work elsewhere requires a choice about failure isolation and communication.

A process has its own address space. Threads in a process can share memory. Node worker threads have separate JavaScript isolates and communicate by messages, transferable objects or explicitly shared buffers.



Use a reusable worker pool for CPU work. Account for startup, copying and synchronization. A separate process offers stronger isolation when native code can crash. Benchmark real input sizes.

Finish 16 jobs within 425 ms with the fewest workers.

Four cores, 100 ms jobs and an illustrative serial setup cost of 5 ms per worker.

CPU jobs = 16 and Workers = 4. Use a reusable worker pool for CPU work. Account for startup, copying and synchronization. A separate process offers stronger isolation when native code can crash. Benchmark real input sizes.

Why might eight workers lose to four?

Only four cores run these jobs simultaneously. Extra scheduling, memory and startup can outweigh gains.

How would you test this in a controlled experiment?

Finish 16 jobs within 425 ms with the fewest workers. Four cores, 100 ms jobs and an illustrative serial setup cost of 5 ms per worker. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop