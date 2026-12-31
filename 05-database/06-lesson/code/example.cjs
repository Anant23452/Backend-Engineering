const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE messages(id INTEGER PRIMARY KEY,room INT,sent_at INT,deleted INT);
WITH RECURSIVE seq(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM seq WHERE x<100)
INSERT INTO messages SELECT x,CASE WHEN x%4=2 THEN 7 ELSE 8 END,1000+x,x=86 FROM seq;
CREATE INDEX recent_live
ON messages(room,sent_at DESC,id DESC)
WHERE deleted=0;`)
const stmt=db.prepare(`EXPLAIN QUERY PLAN
SELECT id,sent_at FROM messages
WHERE room=7 AND deleted=0
ORDER BY sent_at DESC,id DESC LIMIT 3`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
const plan=JSON.stringify(result)
assert.match(plan,/SEARCH .*recent_live/i)
assert.doesNotMatch(plan,/TEMP B-TREE/i)
console.log('Check passed')
db.close()
