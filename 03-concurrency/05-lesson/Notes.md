# Node.js event loop and libuv

A timer fires late

A timer requests a callback after 20 ms, but a long JavaScript loop is already running. A timer threshold only makes the callback eligible.

Node runs JavaScript callbacks on the event loop. libuv coordinates event readiness and uses a worker pool for selected operations such as many filesystem calls. Network sockets generally use OS readiness. Promise continuations can also delay other phases.



Split work into bounded chunks with opportunities to yield or use worker threads for heavy CPU work. Increasing the libuv pool cannot move ordinary JavaScript loops off the main thread.

Split 180 ms of work so the timer has zero modelled lateness.

Simplified scheduler checks a 20 ms timer between chunks. Real callbacks and phases add overhead.

CPU duration (ms) = 180 and Chunk size (ms) = 20. Split work into bounded chunks with opportunities to yield or use worker threads for heavy CPU work. Increasing the libuv pool cannot move ordinary JavaScript loops off the main thread.

Why does wrapping a loop in a Promise fail to help?

The loop still occupies the JavaScript thread while it runs. A Promise changes completion handling.

How would you test this in a controlled experiment?

Split 180 ms of work so the timer has zero modelled lateness. Simplified scheduler checks a 20 ms timer between chunks. Real callbacks and phases add overhead. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop