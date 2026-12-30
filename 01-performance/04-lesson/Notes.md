# Database indexes

Read the latest messages efficiently

A chat only displays its latest 20 messages, yet database time grows with the entire site. Imagine one document per message. You filter by roomId and sort by createdAt descending. Limiting the output alone may still leave a large scan.

An ordered index keeps keys in a structure the database can navigate. A collection scan checks documents directly. A room-only index finds that room, but may still require sorting every matching timestamp. A compound index orders keys first by room, then by time within each room.

With equality on roomId, MongoDB can seek to a room and read recent entries in index order. Fetching a message body usually still requires a document read. Include a stable tie-breaker such as _id in the sort and matching index for pagination.

Inspect executionStats. Compare nReturned, totalDocsExamined and totalKeysExamined and look for a blocking SORT. Indexes consume memory, storage and write work. A field that matches nearly every document may give little benefit. The embedded messages array in the original chat schema needs a different plan.

Use 1,000 or more messages per room. Return the latest 20 while examining at most 20 full documents and avoiding a separate sort.

100 equal rooms. Index 0 scans the collection, 1 indexes room only, 2 indexes room and descending time with a tie-breaker.

Choose the room and time index. The model assumes exact bounds, one matching entry per document and no extra filters. Confirm the actual plan on your own dataset.

Why can an indexed query still be expensive?

An index can scan many low-selectivity keys, fetch large documents or leave a blocking sort. Compare examined counts with returned rows.

Can the room-first index sort all rooms globally by time?

Generally no. Time order restarts in each room. A query across all rooms needs an appropriate global ordering strategy.

The small JS example checks ordering only and prints 99, 97, 95. In a disposable mongosh collection run db.messages.createIndex({roomId:1,createdAt:-1,_id:-1}). Compare db.messages.find({roomId:7}).sort({createdAt:-1,_id:-1}).limit(20).explain("executionStats") before and after on populated test data.

https://www.mongodb.com/docs/manual/reference/explain-results/