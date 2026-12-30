# N+1 query problem

One page, dozens of database calls

A DevTinder inbox loads 30 chats and then fetches each sender’s public profile inside a loop. One query lists chats and N more fetch related data. A trace shows the same query shape repeated with different IDs.

Network round trips can dominate even when every individual lookup uses an index. Replacing await inside a loop with Promise.all can shorten one request, but the database still receives N lookups. With many clients those lookups compete for a limited pool.

Collect unique sender IDs, fetch permitted fields in batches with $in, and build a Map keyed by the string form of each ID. Walk the original chats to restore order and repeated senders. A missing profile needs an explicit fallback. The batch query need not return results in input order.

Keep batches bounded. A huge list can increase planning, memory and response costs. Authorize the original chats and scope related reads to the same tenant. If using request-local loaders, avoid sharing private results between users.

Load at least 40 chats with at most three total queries. Keep batches at or below 20 IDs and verify that duplicate senders still appear.

Each group of four chats adds three distinct users. Each sequential call costs 8 ms including the initial list read.

40 chats and a batch size of 15 work here. Each group of four chats contains three unique senders. One list query plus two batches reads 30 IDs.

Does Promise.all solve N+1?

It changes scheduling. Batching changes how many database operations are issued. Track both count and latency under load.

Why rebuild the list after an $in query?

The database can return an arbitrary order and a unique profile only once. Map over the original sequence to keep duplicates and missing positions.

Replace rows with a projected users.find({ _id: { $in: unique } }).toArray() using the correct ID type. Use String(row._id) as the Map key for ObjectIds. Test with a deleted user and two identical senders. Expect B, A, B, Deleted in that order.

https://github.com/graphql/dataloader