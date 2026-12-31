# Webhooks and reliable delivery

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l11) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l11)

A student pays for a Newbert mentoring plan. The payment provider confirms the order, but the browser closes before redirecting. How can your backend learn that payment succeeded? Now reverse the failure. Your server receives the confirmation twice. How do you stop a one-month plan from turning into two?

- 1. What is a webhook?
- 2. Name the identities
- 3. Define acceptance
- 4. Verify the original request
- 5. Persist before acknowledging
- 6. Make duplicate acceptance atomic
- 7. Guard the order independently
- 8. Handle out-of-order delivery
- 9. Recover after a crash
- 10. Plan backoff and quarantine
- 11. Detect missing deliveries
- 12. Control outgoing callbacks
- 13. Run a delivery matrix
- 14. Explain your guarantee honestly

## PairDesk 23 · Apply one entitlement once

Each event is already decoded. The fixture supplies verified, eventId, orderId and paid plus a list of prior event IDs and already credited orders. Return reject for unverified, duplicate for a seen event, skip for unpaid or already credited, otherwise credit.

Check the trust decision before looking up an ID. Distinguish an event replay from a new event for the same purchase.

Use the provider’s verification library on original bytes. Claim the delivery and entitlement with durable unique keys, inside the correct transactions. Never grant a plan from a browser redirect.

## Interview questions

**Why is an in-memory Set insufficient?**

It disappears on restart and is not shared across replicas. A durable unique constraint arbitrates concurrent arrivals.

**Why can one paid order produce two legitimate events?**

The provider can describe related transitions separately. Deduplicate the business effect as well as each event.

**What if the handler commits and the response is lost?**

A retry finds the existing inbox entry. Acknowledge durable acceptance without applying the effect again.

**How do you recover a missing payment callback?**

Reconcile with authoritative provider state and submit a verified repair through the same business guard.

**Can signature verification replace order checks?**

No. It verifies the signed input under the configured scheme. The service must still match account, amount, currency and lifecycle.
