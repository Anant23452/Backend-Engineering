# CDN

Serve assets close to the reader

A student in another region repeatedly fetches the same large public bundle. Every trip to the origin consumes bandwidth and adds network delay.

A CDN directs requests to edge locations. A fresh cache hit serves the stored representation. On a miss the edge contacts the origin. Cache keys and response headers decide which requests may safely share a response.



Use versioned asset URLs for long lifetimes. Keep private responses out of public caches. Test stale content after a deployment and check age and cache status at several locations.

Keep origin requests at ten or fewer with the original 200 ms penalty.

20 ms edge cost plus the origin penalty on misses. One origin fetch for each miss.

Hits per 100 = 90 and Origin penalty (ms) = 200. Use versioned asset URLs for long lifetimes. Keep private responses out of public caches. Test stale content after a deployment and check age and cache status at several locations.

Why change filenames on deploy?

A content version in the URL changes the cache key. Old pages can keep referencing their original assets.

How would you test this in a controlled experiment?

Keep origin requests at ten or fewer with the original 200 ms penalty. 20 ms edge cost plus the origin penalty on misses. One origin fetch for each miss. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching