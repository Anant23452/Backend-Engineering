# Backend Engineering

[Open the interactive course](https://anant23452.github.io/Backend-Engineering/)

Open **index.html** in a browser. The complete course runs offline without a network connection.

| Module | Lessons | First lesson |
| --- | ---: | --- |
| Performance optimization | 7 | [Profiling and tracing](index.html#m1-l1) |
| Scalability and infrastructure | 6 | [Statelessness](index.html#m2-l1) |
| Concurrency and reliability | 11 | [Concurrency](index.html#m3-l1) |
| Distributed systems and resilience | 14 | [Consistency](index.html#m4-l1) |
| Database engineering | 12 | [SQL vs. NoSQL](index.html#m5-l1) |
| API design and communication | 12 | [HTTP and HTTPS](index.html#m6-l1) |
| Backend security | 12 | [Authentication vs. authorization](index.html#m7-l1) |
| Microservices & Architecture | 12 | [Monolithic architecture](index.html#m8-l1) |

## Practice in the browser

[Start PairDesk](https://anant23452.github.io/Backend-Engineering/#practice-m8-l1). Choose Practice to the left of Lesson in any of the 86 chapters. Change the dummy input, fix the JavaScript and run the built-in cases. Your progress stays in this browser. No downloads, accounts or setup are required.

## Optional Node.js implementation

[Open the workshop](https://anant23452.github.io/Backend-Engineering/#studio) or read [PairDesk](PairDesk/README.md). Use Node.js 24. The course and SQL playground work offline. The local HTTP and socket tests run in Node on your own machine. GitHub Pages hosts only static files.

```sh
cd PairDesk
node lab.cjs test
node lab.cjs serve
```

The workshop includes [48 checked exercises](PairDesk/TICKETS.md) and [38 earlier assignments](FIELDWORK.md). Use the revision export to back up your notes, drafts and imported local check results. Keep backups private.

## Microservices & Architecture

Follow one DevTinder chat from a single Node.js deployment to a distributed system. Each chapter has three interactive diagrams, two simulations, a numerical lab, runnable PairDesk code and an interview review. In the [incident simulator](https://anant23452.github.io/Backend-Engineering/#practice-m8-l12) you can interrupt a worker, recover a queue and explain what Alice and Bob see. [Instructor references](08-architecture/REFERENCES.md)

1. [Monolithic architecture](https://anant23452.github.io/Backend-Engineering/#m8-l1) — Follow a chat send through one Node.js application and fix an acknowledgement that arrives before commit.
2. [Modular monolith](https://anant23452.github.io/Backend-Engineering/#m8-l2) — Separate Connections, Chat and Notifications behind small interfaces while shipping one application.
3. [Microservices architecture](https://anant23452.github.io/Backend-Engineering/#m8-l3) — Extract notification delivery, keep one writer for chat and recover when a worker receives an event twice.
4. [Service discovery](https://anant23452.github.io/Backend-Engineering/#m8-l4) — Replace fixed worker addresses with a stable service name and route around starting or draining replicas.
5. [Inter-service communication](https://anant23452.github.io/Backend-Engineering/#m8-l5) — Decide which calls must finish before a chat response and which work can safely continue later.
6. [Clean Architecture](https://anant23452.github.io/Backend-Engineering/#m8-l6) — Move SendMessage out of Express so HTTP, Socket.IO and tests use the same policy.
7. [Layered and hexagonal architecture](https://anant23452.github.io/Backend-Engineering/#m8-l7) — Replace a storage adapter without changing the inbox contract or giving a socket its own business rules.
8. [Domain-Driven Design (DDD)](https://anant23452.github.io/Backend-Engineering/#m8-l8) — Model the invitation lifecycle and separate what a connection means to matching, chat and notifications.
9. [CQRS pattern](https://anant23452.github.io/Backend-Engineering/#m8-l9) — Separate message writes from inbox reads, measure projection lag and repair an out-of-order update.
10. [Event sourcing](https://anant23452.github.io/Backend-Engineering/#m8-l10) — Rebuild an invitation from recorded facts, reject an invalid stream and keep side effects out of replay.
11. [Service mesh](https://anant23452.github.io/Backend-Engineering/#m8-l11) — Canary a preferences service, compare per-version errors and remove duplicate retry layers.
12. [Microservices observability and failure handling](https://anant23452.github.io/Backend-Engineering/#m8-l12) — Diagnose a fast chat API with delayed delivery, recover the worker and prove that Bob received each message once.

## Backend Security

Trace a private DevTinder chat through identity, permissions, storage and delivery. Use fictional data only. Each lesson includes three flowcharts, a request simulation, a decision simulator, a numerical lab, an editable PairDesk assignment, ten quiz questions and five interview questions. [Instructor references](07-security/REFERENCES.md)

1. [Authentication vs. authorization](https://anant23452.github.io/Backend-Engineering/#m7-l1) — Decide who opened a chat, who may read it and what changes when a connection is revoked.
2. [Sessions, cookies and JWT](https://anant23452.github.io/Backend-Engineering/#m7-l2) — Trace a browser login through two workers and diagnose a session that survives logout.
3. [Access tokens and refresh tokens](https://anant23452.github.io/Backend-Engineering/#m7-l3) — Recover from an expired request while preventing parallel refreshes from corrupting a session.
4. [OAuth 2.0 and OpenID Connect](https://anant23452.github.io/Backend-Engineering/#m7-l4) — Follow a provider callback, validate the login transaction and link the right local account.
5. [RBAC and ABAC](https://anant23452.github.io/Backend-Engineering/#m7-l5) — Combine roles, room relationships and account boundaries in one explainable policy.
6. [Hashing, encryption and digital signatures](https://anant23452.github.io/Backend-Engineering/#m7-l6) — Choose the right protection for a password, a private export and a signed release.
7. [TLS and certificate management](https://anant23452.github.io/Backend-Engineering/#m7-l7) — Locate the hop that lost trust and plan a certificate renewal across three chat gateways.
8. [CORS, CSRF and XSS](https://anant23452.github.io/Backend-Engineering/#m7-l8) — Separate browser read permission, intent on a cookie-backed write and safe rendering of a chat message.
9. [SQL and NoSQL injection](https://anant23452.github.io/Backend-Engineering/#m7-l9) — Build a fixed query from validated inputs and prove it stays inside the current user’s room.
10. [SSRF and broken access control](https://anant23452.github.io/Backend-Engineering/#m7-l10) — Authorize a private attachment and restrict where the backend can retrieve its preview.
11. [Secrets management and IAM](https://anant23452.github.io/Backend-Engineering/#m7-l11) — Give the notification worker one job, limit its permissions and rotate a dependency without losing events.
12. [OWASP vulnerabilities and secure API design](https://anant23452.github.io/Backend-Engineering/#m7-l12) — Review a private chat export from request to delivery and decide whether it is ready to release.

## API Design and Communication

1. [HTTP and HTTPS internals](https://anant23452.github.io/Backend-Engineering/#m6-l1) — Follow a multilingual response through a proxy and debug the length of its encoded body.
2. [TCP, UDP and QUIC](https://anant23452.github.io/Backend-Engineering/#m6-l2) — Read split UTF-8 frames correctly and distinguish transport delivery from a database acknowledgement.
3. [REST API design principles](https://anant23452.github.io/Backend-Engineering/#m6-l3) — Design a retry-safe create, follow Location and distinguish a duplicate from a conflict.

4. [GraphQL](https://anant23452.github.io/Backend-Engineering/#m6-l4) — Serve the fields a screen asks for, batch author lookups and keep private rooms private.
5. [gRPC and Protocol Buffers](https://anant23452.github.io/Backend-Engineering/#m6-l5) — Trace a typed service call, protect field numbers and propagate a shrinking deadline.
6. [WebSockets, SSE and long polling](https://anant23452.github.io/Backend-Engineering/#m6-l6) — Disconnect Bob, send messages and rebuild one ordered chat history on reconnect.
7. [API versioning](https://anant23452.github.io/Backend-Engineering/#m6-l7) — Serve two mobile app versions from one write path and rehearse a reversible migration.
8. [API gateway](https://anant23452.github.io/Backend-Engineering/#m6-l8) — Route requests by method and path, isolate failures and protect the response budget.
9. [Request validation and error handling](https://anant23452.github.io/Backend-Engineering/#m6-l9) — Turn bad inputs into stable, actionable errors and preserve a safe retry path.
10. [API contracts and documentation](https://anant23452.github.io/Backend-Engineering/#m6-l10) — Turn an inbox promise into an OpenAPI operation, then catch a response that breaks an old client.
11. [Webhooks and reliable delivery](https://anant23452.github.io/Backend-Engineering/#m6-l11) — Process a duplicate payment event once and recover when the acknowledgement disappears.
12. [API testing and contract testing](https://anant23452.github.io/Backend-Engineering/#m6-l12) — Catch a broken provider, reproduce a retry and prove one durable write and one visible event.

## Database Engineering

The 12 lessons pair a DevTinder case with an editable SQLite lab, a model, a numerical challenge, Node.js code and interview questions. The SQL editor uses sql.js 1.14.1 embedded in the HTML and runs in a local worker in modern browsers. Each run starts with new sample data. PostgreSQL, MongoDB and distributed storage examples are explained separately. Node examples for Module 5 use Node.js 24. See [the license](05-database/SQL-JS-LICENSE.txt).

1. [SQL vs. NoSQL](https://anant23452.github.io/Backend-Engineering/#m5-l1) — Choose storage for a chat message, a profile and a connection using the queries they must support.
2. [Schema design and data modeling](https://anant23452.github.io/Backend-Engineering/#m5-l2) — Design rooms, messages and retry keys so a reconnect cannot duplicate a send.
3. [Normalization and denormalization](https://anant23452.github.io/Backend-Engineering/#m5-l3) — Fix conflicting profile names and maintain a fast, repairable inbox preview.
4. [Relationships and referential integrity](https://anant23452.github.io/Backend-Engineering/#m5-l4) — Enforce membership, prevent orphan messages and test deletion policies.
5. [B-trees, B+ trees and LSM trees](https://anant23452.github.io/Backend-Engineering/#m5-l5) — Trace one key through pages, sorted runs, tombstones and compaction.
6. [Query execution plans and optimization](https://anant23452.github.io/Backend-Engineering/#m5-l6) — Read a plan, remove a sort and measure what the database actually visits.
7. [Offset vs. cursor pagination](https://anant23452.github.io/Backend-Engineering/#m5-l7) — Page through a changing chat without losing messages that share a timestamp.
8. [Write-ahead logging (WAL)](https://anant23452.github.io/Backend-Engineering/#m5-l8) — Crash a server between a durable commit and a page write, then replay the log.
9. [Database replication internals](https://anant23452.github.io/Backend-Engineering/#m5-l9) — Follow a committed write to a standby and handle a stale read after Send.
10. [Consistent hashing and partitioning](https://anant23452.github.io/Backend-Engineering/#m5-l10) — Route rooms to shards, move ownership and measure the effect of a hot room.
11. [Database migrations and schema evolution](https://anant23452.github.io/Backend-Engineering/#m5-l11) — Roll out a new message field while old and new Node.js workers overlap.
12. [Backups, recovery and disaster recovery](https://anant23452.github.io/Backend-Engineering/#m5-l12) — Restore a damaged chat database, prove what survived and measure downtime.

## Earlier case studies

All 86 available chapters include inline examples and practice. Three Module 4 lessons follow one DevTinder chat message through storage, delivery, overload and recovery. Open any topic for its explanations, diagrams, simulations and lab. Choose Questions to test yourself. The overview includes the skills flowchart and the revision deck.

- [Service communication](https://anant23452.github.io/Backend-Engineering/#m4-l3) follows a message and notification job through a simulated worker crash. Try [jobs.mjs](04-distributed/03-lesson/code/jobs.mjs).
- [Rate limiting and throttling](https://anant23452.github.io/Backend-Engineering/#m4-l8) compares calendar windows, rolling logs and token buckets. Try the [two-client Redis lab](04-distributed/08-lesson/Notes.md).
- [Timeouts, retries and exponential backoff](https://anant23452.github.io/Backend-Engineering/#m4-l9) models lost acknowledgements, jitter and deadlines. Run the [local HTTP experiments](04-distributed/09-lesson/Notes.md).
- [Distributed locks](https://anant23452.github.io/Backend-Engineering/#m3-l11) covers leases, token-checked release, fencing, Redlock and the Node.js implementation.
- [CAP and PACELC](https://anant23452.github.io/Backend-Engineering/#m4-l2) lets you partition the network, acknowledge an edit, and compare reads from the isolated server.
- [Revision and progress backup](https://anant23452.github.io/Backend-Engineering/#review) supports a second pass and JSON export and restore.

Simulations use illustrative data. The browser benchmark measures your device. The inline course works offline. The optional local service exercises require the software listed in the lesson. The folder notes are short reminders. Read the complete lessons in index.html.

## Redis lease demo

With Node.js 22 and a local test Redis instance on port 6379, run the included example from the repository root.

```sh
cd 03-concurrency/11-lesson/code/lease-demo
npm install
node demo.js
```

The demo uses two callers on a single client. It checks that the second caller has to wait, renews the first lease and releases it with an atomic token comparison. It does not implement fencing or Redlock.

Use Revision to export progress before moving from a local file to a different browser or hosted page. Restore the JSON backup there. Record only non-sensitive information in notes. Progress stays in browser storage. Backups are private and should stay out of Git.
