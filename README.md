# Backend Engineering

[Open the interactive course](https://anant23452.github.io/Backend-Engineering/)

Open **index.html** in a browser. The complete course runs offline without dependencies.

| Module | Lessons | First lesson |
| --- | ---: | --- |
| Performance optimization | 7 | [Profiling and tracing](index.html#m1-l1) |
| Scalability and infrastructure | 6 | [Statelessness](index.html#m2-l1) |
| Concurrency and reliability | 11 | [Concurrency](index.html#m3-l1) |
| Distributed systems and resilience | 14 | [Consistency](index.html#m4-l1) |

All 38 chapters include inline examples and practice. The three new Module 4 lessons follow one DevTinder chat message through storage, delivery, overload and recovery. Open any topic for its explanations, diagrams, simulations and lab. Choose Questions to test yourself. The overview includes the skills flowchart and the revision deck.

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
