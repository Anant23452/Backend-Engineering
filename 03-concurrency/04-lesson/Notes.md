# Blocking and non-blocking I/O

Who owns the thread while waiting?

A file read in a route holds up an unrelated health check. The issue is whether the calling thread stays available during the wait.

A blocking call keeps its caller occupied. A non-blocking interface returns control so another task can run. Completion may come through OS readiness or a background thread. The underlying operation can still consume resources.



An asynchronous file API protects the main event loop during the wait. Parsing a huge result synchronously can still pause it. Measure event-loop delay alongside storage latency.

Let the probe start immediately during a 200 ms read.

A probe arrives 10 ms after the read begins. Ignore callback overhead.

Read duration (ms) = 200 and Nonblocking mode = 1. An asynchronous file API protects the main event loop during the wait. Parsing a huge result synchronously can still pause it. Measure event-loop delay alongside storage latency.

Can async I/O cause queueing?

Yes. Ready callbacks compete for the event loop and operations can queue for workers or connections.

How would you test this in a controlled experiment?

Let the probe start immediately during a 200 ms read. A probe arrives 10 ms after the read begins. Ignore callback overhead. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop