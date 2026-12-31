const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(id INTEGER PRIMARY KEY,room INT,sent_at INT);
INSERT INTO messages VALUES(107,7,903),(106,7,902),(105,7,901),(104,7,900),(103,7,900),(102,7,899),(101,7,898),(100,8,900);
CREATE INDEX history ON messages(room,sent_at DESC,id DESC);
`)
const stmt=db.prepare(`SELECT id FROM messages
WHERE room=7 AND (sent_at,id)<(900,104)
ORDER BY sent_at DESC,id DESC LIMIT 3;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[103],[102],[101]])
console.log('Check passed')
db.close()
