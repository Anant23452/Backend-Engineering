# CAP and PACELC theorems

A network link breaks

Two regions cannot communicate. A seat is available in both copies. Each side receives a booking for the last seat.

During a partition CAP prevents guaranteeing both linearizable behavior and a successful response to every valid request at a functioning node. A quorum design may refuse minority writes. Accepting writes on both sides can require reconciliation.



PACELC asks about latency and consistency even without a partition. Cross-region coordination costs time. Reservations may need one authority while likes can merge. Define the invariant before choosing.

Prevent overselling with five isolated writers.

One authoritative booking wins. Each isolated writer otherwise accepts one stale copy of the same seat.

Isolated bookings = 5 and Require authority = 1. PACELC asks about latency and consistency even without a partition. Cross-region coordination costs time. Reservations may need one authority while likes can merge. Define the invariant before choosing.

Why can an available design still need conflict handling?

Successful independent writes during a split may disagree. The merge rule determines what survives.

How would you test this in a controlled experiment?

Prevent overselling with five isolated writers. One authoritative booking wins. Each isolated writer otherwise accepts one stale copy of the same seat. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.allthingsdistributed.com/2008/12/eventually_consistent.html