const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE log(lsn INT PRIMARY KEY,tx INT,kind TEXT,msg INT);
INSERT INTO log VALUES(60,1,'write',40),(90,1,'commit',NULL),(120,2,'write',41),(130,3,'write',42),(150,2,'commit',NULL),(160,4,'write',43),(210,3,'commit',NULL);
`)
const stmt=db.prepare(`SELECT w.msg FROM log w JOIN log c
ON w.tx=c.tx AND c.kind='commit' AND c.lsn>w.lsn
WHERE w.kind='write' AND w.lsn>100 AND c.lsn<=170
ORDER BY w.lsn;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[41]])
console.log('Check passed')
db.close()
