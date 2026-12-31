# Sessions, cookies and JWT

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l2) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l2)

Alice logs in to DevTinder. The first profile request works, the second asks her to sign in again, and the third succeeds. There are two Node workers behind Nginx. Before changing the cookie settings, separate three things people often call a session.

- 1. A session records continuity
- 2. A cookie transports a value
- 3. A JWT represents claims
- 4. Read one cookie line
- 5. Understand SameSite and origin
- 6. Set a cookie after authentication
- 7. Draw the two clocks
- 8. Implement logout end to end
- 9. Validate a signed JWT at the boundary
- 10. Diagnose a login that comes and goes
- 11. Handle a store outage
- 12. Consider state cost
- 13. Apply it to Socket.IO
- 14. Rehearse an incident

## PairDesk 26 · Check both session clocks

A server record has absoluteEnd and idleEnd in seconds on the same clock as now. Return active only when revoked is false and now precedes both limits. Otherwise return login. Times in this exercise are finite nonnegative integers.

Draw two vertical lines for the deadlines. Equality with either means the session has expired.

Validate server state on each protected operation. Extend an idle deadline only for permitted activity and keep the original absolute limit.

## Interview questions

**Are cookies and JWT alternatives?**

A cookie is a transport mechanism. A JWT represents claims. A cookie can carry a token or an opaque reference.

**Why does a user appear logged out on every other request?**

Different workers may have different local stores. Correlate the store result and worker identity for the same flow.

**When is a shared session attractive?**

When the service needs direct revocation and already operates a reliable shared state store.

**How do you test idle and absolute expiry?**

Use a controlled clock. Test just before, at and after both deadlines, then verify that activity cannot revive an expired session.

**Does deleting a cookie revoke every session?**

It only changes the browser’s copy within that scope. Revoke the intended server records and update long-lived connections.
