# Rate limiting and throttling

[Open the full interactive lesson](https://anant23452.github.io/Backend-Engineering/#m4-l8)

Alice taps Send once. A reconnect bug resubmits the same action 30 times. Bob opens the same room and waits for history. The chat servers are healthy, but all their database connections are busy. Why should one user’s burst decide whether another person can open a conversation?

The goal of this lesson is to build a policy you can explain in numbers. We will start with a counter, break it at a minute boundary, move traffic across two workers, then implement an atomic token bucket in Redis. The examples are proposed DevTinder policies. Tune real limits with measured traffic.

## Lesson guide

- Part A — What exactly are we limiting?
- Part B — Four algorithms through the same workload
- Part C — Move from one Node process to multiple servers
- Part D — Return a useful decision
- Part E — Operate and explain the policy

## Local lab

Run these commands from the lesson’s code folder. Use Node.js 22 or later.

Run the local model with `node bucket.mjs`. For the shared version, start a disposable local Redis 7 instance on port 6379, then run the commands below.

```sh
npm install redis@4
node shared.mjs
```

Two connections share one allowance. Expect three accepted attempts for Alice and one for Bob when the initial burst completes in under ten seconds.

## Previous practice scenario

Fair access to an expensive route

One student repeatedly requests AI plans. Other students wait and the provider quota disappears.

A token bucket stores up to a capacity and refills at a fixed rate. Each accepted request consumes a token. This allows short bursts while bounding sustained demand. A fixed window may allow two bursts near its boundary.



Select a stable authenticated identity and coordinate checks atomically across instances. Return 429 with useful retry guidance. Rate limits do not replace a concurrency bound on slow operations.

Admit ten of thirty requests and reject the rest.

A full bucket receives one simultaneous burst. No time passes for refill.

Burst requests = 30 and Bucket capacity = 10. Select a stable authenticated identity and coordinate checks atomically across instances. Return 429 with useful retry guidance. Rate limits do not replace a concurrency bound on slow operations.

How many tokens return after three seconds at two per second?

Six tokens up to the remaining capacity. Tokens above the cap are discarded.

How would you test this in a controlled experiment?

Admit ten of thirty requests and reject the rest. A full bucket receives one simultaneous burst. No time passes for refill. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.
