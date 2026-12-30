# Synchronous and asynchronous service communication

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

https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202