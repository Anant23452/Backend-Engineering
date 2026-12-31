# Access tokens and refresh tokens

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l3) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l3)

Alice returns to DevTinder after lunch. The inbox, profile and notification panels all request data. Their access credential expired a minute ago. Three simultaneous requests now compete to renew one login. A user who did nothing wrong can suddenly be asked to sign in again.

- 1. Define the access token
- 2. Define the refresh token
- 3. Decide whether renewal makes sense
- 4. Follow one successful exchange
- 5. Why simultaneous refreshes cause trouble
- 6. Choose an appropriate client design
- 7. Coalesce per session
- 8. Keep the authority in one place
- 9. Practice the decision before writing an interceptor
- 10. Lose a response deliberately
- 11. Replay the original operation carefully
- 12. Design logout across services
- 13. Investigate a spike in sign-ins
- 14. Defend the trade-off

## PairDesk 27 · Route the next auth action

Given a validated client state, return use if the access token is still valid. If the refresh grant is absent or revoked return login when renewal is needed. Otherwise return wait if this session already has a renewal in progress, or renew if it does not. A disabled session always returns login.

Check disabled first, then access validity, then the refresh grant and in-flight flag.

Use one in-flight operation per session. Rotate refresh credentials atomically at the authorization server and cap the original request replay.

## Interview questions

**Are access tokens always JWTs?**

No. An authority can issue an opaque reference that a resource service validates through a trusted lookup.

**Why is a single-process promise map insufficient?**

Another process or browser context has its own map. Coordinate the grant at a shared authority.

**Can revoking refresh tokens instantly invalidate all JWTs?**

Existing access tokens can remain valid until expiration unless the resource server checks revocation or current session state.

**Why avoid renewing every 401?**

Some failures cannot be repaired by refreshing. Repeating them can create loops and overload the identity service.

**How would you test simultaneous renewal?**

Use two callers for one session and one for a different session. Assert one exchange per session and no cross-session result sharing.
