# HTTP and HTTPS internals

[Open the lesson](https://anant23452.github.io/Backend-Engineering/#m6-l1)

Alice clicks Send in DevTinder. The browser shows a red error. Bob still receives the message. Did the server reject the request, did the network lose the reply, or did Alice’s client fail to decode it? You can separate those outcomes by following one real request from the first byte to the last.

- 1. What HTTP provides
- 2. Decode the request line by line
- 3. Read the response
- 4. DNS, connections and HTTPS
- 5. What does HTTPS change?
- 6. Reuse and multiplexing
- 7. Why one chunk is not one body
- 8. Compare characters with transmitted bytes
- 9. Content negotiation and caching
- 10. Inspect the local request
- 11. Use the browser network panel
- 12. Translate it into Express
- 13. What to record
- 14. Interview rehearsal

## Hands-on lab

Run `node code/example.cjs` from this folder. Try a response containing Hindi and an emoji. Compare printed byte length with JavaScript length. Then follow [PairDesk ticket 13](../../PairDesk/TICKETS.md).

## Interview questions

**How would you debug a successful write followed by a client error?**

Use the send key to inspect stored identity, then check response status, byte count and body parsing. Merge live and HTTP results by message ID before concluding two rows exist.

**Where does HTTPS end behind Nginx?**

It ends at the TLS termination point. The proxy makes a separate upstream request governed by its own transport and trust configuration. Application authorization still has to run.

**Why do multilingual payloads expose length bugs?**

The encoded byte total of the serialized body can differ from its JavaScript length. Compare the exact bytes sent and the declared length on a test response.

**How do you keep timing reports honest?**

Separate cold connections, reused requests and handler work. Report the sample count and include the path between browser, proxy and application.

**When should you avoid manual framing?**

When a framework already serializes or compresses the response, let that layer set framing so headers describe the bytes it actually emits.
