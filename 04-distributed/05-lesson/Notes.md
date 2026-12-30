# RabbitMQ

A RabbitMQ worker stops mid-job

A message reaches a worker that crashes before saving. If it acknowledged at receipt, the broker no longer knows it needs another attempt.

A producer publishes to an exchange. Bindings route messages into queues. Consumers receive deliveries. Manual acknowledgements after durable processing allow unfinished deliveries to be requeued when the channel closes.



Publisher confirms describe broker acceptance. Check routing separately. Set prefetch to bound unacknowledged deliveries, use idempotent writes and isolate poison messages after finite retries.

Recover the ten unfinished items from 20 deliveries.

The worker processes half the batch and acknowledges completed items before disconnecting. Early mode acknowledges the entire batch first.

Delivered messages = 20 and Ack after processing = 1. Publisher confirms describe broker acceptance. Check routing separately. Set prefetch to bound unacknowledged deliveries, use idempotent writes and isolate poison messages after finite retries.

Can a late acknowledgement create duplicates?

A crash after commit but before acknowledgement can cause redelivery. Use a stable business identifier.

How would you test this in a controlled experiment?

Recover the ten unfinished items from 20 deliveries. The worker processes half the batch and acknowledges completed items before disconnecting. Early mode acknowledges the entire batch first. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://www.rabbitmq.com/docs/confirms