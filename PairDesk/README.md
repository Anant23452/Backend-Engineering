# PairDesk

[Practice on the website](https://anant23452.github.io/Backend-Engineering/#studio) with fictional JSON, in-page checks, a replayable room and no local setup. The material below is optional for contributors.

Tickets 25–36 simulate access and policy decisions using fictional data. Keep real credentials, tokens and private records out of the exercises. No cloud service is contacted.

Tickets 37–48 cover architecture decisions, message delivery, discovery, projection updates, replay, traffic routing and incident response. [Open the incident simulator](https://anant23452.github.io/Backend-Engineering/#practice-m8-l12). The simulations model fictional services in memory. No cluster or provider is required.

Tickets 16–48 use the same pure decision functions in a local Node handler and browser exercises. The test suite makes real loopback HTTP requests to POST /practice/16 through /practice/48 with the demo header X-Demo-User set to 1 and application/json fixtures from fixtures.json. Responses envelope the decision as result. These routes model service logic. They do not host external providers or native gRPC infrastructure.

A local backend workshop for a developer mentoring inbox, with HTTP, SQLite, live events, TCP and UDP. Use **Node.js 24**. There are no packages to install. All participants are fictional. Keep this on loopback. The user selector is a fixture and the project has no real login.

## Run the working service first

Open the PairDesk folder in VS Code. Open a terminal there.

```sh
node --version
node lab.cjs test
node lab.cjs serve
```

Leave the server running. Open http://127.0.0.1:4177 twice. Choose Alice and Bob in different tabs. Send one message, press Retry last send and then change the text and choose Reuse key with draft. Expect 201, 200 and 409. Bob sees one new message. Carol has left room 7 and should receive 403. Press Ctrl+C in the terminal to stop the service. If the port is busy, set the same PORT environment variable in both terminals.

In another terminal in PairDesk, run the probe. It adds one fictional message per run.

```sh
node lab.cjs probe
```

## Implement a ticket

[Read the 48 tickets](TICKETS.md). Try ticket 02 for a real request retry.

```sh
node lab.cjs start 02
node lab.cjs check 02
```

For a new ticket, choose one starting point. Use `node lab.cjs start 02` to debug the seeded mistake. To implement from scratch, run `node lab.cjs blank 02` before starting the ticket. It creates just the function signature and a placeholder. Read the matching case in `checks.cjs` and the schema in `database.cjs`. Both modes preserve existing work.

The first check should fail. Open `work/02.cjs`. Add a breakpoint at the condition after the row lookup, then debug with a JavaScript Debug Terminal in VS Code. Run the same check. The changed request must conflict. Fix the code, run the check again, add a second case to checks.cjs and explain the invariant before looking at `src/02.cjs`. Starting an existing ticket keeps your edits.

```sh
node lab.cjs demo 02
node lab.cjs serve 02
```

The demo uses the reference code and prints a trace. The serve command substitutes just your ticket in an otherwise working API. It uses a separate practice database for that ticket. Stop the earlier server first. Restart after saving changes. Serving a previous trial can reuse its existing data and indexes. The automated checks always use fresh fixtures.

| Command | Effect |
| --- | --- |
| node lab.cjs test | Run the complete reference suite |
| node lab.cjs start NN | Copy one intentionally broken starter into work if absent |
| node lab.cjs blank NN | Create the signature in work for a new implementation |
| node lab.cjs check NN | Run the same checks against your own file |
| node lab.cjs demo NN | Trace the reference solution on disposable data |
| node lab.cjs serve NN | Use your version of 01, 02, 03, 04, 05, 07, 08, 13, 15 or 16–48 on loopback |
| node lab.cjs report | Recheck attempted files, write work/results.json and return nonzero if anything fails |

06, 09, 10, 11, 12 and 14 are standalone engineering drills. Use check or demo. Node.js may print an experimental SQLite warning depending on its version. The WAL exercise deliberately exits a child with status 73. All checks use temporary folders, and close local sockets and databases. Do not run crash.cjs by hand. Only run code you have reviewed.

## Write a regression test

For ticket 02, a faulty service might report a conflict while still modifying the original message. Find the `if(i===2)` block in checks.cjs. Add this inside the block after the existing assertions.

```js
const changedAgain = send(1, 'K', 'Hi!')
assert.equal(changedAgain.conflict, true)
const saved = db.prepare(`
  SELECT id, body FROM messages
  WHERE room=? AND sender=? AND send_key=?
`).get(7, 1, 'K')
assert.equal(saved.id, first.row.id)
assert.equal(saved.body, 'Hi')
```

Run `node lab.cjs check 02`. Inspect the return value and stored data separately. The SELECT binds the full identity. The two final assertions catch either replacing the row or editing it in place. Prove the test can fail by temporarily expecting Hi! in the last assertion, then restore Hi. Now test whether Alice can safely reuse K in room 9.

## Read one request

1. `console.html` opens a stream of notifications and submits JSON. It renders text as text. The page is served by Node, separate from the course HTML.
2. `server.cjs` parses and limits requests, resolves the fictional viewer and chooses a handler.
3. `database.cjs` creates the fixture and coordinates write, permission, preview and commit. Numbered modules in `src/` own small decisions.
4. `server.cjs` publishes an invalidation only after a successful new commit. Clients re-read recent history. The demonstration covers the latest 20 on reconnect. It does not guarantee a durable event stream.
5. `checks.cjs` proves the selected behaviors on throwaway data, including a real loopback HTTP exchange and sibling TCP and UDP drills.

## Practice with an AI reviewer

Write your own prediction before using AI. Ask for one counterexample or a failing test. Keep the actual code change yours. Compare any suggestion against the tests. Give the reviewer only a minimal fictional fixture, the relevant function and sanitized output. Never share a database, access tokens or personal messages. Close the suggestion and explain the fix unaided.

## Turn work into a GitHub portfolio

Keep a branch per change. First make your work file pass. To contribute a distinct feature, extend a test in checks.cjs and implement the behavior in the matching src file on your branch. Good examples are a new after-ID catch-up endpoint, a verified repair report and a recoverable notification outbox. The work directory is ignored on purpose. Your Git diff should contain the code and tests you actually changed.

```sh
git switch -c feature/history-catch-up
node lab.cjs test
git status --short
git diff
```

Save a reviewed report as an ordinary Markdown file in your repository. Include the failing input, expected and observed behavior, fix, passing evidence, trade-off and a short demo. Stage specific source files, tests and the reviewed report. Do not publish work databases or private notes. Clearly distinguish the provided scaffold from your own changes.

## Operational limits

The teaching server binds to 127.0.0.1, uses plain HTTP and trusts selectable demo IDs. SQLite work is synchronous on one Node process. Replica application and routing are controlled models. The checkpoint exercise tests a process exit, not a power failure. The recovery exercise uses a real independent SQLite backup against fictional data. A public service needs real identity, authorization, transport protection, monitoring, load and failure testing, reliable event handling and an operations plan. GitHub Pages serves the course only.
