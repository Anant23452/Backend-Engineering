# Utilization and queueing

Why delay rises before capacity runs out

A worker finishes 100 jobs per second on average. At 50 arrivals per second it feels responsive. At 95 the average queue can become long even though arrivals remain below capacity. Random bursts leave little idle time to drain the backlog.

Arrival rate λ counts incoming jobs per second. Service rate μ is the rate one continuously busy worker can sustain. Utilization ρ = λ / μ. For a stable single-server M/M/1 queue with independent Poisson arrivals, exponential service times and first-come service, mean time in system W = 1 / (μ − λ) seconds.

Service time averages 1 / μ. Subtract it from W to get mean queue wait. Little’s law gives average work in the system L = λW in steady state. At 95 arrivals and 100 capacity, W is 200 ms, service is 10 ms and the system holds 19 jobs on average, including the active job.

At or above capacity this infinite-buffer model has no finite steady-state mean. Real systems reject, shed load or time out. Deterministic arrivals, several workers and heavy-tailed jobs change the formula. Use observed queue age, tail latency and rejection rate when planning real capacity.

Keep demand at 90 jobs per second or higher. Meet a mean response budget of 40 ms with the smallest service rate available.

M/M/1 steady-state estimates. Infinity indicates an unstable queue. Change capacity and compare demand at 50, 90 and 100.

At 90 arrivals, capacity must exceed demand by at least 25 jobs per second. Set μ to 115. Then W is 40 ms and L is 3.6 jobs.

Why can two systems with equal utilization have different latency?

Their service rates, burst patterns and variability can differ. Utilization alone cannot specify a queue distribution.

What is the difference between queue length and work in the system?

Work in the system includes active service. The queue contains only waiting jobs. Multiply throughput by the corresponding average time for each population.

The model prints 20, 100 and 200 ms, then unstable. Compare with an observed worker by recording enqueue, start and finish timestamps. Explain why constant arrivals and fixed service times could produce much less waiting.

https://sre.google/sre-book/handling-overload/