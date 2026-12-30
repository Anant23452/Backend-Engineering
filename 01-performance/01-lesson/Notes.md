MODULE 01　 /　 LESSON 01
Profiling vs. tracing

Your feed takes a full second to load. Is Node.js busy ranking profiles, or is it waiting for MongoDB?

GET /feed
1,000 ms · Over target
Client
Request
API
Waiting
Response
200 OK
Timer
Too slow

1/4　You open the feed. The browser asks for profiles.

▶︎ Play
Step →
Reset

The request returned HTTP 200, but it missed our example target of 500 ms. A single timer tells us how long the user waited. It gives us no breakdown of the work inside the API.

Quick revision

Latency is the time one operation takes. Throughput counts how many finish per second. If ten requests overlap and all finish in one second, each can take a second while throughput reaches ten per second.

A bottleneck limits performance. A slow query can dominate one request. A saturated CPU can limit the whole server. Those are different questions.

Start with a trace to locate the delay. If a step looks CPU-heavy, profile the code that runs during it.
01　 /　 REQUEST TRACING
Where did the second go?

A trace follows one request. Each timed operation is a span with a start, an end and an ID. A shared trace ID groups the spans. Parent IDs show which operation started each child.

In this model the API calls an authentication service, reads profiles, ranks them locally and sends JSON. Each step waits for the previous one.

Request waterfall
Full screen
Simulated timings · Target ≤ 500 ms
GET /feed
1000 ms
Auth
50 ms
MongoDB
800 ms
Ranking
120 ms
Send JSON
30 ms
500 ms over target · Longest step(s) — MongoDB (80% each)
Auth
MongoDB
Ranking
Send JSON
Optimize read
Slow ranking
Reset
Try a faster read

Reduce MongoDB from 800 to 100 ms. Total time falls from 1,000 to 300 ms. Ranking now takes 120 of those 300 ms. It became the largest step without getting any slower.

Scenario	Read	Rank	Total
Original	800 ms	120 ms	1,000 ms
Faster read	100 ms	120 ms	300 ms
Slow ranking	100 ms	700 ms	880 ms

Real spans can overlap. Two parallel calls of 80 and 120 ms that start together and must both finish add 120 ms to the critical path. Adding their durations would overcount the wait.

02　 /　 CPU PROFILING
Which function kept the CPU busy?

Suppose ranking takes 700 ms. A span measures elapsed time, including waits. To check what actually ran, a sampling profiler periodically records the call stack while you repeat the workload.

CPU samples
Illustrative · 100 active samples
rank()
5%
score()
60%
sort()
25%
JSON
10%
Self counts only the function running at the top of each sampled stack.
Self time
Inclusive time

Imagine rank() calls score() and sort(). In 60 samples the CPU is inside score, in 25 it is sorting, and in 5 it is executing rank itself. Rank appears in 90 stacks overall. The other 10 samples are in JSON encoding.

In a flame graph, each level represents a stack depth. Wider frames account for more samples. A wide parent can be cheap on its own. Inspect its children before rewriting it.

From evidence to a fix
Trace
700 ms
Profile
60% self
Change
Score once
Verify
Retest

1/4　The ranking span dominates this request.

▶︎ Play
Step →
Reset

Trace the slow request, profile the busy process, reduce repeated scoring and rerun the same workload. Check that the results still have the same order.

	Tracing	CPU profiling
Scope	One request across services	Sampled stacks over a time window
Evidence	Where elapsed time went	Where CPU work accumulated
Blind spot	Uninstrumented code	Reasons for remote waits
03　 /　 NODE.JS LAB
Measure waiting and computation

Save this as demo.cjs or use the bundled file in the lesson’s code folder. It runs with Node.js alone. The timer stands in for a database call and the loop creates CPU work.

demo.cjs
Copy code
const { performance } = require('node:perf_hooks')
const { setTimeout: wait } = require('node:timers/promises')

function rank() {
  let total = 0
  for (let i = 0; i < 5000000; i++) total += Math.sqrt(i)
  return total
}

async function run() {
  const start = performance.now()
  await wait(100) // stand-in for a remote read
  const ready = performance.now()
  const score = rank()
  const end = performance.now()
  console.table({
    waitMs: ready - start,
    rankMs: end - ready,
    totalMs: end - start,
    score
  })
}
run().catch(console.error)


From the folder containing the script, run node --cpu-prof demo.cjs. Node writes a .cpuprofile file on exit. Load it in Chrome DevTools’ Performance panel and look for rank in the Bottom-up view.

One run with Node.js 24.24 produced these rounded times. Your machine and background load will affect the result.

waitMs	rankMs	totalMs
101.3 ms	66.7 ms	167.9 ms

The timestamps measure wall time. During the timer wait, the event loop can run another callback. During the synchronous loop, callbacks on this thread must wait. A short run can contain many startup samples. Repeat the work to collect a clearer profile.

How this becomes a distributed trace

These local timers have no parent IDs. In a service, initialize OpenTelemetry before loading instrumented libraries. Start a request span, propagate trace context in outgoing HTTP headers and extract it downstream. Export the linked spans to a trace viewer.

04　 /　 INTERVIEW PRACTICE
Choose your next measurement

DevTinder. A message appears late. Time the path from send to acknowledgement. Record authorization, database write and broadcast separately. An acknowledgement after saving proves persistence only if the server sends it after a successful write. Measure recipient delivery separately.

Newbert. For a slow roadmap, trace repository fetches, model generation and validation. If five fetches overlap, inspect the last one to finish. If local validation runs hot, profile it with representative payloads.

Before changing production code

Compare slow and typical traces for the same route. Check connection pool wait and network time before blaming a query. Sample traces to manage cost, keep message bodies and tokens out of spans, and limit profiling to a controlled window.

Repeat with the same traffic and data. Compare throughput, errors and p95 latency, the time at or below which 95% of requests finish. Sampling can miss rare cases.

Interview check

1. One request is slow and CPU is low. What do you inspect first?

CPU profileRequest trace

2. Two parallel reads start together and take 200 and 350 ms. How long until both finish?

350 ms550 ms

3. Rank has 90% inclusive time and 5% self time. Where should you look next?

Rewrite rank immediatelyInspect its callees
Revision · Trace one request to find the slow step. Profile repeated work to find busy functions. Verify the fix under comparable load.
Reconstructed lesson based on the supplied outline and project examples. Timings are simulated except for the labeled Node.js run.

Further reading　 OpenTelemetry traces　 Node.js CPU profiles　 Chrome Performance

Previous
Mark complete
