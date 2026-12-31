# CORS, CSRF and XSS

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l8) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l8)

DevTinder’s React screen reports a network error while Express shows a successful request. A tester also reports that message text affects the page layout. These symptoms involve three different browser boundaries. Follow each one before changing server configuration.

- 1. Origin begins with the address
- 2. The same-origin policy and CORS
- 3. Follow the preflight
- 4. Why the cookie needs another check
- 5. Connect a request to the session
- 6. Organize middleware by responsibility
- 7. Cross-site scripting in a message view
- 8. Use the right rendering context
- 9. Trace two delivery paths
- 10. Isolate the failed step
- 11. Explain the latency
- 12. Keep test evidence narrow
- 13. Fix the private update
- 14. Rehearse the incident

## PairDesk 32 · Guard a cookie-backed update

For this private browser-only POST, return 401 when sessionOK is not true. Otherwise require origin to be exactly https://app.example.test and csrfOK to be true, or return 403. Finally require member to be true for 204, else 403. Flags are trusted middleware results.

A known origin does not replace a validated request token. Keep membership independent.

Restrict credentialed reads to approved origins, require a CSRF defense on cookie-based changes, then authorize the room. Render message bodies as text.

## Interview questions

**How do you diagnose a CORS error after login?**

Compare the exact origin and credential settings, inspect preflight and actual response headers and check cookie eligibility separately.

**Can same-site apps be cross-origin?**

Yes. Sibling hosts or different ports can have different origins even when site rules group them together.

**Why include an origin check and CSRF proof?**

One restricts the browser source while the other ties the request to session-specific evidence. This private route requires both.

**How would you verify a chat rendering fix?**

Use harmless punctuation in live events, history and previews. Verify literal text and the expected DOM structure.

**Can a command-line client rely on CORS for authorization?**

No. The server must authenticate every protected operation and enforce permissions independently of browser behavior.
