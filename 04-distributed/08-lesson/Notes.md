# Rate limiting and throttling

Fair access to an expensive route

One student repeatedly requests AI plans. Other students wait and the provider quota disappears.

A token bucket stores up to a capacity and refills at a fixed rate. Each accepted request consumes a token. This allows short bursts while bounding sustained demand. A fixed window may allow two bursts near its boundary.



Select a stable authenticated identity and coordinate checks atomically across instances. Return 429 with useful retry guidance. Rate limits do not replace a concurrency bound on slow operations.

Admit ten of thirty requests and reject the rest.

A full bucket receives one simultaneous burst. No time passes for refill.

Burst requests = 30 and Bucket capacity = 10. Select a stable authenticated identity and coordinate checks atomically across instances. Return 429 with useful retry guidance. Rate limits do not replace a concurrency bound on slow operations.

How many tokens return after three seconds at two per second?

Six tokens up to the remaining capacity. Tokens above the cap are discarded.

How would you test this in a controlled experiment?

Admit ten of thirty requests and reject the rest. A full bucket receives one simultaneous burst. No time passes for refill. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429