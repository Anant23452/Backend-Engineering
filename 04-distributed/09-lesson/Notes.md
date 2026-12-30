# Timeouts, retries and exponential backoff

[Open the full interactive lesson](https://anant23452.github.io/Backend-Engineering/#m4-l9)

Alice taps Send. A second later DevTinder shows “Something went wrong.” She taps again. Bob’s phone lights up twice with the same message. The database never went down. What failed?

Look closely at the timeline. The first request may have reached the server, passed authorization and committed to MongoDB. Only the acknowledgement went missing. From Alice’s point of view, that can look identical to a request that never reached the server.

## Lesson guide

- Part A — A timeout changes what the caller knows
- Part B — Decide whether a retry is allowed
- Part C — Backoff, jitter and the retry budget
- Part D — Implement and test the client
- Part E — Put the pieces back into DevTinder

## Local lab

Run these commands from the lesson’s code folder. Use Node.js 22 or later.

Each command runs a temporary loopback HTTP service and checks the client result and server call count.

```sh
node retry.mjs recover
node retry.mjs slow
node retry.mjs deny
node retry.mjs busy
node retry.mjs outage
```

Expect 3, 2, 1, 1 and 3 calls respectively on an idle machine.

## Previous practice scenario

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
