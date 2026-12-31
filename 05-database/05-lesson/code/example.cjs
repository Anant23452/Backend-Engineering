const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(room INT,seq INT);
CREATE INDEX room_seq ON messages(room,seq);
INSERT INTO messages VALUES(7,10),(8,20),(7,50),(7,30),(8,24),(7,25),(7,20);
`)
const stmt=db.prepare(`SELECT seq FROM messages
WHERE room=7 AND seq>=20 ORDER BY seq LIMIT 3;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[20],[25],[30]])
console.log('Check passed')
db.close()
