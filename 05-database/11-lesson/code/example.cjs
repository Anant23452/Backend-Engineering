const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(id INTEGER PRIMARY KEY,body TEXT NOT NULL,content TEXT);
INSERT INTO messages VALUES(1,'Hi',NULL),(2,'Updated','Old'),(3,'',''),(4,'OK','OK');
UPDATE messages SET content=body WHERE content IS NOT body;`)
const stmt=db.prepare(`SELECT id,content FROM messages ORDER BY id`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[1,"Hi"],[2,"Updated"],[3,""],[4,"OK"]])
console.log('Check passed')
db.close()
