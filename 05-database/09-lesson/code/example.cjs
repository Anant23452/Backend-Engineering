const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE replicas(name TEXT,history TEXT,healthy INT,flushed INT,replayed INT,ms INT);
INSERT INTO replicas VALUES('Old','B',1,500,500,1),('Down','A',0,200,200,2),('Near','A',1,180,120,3),('East','A',1,160,150,7),('West','A',1,170,170,11);
`)
const stmt=db.prepare(`SELECT name FROM replicas
WHERE history='A' AND healthy=1 AND replayed>=150
ORDER BY ms,name LIMIT 1;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[["East"]])
console.log('Check passed')
db.close()
