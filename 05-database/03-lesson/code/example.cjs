const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(room INT,seq INT,body TEXT,deleted INT,PRIMARY KEY(room,seq));
INSERT INTO messages VALUES(7,41,'Zebra',0),(7,42,'Apple',0),(7,43,'Removed',1),(8,3,'Second',0),(8,4,'First',0);
`)
const stmt=db.prepare(`WITH ranked AS (
 SELECT *,row_number() OVER (
  PARTITION BY room ORDER BY seq DESC
 ) AS pos FROM messages WHERE deleted=0
)
SELECT room,seq,body FROM ranked WHERE pos=1 ORDER BY room;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[7,42,"Apple"],[8,4,"First"]])
console.log('Check passed')
db.close()
