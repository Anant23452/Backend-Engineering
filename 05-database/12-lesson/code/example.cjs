const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE recovered(id INTEGER PRIMARY KEY,room INT,body TEXT);
CREATE TABLE live(id INTEGER PRIMARY KEY,room INT,body TEXT);
CREATE TABLE removals(id INTEGER PRIMARY KEY);
INSERT INTO recovered VALUES(39,7,'Draft'),(40,7,'First'),(41,7,'Meet at five'),(42,7,'Removed'),(43,8,'Other room');
INSERT INTO live VALUES(39,7,'Edited later'),(44,8,'New');
INSERT INTO removals VALUES(42);
`)
const stmt=db.prepare(`SELECT r.id FROM recovered r
WHERE r.room=7
AND NOT EXISTS(SELECT 1 FROM live l WHERE l.id=r.id)
AND NOT EXISTS(SELECT 1 FROM removals d WHERE d.id=r.id)
ORDER BY r.id;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[40],[41]])
console.log('Check passed')
db.close()
