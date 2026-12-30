# Circuit breaker and bulkhead patterns

Protect the healthy routes

All request slots are waiting on a failing recommendation provider. Even simple profile requests can no longer start.

A circuit breaker observes failures in a window. Closed permits calls, open fails fast, and half-open admits limited probes after a cooldown. A bulkhead reserves separate resource budgets to contain failures.



Choose a minimum sample size and track fallback quality. A breaker cannot free already stuck calls by itself. Combine deadlines with isolated concurrency limits.

Reserve 20 slots for healthy routes while allowing ten stuck calls.

Thirty total slots. The dependency has a separate cap. The breaker has not opened yet.

Stuck requests = 30 and Dependency slots = 10. Choose a minimum sample size and track fallback quality. A breaker cannot free already stuck calls by itself. Combine deadlines with isolated concurrency limits.

How is a bulkhead different from a breaker?

A bulkhead limits concurrent resource consumption. A breaker changes admission based on observed dependency health.

How would you test this in a controlled experiment?

Reserve 20 slots for healthy routes while allowing ten stuck calls. Thirty total slots. The dependency has a separate cap. The breaker has not opened yet. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker