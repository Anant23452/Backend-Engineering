# WebSockets and distributed chat architecture

Why a socket room can be silent

Two connected DevTinder users join the same room name on different servers. A local emit reaches only sockets on its own process.

Authenticate the handshake and authorize room membership. A shared adapter forwards broadcasts across instances. Save a stable message ID before emitting and let reconnecting clients request messages after a cursor.



A pub/sub adapter cannot replay missed history by itself. Polling transports can require sticky sessions. Test a disconnect between save and broadcast, then reconcile by ID.

Reach everyone with at least three servers.

120 connected recipients evenly distributed in expectation. Adapter 1 forwards to all servers. No network loss.

Servers = 3 and Shared adapter = 1. A pub/sub adapter cannot replay missed history by itself. Polling transports can require sticky sessions. Test a disconnect between save and broadcast, then reconcile by ID.

Why persist before broadcasting?

If storage fails after an emit, viewers can see a message that disappears on refresh. Persistence gives reconnecting users a recovery source.

How would you test this in a controlled experiment?

Reach everyone with at least three servers. 120 connected recipients evenly distributed in expectation. Adapter 1 forwards to all servers. No network loss. Compare the result with the baseline and record the assumption most likely to fail in production.

Run this simplified model with Node.js. Change one argument at a time. Compare the result with the browser and explain a real-world limit of the calculation.

https://socket.io/docs/v4/using-multiple-nodes/