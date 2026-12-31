# OAuth 2.0 and OpenID Connect

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l4) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l4)

Newbert wants to let a student sign in and optionally import a list of repositories. Those buttons sound similar. One establishes who is at the keyboard. The other asks a provider for permission to read data. Combining them carelessly can request excessive access and make account recovery confusing.

- 1. What OAuth delegates
- 2. What OpenID Connect adds
- 3. Plan the product boundary
- 4. Create a pending transaction
- 5. Understand state, nonce and PKCE
- 6. Complete the callback once
- 7. Keep protocol code inside a library
- 8. Preserve account identity
- 9. Protect the return destination
- 10. Diagnose a callback loop
- 11. Handle refusal and unavailable providers
- 12. Keep scopes narrow
- 13. Build a callback test matrix
- 14. Explain the three boundaries

## PairDesk 28 · Finish the right login

An OIDC library reports verified and nonceOK. The server has already checked that the transaction belongs to this browser. Return reject for used transactions, missing or mismatched state, failed verification or a failed nonce check. Otherwise return establish. State values are strings.

Check the pending transaction before accepting the library result. A match against an empty expected value is meaningless.

Use a supported OIDC client for the code exchange and token validation. Atomically consume each correlated transaction once. Establish a fresh local session only after success.

## Interview questions

**Why distinguish ID and access tokens?**

An ID token carries an assertion for the client. An access token authorizes an intended resource server under a scope.

**How do you handle multiple tabs?**

Keep separate expiring attempts bound to the initiating browser. Atomically claim only the matching attempt.

**Where should the verifier live in this design?**

With the server-side transaction. The client library uses it during code exchange.

**Why might a provider login still end in a denial?**

The local account may be disabled or not enrolled. Provider identity and local eligibility are independent.

**How do you debug a redirect mismatch?**

Compare the exact public callback with the registered value and proxy configuration. Record only sanitized diagnostic metadata.
