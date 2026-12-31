# SSRF and broken access control

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l10) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l10)

Alice shares an image in DevTinder room 7. Bob leaves the room before the preview worker finishes. The next request needs two answers. May Bob see this attachment now? May our backend contact the service that stores the preview?

- 1. Understand the server’s point of view
- 2. Follow the object relationship
- 3. Choose a narrow feature
- 4. Join against current access
- 5. Keep provider selection on the server
- 6. Move the permission check earlier
- 7. Define the provider contract
- 8. Treat returned bytes as untrusted
- 9. Bound the queue
- 10. Compare observations
- 11. Recheck asynchronous jobs
- 12. Design the regression test
- 13. Build the policy
- 14. Explain the limits of a fixture

## PairDesk 34 · Decide whether to fetch a preview

A verified viewer asks for a file. Check member and sameRoom first. Unless both are true return hidden. Only the cards and images providers are supported. For any other provider or unless egressOK is true and redirected is false, return blocked. Otherwise return preview. These are simulated decisions, no network calls.

An approved provider does not grant permission to read the file. Check file visibility before inspecting delivery details.

Scope the lookup to the actor and room. Use a managed client with a fixed provider mapping, verified TLS, restricted network destinations and bounded responses. Reject redirects for this feature.

## Interview questions

**How do SSRF and object authorization differ?**

One constrains the service’s outbound destination. The other checks which resource a caller may receive.

**Why refuse redirects for managed thumbnails?**

The feature expects a fixed integration and has no reason to follow a new destination. Treat an unexpected redirect as a provider failure.

**How do you test a denial beyond its status code?**

Assert no unexpected provider work, cache disclosure or queued job, using counters on fake dependencies.

**What changes when a worker is asynchronous?**

Time separates enqueue, processing and delivery. Verify current resource state and the appropriate permission at each boundary.

**Can an approved provider still return a bad response?**

Yes. Bound duration and size, validate the format and use a safe fallback for unexpected data.
