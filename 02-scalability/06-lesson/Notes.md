# Serverless computing

Cold starts and burst limits

A serverless webhook is fast during a busy afternoon and slow after an idle night. A fresh execution environment may need to load code and initialize clients.

The provider manages instances. Warm environments may reuse clients, but memory can disappear. Keep durable state external. Size concurrency around downstream capacity and make repeated event delivery safe.



Measure cold and warm percentiles separately. Reserve concurrency or keep capacity warm only after comparing cost. Several new environments opening database pools can overwhelm the backend.

Keep nearest-rank p95 at 40 ms with 400 ms startup.

100 invocations, 40 ms warm time and no queue. Cold invocations pay startup once.

Cold starts per 100 = 5 and Startup cost (ms) = 400. Measure cold and warm percentiles separately. Reserve concurrency or keep capacity warm only after comparing cost. Several new environments opening database pools can overwhelm the backend.

Is local memory a reliable session store?

The next invocation may run in a different environment. Local memory is useful for replaceable cached resources.

How would you test this in a controlled experiment?

Keep nearest-rank p95 at 40 ms with 400 ms startup. 100 invocations, 40 ms warm time and no queue. Cold invocations pay startup once. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html