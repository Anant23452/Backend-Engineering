# Authentication vs. authorization

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l1) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l1)

Alice signs in to DevTinder and opens her conversation with Bob. At the same time Carol signs in and opens her own inbox. Both logins are valid. Only Alice and Bob belong to room 7. Which line in your backend makes that last sentence true when someone requests the messages?

- 1. What authentication proves
- 2. What authorization decides
- 3. Choose useful failure responses
- 4. Resolve a trusted actor once
- 5. Check a relationship in both directions
- 6. Restrict the data operation
- 7. Understand the socket lifecycle
- 8. Apply revocation deliberately
- 9. Run the access matrix
- 10. Separate a denial from an outage
- 11. Build a regression test
- 12. Decide which checks can be cached
- 13. Compare a different feature
- 14. Demonstrate the guarantee

## PairDesk 25 · Decide whether Alice may read

A trusted session resolver supplies viewer, a positive integer or null. A repository supplies active member IDs in members. Return 401 for no viewer, 403 for a signed-in nonmember and 200 for an active member. Ignore claimedUser from the client.

Look up viewer in members. Compare the first case with the valid room before changing the status logic.

Build the viewer from server-side authentication middleware. Fetch messages only inside the authorized room scope. Recheck socket activity after membership changes.

## Interview questions

**Why check authorization if I have a session?**

The session identifies the user. The resource, requested action and current relationship determine access.

**Can a client choose the room ID?**

It can request a target. The server validates the target and membership before deriving or using the canonical room.

**How would you debug a repeated sign-in loop?**

Separate 401 responses from 403 responses and check which middleware returned each one. Reauthentication will not create membership.

**How do you revoke socket access?**

Commit the change, propagate invalidation, remove the subscription and revalidate sensitive operations even if an update was missed.

**What race remains in a check followed by a write?**

Membership can change between the two. Enforce the relevant condition at the write boundary under an appropriate transaction or conditional update.
