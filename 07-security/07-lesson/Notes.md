# TLS and certificate management

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l7) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l7)

Alice can read DevTinder history, yet reconnecting to live chat fails intermittently. There is no matching request in the Node logs. Yesterday the platform team renewed the certificate. How can both the renewal report and Alice’s failure be real?

- 1. Which process speaks first?
- 2. What the certificate contributes
- 3. Why time, trust and name are independent
- 4. Termination creates a second decision
- 5. A persistent socket can hide a rollout problem
- 6. Why only some users report it
- 7. Keep validation inside the TLS stack
- 8. Aggregate per listener
- 9. Plan a renewal window
- 10. Stage, deploy and verify
- 11. Debug an intermittent incident
- 12. Explain the protection boundary
- 13. Decide which listener needs attention
- 14. Prove recovery

## PairDesk 31 · Check the gateway fleet

Each fictional gateway reports trusted, nameOK and validNow as booleans from a TLS client, plus daysLeft as an integer. Return block when any check is missing or false, or daysLeft is missing, noninteger or negative. Otherwise return renew for 14 days or less and ready above 14. Zero means under one full day.

Check hard failures before looking at the warning threshold.

Use your platform’s TLS validator. Inspect the certificate served by every region using the expected server name. Track expiry separately from handshake failures.

## Interview questions

**Why might renewed chat work for Alice but fail for Bob?**

They may hit different listeners, use different trust stores or differ in whether they opened a new connection.

**How would you monitor the rollout?**

Check every expected listener with its intended hostname, monitor remaining validity and split errors by transport and HTTP stage.

**Does mutual TLS replace user login?**

It can authenticate workloads. The application still needs a trusted user and a resource policy.

**Why are debug logs part of this review?**

A service sees plaintext after termination. Logging it can expose the data outside the protected connection.

**What makes a renewal plan credible?**

Inventory, automation, a verified canary, a recovery window and evidence from new connections after rollout.
