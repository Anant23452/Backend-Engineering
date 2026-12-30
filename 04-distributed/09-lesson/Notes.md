# Timeouts, retries and exponential backoff

Retries can multiply load

A dependency slows down. Every layer retries immediately. One user action now triggers many calls to the same struggling service.

Set an overall deadline and a per-attempt timeout. Retry transient failures only when the operation is safe to repeat. Exponential backoff increases delays. Jitter spreads retry times across clients.



A timeout does not undo remote work. Propagate cancellation where supported, use idempotency keys and stop when the remaining deadline cannot accommodate another attempt. Prefer one retry owner.

Keep three attempts but limit downstream calls to three.

Every attempt fails and the deadline is long enough to exhaust nested retry loops. The initial call counts.

Attempts per layer = 3 and Retry layers = 1. A timeout does not undo remote work. Propagate cancellation where supported, use idempotency keys and stop when the remaining deadline cannot accommodate another attempt. Prefer one retry owner.

Why use jitter?

Identical deterministic delays can bring all clients back at the same moment and recreate the overload.

How would you test this in a controlled experiment?

Keep three attempts but limit downstream calls to three. Every attempt fails and the deadline is long enough to exhaust nested retry loops. The initial call counts. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/