# Database consistency models

Yesterday’s profile after a save

A student edits a bio and refreshes against a lagging replica. Their old name appears even though the write succeeded.

Eventual consistency allows temporary disagreement before convergence when updates stop. Read-your-writes ensures the writer sees their own update. Causal consistency also preserves dependencies, such as showing a post before its reply.



Linearizability places operations in a single order respecting real-time precedence. Choose the weakest guarantee that preserves the feature. Route a session to an up-to-date replica or wait for a known version.

Find the earliest fresh read with 250 ms lag.

Version 2 commits at zero and reaches the reader after the selected lag.

Replica lag (ms) = 250 and Read after (ms) = 250. Linearizability places operations in a single order respecting real-time precedence. Choose the weakest guarantee that preserves the feature. Route a session to an up-to-date replica or wait for a known version.

Does read-your-writes protect every user?

It protects the writing session. Other readers can still observe an earlier version.

How would you test this in a controlled experiment?

Find the earliest fresh read with 250 ms lag. Version 2 commits at zero and reaches the reader after the selected lag. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/