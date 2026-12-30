# Synchronous and asynchronous service communication

[Open the full interactive lesson](https://anant23452.github.io/Backend-Engineering/#m4-l3)

Alice sends “Are you free for an interview?” to Bob in DevTinder. The message appears in MongoDB almost immediately. The push provider takes two seconds. Should the Send button keep spinning for those two seconds?

The answer depends on what a successful send promises Alice. Work through this chapter with two windows in mind. In one, Alice has just pressed Send. In the other, Bob’s phone is offline. By the end you will be able to explain what each window should display after a server restart.

## Lesson guide

- Part A — Follow the request
- Part B — Separate acceptance from completion
- Part C — Failure between two successful operations
- Part D — Operate the system under load
- Part E — Hands-on recovery exercise

## Local lab

Run these commands from the lesson’s code folder. Use Node.js 22 or later.

Use a fresh folder for each run. The file devtinder-lab.json keeps state between processes. Run the commands one at a time.

```sh
node jobs.mjs send
node jobs.mjs send
CRASH=1 node jobs.mjs work
node jobs.mjs status
node jobs.mjs work
node jobs.mjs status
```

The intentional crash exits with code 1. Expect one message and one inbox entry. The number of pending jobs drops from one to zero during recovery. Windows users can set $env:CRASH to "1" and remove it with Remove-Item Env:CRASH before recovery.

## Previous practice scenario

Respond now or after processing?

A video export takes seconds. Waiting for it in a single HTTP request risks a timeout and duplicate submissions.

A synchronous contract returns the completed result. An asynchronous contract can persist a job, return 202 and a job ID, then expose status through polling or notifications. Internal non-blocking code can serve either contract.



Persist acceptance before confirming it. Include failed, pending and completed states. Use a request key to make retries safe. Track completion time separately from acceptance time.

Respond within 50 ms for a two-second job.

Durable acceptance takes 30 ms. Processing begins immediately after acceptance.

Work (ms) = 2000 and Respond on acceptance = 1. Persist acceptance before confirming it. Include failed, pending and completed states. Use a request key to make retries safe. Track completion time separately from acceptance time.

Does 202 mean the job succeeded?

It means processing was accepted. The client still needs the final status.

How would you test this in a controlled experiment?

Respond within 50 ms for a two-second job. Durable acceptance takes 30 ms. Processing begins immediately after acceptance. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.
