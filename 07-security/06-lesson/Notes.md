# Hashing, encryption and digital signatures

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l6) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l6)

A DevTinder user forgets a password and requests a chat export on the same day. Support should help the user set a new password. The export service, however, must reproduce the original messages exactly. A third team wants customers to verify a public release. Can one operation meet all three requirements?

- 1. Hashing and fingerprints
- 2. Password storage is a special job
- 3. Encryption protects readable data
- 4. Message authentication codes
- 5. Digital signatures
- 6. Encoding is a representation
- 7. Integrate a password service
- 8. Protect a downloadable archive
- 9. Match the business purpose
- 10. Rotate before old data disappears
- 11. Diagnose a verification error
- 12. Plan capacity with measurements
- 13. Follow a restore
- 14. Summarize a design in plain language

## PairDesk 30 · Choose a protection by purpose

Return password-hash for password, authenticated-encryption for private-export, signature for release, mac for internal-event and reject for anything else. The input names the purpose only. Never enter a real password or key.

Ask whether the original must be recovered and whether every verifier can also create a valid tag.

Use established libraries and managed keys. Password verification, confidential storage and proof of origin are different operations. This exercise selects a policy only.

## Interview questions

**Why cannot support email the old password?**

The service should have a verifier only. Recovery establishes a new credential through a verified reset flow.

**When would you choose signatures over a shared MAC?**

When many parties must verify while only a restricted publisher should have signing authority.

**What does envelope encryption separate?**

A data key protects content and a key management system protects that key. Authorization controls who can unwrap it.

**Why can a valid message still require deduplication?**

The same authenticated event can arrive more than once. Guard its business effect using a durable identity.

**How would you safely diagnose a failed archive restore?**

Check identity permissions, key version availability and context using a test archive. Do not log sensitive plaintext or suppress the verification failure.
