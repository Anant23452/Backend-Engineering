# RBAC and ABAC

[Lesson](https://anant23452.github.io/Backend-Engineering/#m7-l5) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m7-l5)

DevTinder adds a team for handling reported messages. Priya reviews one complaint from an organization she supports. Should giving her a reviewer role reveal every private message in every organization? A single role feels convenient until you write down the exact power it grants.

- 1. Define a permission precisely
- 2. Role-based access control
- 3. Attribute-based access control
- 4. Avoid a role for every combination
- 5. Maintain trusted attributes
- 6. Re-evaluate after a transfer
- 7. Separate decision from enforcement
- 8. Make missing data explicit
- 9. Filter lists before paginating
- 10. Choose denial precedence
- 11. Keep cached decisions narrow
- 12. Design an access review
- 13. Change one fact at a time
- 14. Explain the policy to a product team

## PairDesk 29 · Scope a moderation decision

A reviewer may see a reported message only when role is reviewer, actorOrg matches roomOrg, assigned is true and suspended is false. Attributes come from trusted stores. Return a Boolean and deny incomplete cases. Organization IDs are nonempty strings.

One role grants eligibility. Every remaining condition narrows it. Avoid accepting two missing organization fields as a match.

Retrieve role, assignment, organization and account status from controlled sources. Apply the same policy to list, detail, export and live routes.

## Interview questions

**When is pure RBAC enough?**

For coarse functions where role membership alone defines the entire permission. Add scope when resources differ by owner or organization.

**How would you prevent role explosion?**

Keep stable responsibilities as roles and evaluate variable organization, assignment and time attributes separately.

**Can a reviewer read an entire conversation?**

Only if a separate explicit policy grants it. The excerpt permission is narrower.

**Why recheck on the final read?**

A case can change owners between policy evaluation and data access. A scoped version check protects the operation.

**What makes policy decisions explainable?**

An explicit action, trusted inputs, documented rule precedence and a private reason code linked to the policy version.
