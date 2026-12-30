# Distributed transactions and Saga pattern

Undo a partial checkout

Inventory is reserved and a payment is authorized. Shipping then fails. The services cannot rely on one shared database transaction.

A Saga coordinates local commits and compensating actions. An orchestrator can persist the current step and request a payment void followed by a stock release. Choreography distributes reactions through events.



Compensation is new business work. It can fail and needs idempotent retries and escalation. An already shipped order may require a return. Intermediate state can be visible.

Release all 12 reservations exactly once.

Shipping failed for all orders. Only inventory compensation is shown. Repeated releases are harmless.

Reservations = 12 and Successful releases = 12. Compensation is new business work. It can fail and needs idempotent retries and escalation. An already shipped order may require a return. Intermediate state can be visible.

Why store Saga progress?

After a crash the coordinator needs to know which local commits happened and which compensations remain.

How would you test this in a controlled experiment?

Release all 12 reservations exactly once. Shipping failed for all orders. Only inventory compensation is shown. Repeated releases are harmless. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://microservices.io/patterns/data/saga.html