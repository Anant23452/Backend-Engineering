# Backups, recovery and disaster recovery

[Open lesson 12](https://anant23452.github.io/Backend-Engineering/#m5-l12)

Restore a damaged chat database, prove what survived and measure downtime.

## Part A — Define what recovery must achieve

- 1. Backup, restore and recovery

- 2. RPO and RTO

- 3. Choose by business impact

## Part B — Build a recoverable history

- 4. Know your copies

- 5. Point-in-time recovery (PITR)

- 6. An archive gap changes the answer

- 7. Keep failure domains independent

## Part C — Run an isolated rehearsal

- 8. Make a disposable copy

- 9. Reconcile the room without rewinding the whole service

- 10. Estimate the critical path

## Part D — Find the safe repair set

- 11. Compare a restored copy with live data

- 12. Rehearse an idempotent repair

## Part E — Prove the outcome

- 13. Verify the recovery

- 14. Finish the Module 5 incident report

## Practice

Return eligible room 7 IDs in ascending order. Exclude all existing IDs and authorized later removals. Run the starter in the lesson’s offline SQL editor. The setup runs afresh each time.

Use Node.js 24 in this lesson folder to reproduce the answer with SQLite.

```sh
node code/example.cjs
```

Simulate a later authorized deletion of message 41 and confirm the repair set becomes smaller.

Run `node code/drill.cjs` to rehearse a snapshot restore in a new temporary directory.

## Interview practice

**Why does a replica fail as the only recovery strategy?**

It can faithfully reproduce a damaging change. Independent history lets you return to a point before the mistake.

**How would you recover one deleted room?**

Stop the offending job, restore an isolated copy before the delete, compare stable IDs and versions against live records and authorized removals, then repair approved gaps and verify access.

**Which times belong in the RTO rehearsal?**

Start with the agreed disruption point. Include detection, preparation, transfer, replay, checks and traffic recovery, accounting for any steps that overlap.

**What would you test beyond database integrity?**

Check expected IDs, order, memberships, attachment access, inbox projections, reconnects and a new write. Confirm unauthorized users cannot see the recovered records.

**What if the measured recovery misses the objective?**

Identify the longest dependency. Rehearse changes such as a newer base, faster transfer or pre-provisioned infrastructure. Report the achieved result alongside the target.
