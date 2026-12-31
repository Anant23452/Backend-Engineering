# Service mesh

[Lesson](https://anant23452.github.io/Backend-Engineering/#m8-l11) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m8-l11)

DevTinder has several internal services. Each team has written a different timeout, retry and telemetry wrapper. A release of the notification preferences service now needs a gradual rollout. Which parts could infrastructure manage consistently, and which decisions still belong to your Node.js code?

- 1. Identify the repeated network work
- 2. Separate the control plane and data plane
- 3. Compare deployment models
- 4. Define the canary
- 5. Draw the classroom policy
- 6. Measure before increasing the percentage
- 7. Draw total attempts
- 8. Fit the original deadline
- 9. Keep product rules in the application
- 10. Compare three observations
- 11. Roll back deliberately
- 12. Count the overhead
- 13. Implement the selector
- 14. Explain your rollout decision

## PairDesk 47 · Choose a rollout destination

The simulator assigns one deterministic integer bucket from 0 to 99. Percent is an integer from 0 to 100. Route to v2 when v2Ready is true and bucket is strictly below percent. Otherwise use v1 if v1Ready is true. Return unavailable if the selected route has no allowed healthy destination. This policy never expands the canary on stable failure.

Check the strict boundary at bucket 10 for a 10% canary. Then test an unhealthy canary with a healthy stable version.

Validate the actual mesh policy and observed traffic. Define fallback explicitly and compare error, latency and saturation signals per version before increasing traffic.

## Interview questions

**Why use a mesh over a client library?**

A mesh can apply consistent traffic policy across languages and deployments. Compare operational complexity and resource costs with maintaining shared libraries.

**Why can the overall success rate hide a bad release?**

A larger healthy group dominates the average. Compare version-level failures, latency and request mix with sufficient samples.

**How do you prevent retry multiplication?**

Assign one owner, define total attempts, bound them with the caller’s deadline and require replay safety.

**How would you debug failures seen only at the proxy?**

Check target selection, connection and identity failures, timeout settings and configuration propagation. Verify application telemetry is working.

**How would you handle long-lived sockets during rollback?**

Stop new assignments to the bad version, drain existing streams with a deadline and let authorized clients reconnect using their saved position.
