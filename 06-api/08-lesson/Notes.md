# API gateway

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l8) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l8)

Your Newbert frontend once called one Node process behind Nginx. Later, the profile service, mentor search and project analysis each scale separately. If every client has to track every address and implement quota handling, adding one service forces a coordinated frontend release. A gateway gives callers a stable entry point.

- 1. Reverse proxy, balancer and gateway
- 2. Define a route precisely
- 3. Observe a prefix rewrite
- 4. Authenticate once and authorize the object
- 5. Decide what consumes a credit
- 6. Separate gateway and service errors
- 7. Aggregate two calls
- 8. Enforce an actual timeout
- 9. Avoid a retry multiplier
- 10. Support long-lived responses
- 11. Keep policy changes reversible
- 12. Make the gateway replaceable
- 13. Investigate a new 404
- 14. Defend the boundary

## PairDesk 20 · Route a room request

Given a normalized path and method, accept only GET or POST on /rooms/{positive decimal ID}/messages. Return 404 for unknown paths, 405 for unsupported methods, 401 for missing identity, 429 for depleted quota and 200 for forwarding, in that order.

Match the entire path, then check the method. Compare a logged-out user with an authenticated user who has zero credits.

Forward to a fixed upstream and replace untrusted identity headers with verified context. The room service must still check membership.

## Interview questions

**Why can the edge forward a request that the app denies?**

Identity and quota can be valid while room membership has expired. Enforce the latter near storage.

**How do you investigate 502 versus 504?**

For 502 inspect the upstream connection and response validity. For 504 compare elapsed time, queueing and configured deadlines.

**How should quotas work with three gateways?**

Use coordinated accounting for a hard global cap or document the bounded overshoot of independent budgets.

**Why does changing a prefix matter?**

The proxy may replace part of the URI. Compare the actual path reaching the backend with its route registration.

**What should stay outside routing configuration?**

Business rules such as who owns a message and how an accepted connection changes. Keep these with the domain and its tests.
