# Mutex and semaphore

One owner or several permits?

Only one task should edit a shared file, while a provider permits up to three simultaneous uploads. These constraints need different access rules.

A mutex gives exclusive ownership to a critical section. A counting semaphore grants a limited number of permits. Waiting tasks resume when a permit returns. Release acquired resources in finally even on error.



Keep lock scope short and avoid holding unrelated locks during slow I/O. Limiting simultaneous work does not enforce a per-minute quota. Coordinate across processes if the limit is global.

Complete 12 uploads in 400 ms without exceeding the provider limit.

100 ms per upload. Provider allows three concurrent jobs.

Uploads = 12 and Permits = 3. Keep lock scope short and avoid holding unrelated locks during slow I/O. Limiting simultaneous work does not enforce a per-minute quota. Coordinate across processes if the limit is global.

When is a mutex too restrictive?

Independent work with several available resources can safely use multiple permits. Serialization wastes that capacity.

How would you test this in a controlled experiment?

Complete 12 uploads in 400 ms without exceeding the provider limit. 100 ms per upload. Provider allows three concurrent jobs. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.postgresql.org/docs/current/explicit-locking.html