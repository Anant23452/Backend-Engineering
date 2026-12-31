const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE tokens(at INT PRIMARY KEY,owner TEXT);
CREATE TABLE rooms(id INT PRIMARY KEY,pos INT);
INSERT INTO tokens VALUES(20,'A'),(50,'B'),(80,'C');
INSERT INTO rooms VALUES(1,20),(2,57),(3,74),(4,95),(5,21);
`)
const stmt=db.prepare(`SELECT r.id, COALESCE(
 (SELECT owner FROM tokens WHERE at>=r.pos ORDER BY at LIMIT 1),
 (SELECT owner FROM tokens ORDER BY at LIMIT 1)
) AS shard FROM rooms r ORDER BY r.id;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[1,"A"],[2,"C"],[3,"C"],[4,"A"],[5,"B"]])
console.log('Check passed')
db.close()
