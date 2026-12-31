const {DatabaseSync}=require('node:sqlite')
const assert=require('node:assert/strict')
const db=new DatabaseSync(':memory:')
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE members(room INT,user_id INT,active INT,PRIMARY KEY(room,user_id));
CREATE TABLE messages(id INTEGER PRIMARY KEY,room INT);
CREATE TABLE profiles(id INTEGER PRIMARY KEY,profile TEXT);
INSERT INTO profiles VALUES(1,'{"name":"Alice","skills":["JS","SQL"]}');
INSERT INTO members VALUES(7,1,1),(8,1,0),(9,1,1),(10,2,1);
INSERT INTO messages VALUES(41,7),(42,7),(43,8),(44,10);
`)
const stmt=db.prepare(`SELECT v.room, count(m.id) AS total
FROM members v LEFT JOIN messages m ON m.room=v.room
WHERE v.user_id=1 AND v.active=1
GROUP BY v.room ORDER BY v.room;`)
stmt.setReturnArrays(true)
const result=stmt.all()
console.table(result)
assert.deepEqual(result,[[7,2],[9,0]])
console.log('Check passed')
db.close()
