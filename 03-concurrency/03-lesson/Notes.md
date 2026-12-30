# Synchronous and asynchronous execution

When can the caller continue?

A handler calls a remote service and then prepares an unrelated response header. Waiting first wastes a chance to overlap independent work.

A synchronous function returns after completing its operation. An asynchronous interface exposes completion later through a promise or callback. Start independent work before awaiting the result. Await suspends the current async function.



Async functions still run synchronous code before suspension. Handle rejected promises and decide which tasks depend on each other. Do not start a protected read before its authorization check.

Finish a 150 ms wait and preparation within 150 ms.

One remote wait plus 60 ms of independent local preparation. Overlap 1 starts both immediately.

Remote wait (ms) = 150 and Overlap enabled = 1. Async functions still run synchronous code before suspension. Handle rejected promises and decide which tasks depend on each other. Do not start a protected read before its authorization check.

Does await block all other handlers?

A pending await suspends its own async function. The thread can run ready tasks unless occupied by synchronous work.

How would you test this in a controlled experiment?

Finish a 150 ms wait and preparation within 150 ms. One remote wait plus 60 ms of independent local preparation. Overlap 1 starts both immediately. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop