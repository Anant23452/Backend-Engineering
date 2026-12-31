const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(room INT NOT NULL,sender INT NOT NULL,client_id TEXT NOT NULL,body TEXT NOT NULL,UNIQUE(room,sender,client_id));
INSERT INTO messages VALUES(7,1,'K1','Hi');
INSERT INTO messages VALUES
 (7,1,'K1','Hi'),(7,1,'K2','Hi'),(7,2,'K1','Hello')
ON CONFLICT(room,sender,client_id) DO NOTHING;`)
const stmt=db.prepare(`SELECT sender,client_id,body FROM messages
ORDER BY sender,client_id`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[1,"K1","Hi"],[1,"K2","Hi"],[2,"K1","Hello"]])
console.log('Check passed')
db.close()
