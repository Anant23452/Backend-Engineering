const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE members(room INTEGER,user_id INTEGER,active INTEGER,PRIMARY KEY(room,user_id));
CREATE TABLE messages(id INTEGER PRIMARY KEY,room INTEGER NOT NULL,sender INTEGER NOT NULL,FOREIGN KEY(room,sender) REFERENCES members(room,user_id) ON DELETE RESTRICT);
CREATE TABLE candidates(id INT,room INT,sender INT);
INSERT INTO members VALUES(7,1,1),(8,2,1),(7,3,0);
INSERT INTO candidates VALUES(11,7,1),(12,7,2),(13,7,3),(14,8,9);
`)
const stmt=db.prepare(`SELECT c.id FROM candidates c LEFT JOIN members m
ON m.user_id=c.sender AND m.room=c.room
WHERE m.user_id IS NULL ORDER BY c.id;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[12],[14]])
console.log('Check passed')
db.close()
