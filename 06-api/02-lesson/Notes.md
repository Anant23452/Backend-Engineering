# TCP, UDP and QUIC

[Open the lesson](https://anant23452.github.io/Backend-Engineering/#m6-l2)

Alice sends two words over a connection. Bob sees half a word, followed by the other half and the next message together. Did TCP corrupt the message? Before changing databases or adding retries, inspect the boundary your application assumed.

- 1. Revisit the layers
- 2. What TCP guarantees
- 3. What UDP preserves
- 4. TCP establishment
- 5. Flow control and congestion control
- 6. Why a single stream can block independent messages
- 7. Separate UTF-8 decoding from record assembly
- 8. Choose a boundary
- 9. Handle the last partial record
- 10. QUIC uses UDP as a substrate
- 11. Why a protocol change cannot fix every delay
- 12. Run the loopback comparison
- 13. Apply it to DevTinder
- 14. Design a debugging experiment

## Hands-on lab

Run `node code/example.cjs` from this folder. Change the chunk split to every byte and verify the emitted lines are identical. Then follow [PairDesk ticket 14](../../PairDesk/TICKETS.md).

## Interview questions

**Why does one callback sometimes contain two messages?**

TCP supplies an ordered stream. Several writes can arrive together, or one write can be split. A complete parser accepts any chunk partition.

**What does the socket test actually prove?**

The deterministic split checks the decoder against awkward boundaries. Loopback verifies local stream and datagram behavior. It does not measure a distant network or run QUIC.

**Why can an emoji fail while simple text works?**

A UTF-8 character can span callbacks. A stateful decoder keeps incomplete bytes, while a separate text buffer holds an incomplete record.

**How does head-of-line blocking differ across transports?**

TCP must fill the missing byte range before handing later bytes upward. Independent QUIC streams can deliver complete data sooner, although they share network resources.

**How do you design for reconnects?**

Keep durable messages and stable IDs. Resume from the last confirmed position, merge by identity and let ephemeral presence expire.
