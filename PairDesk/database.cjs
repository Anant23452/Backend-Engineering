const {DatabaseSync}=require('node:sqlite')
const {join}=require('node:path')
function open(file,load) {
  const db=new DatabaseSync(file)
  load(8)(db)
  db.exec(`
    CREATE TABLE IF NOT EXISTS members(
      room INTEGER NOT NULL, user_id INTEGER NOT NULL,
      active INTEGER NOT NULL CHECK(active IN(0,1)),
      PRIMARY KEY(room,user_id)
    );
    CREATE TABLE IF NOT EXISTS messages(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room INTEGER NOT NULL, sender INTEGER NOT NULL,
      send_key TEXT NOT NULL,body TEXT NOT NULL,
      deleted INTEGER NOT NULL DEFAULT 0 CHECK(deleted IN(0,1)),
      UNIQUE(room,sender,send_key),
      FOREIGN KEY(room,sender) REFERENCES members(room,user_id)
    );
    CREATE TABLE IF NOT EXISTS previews(room INTEGER PRIMARY KEY,msg INTEGER,body TEXT);
    CREATE TABLE IF NOT EXISTS removals(msg INTEGER PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS meta(version INTEGER PRIMARY KEY);
  `)
  if (!db.prepare('SELECT version FROM meta').get()) {
    db.exec(`
      BEGIN IMMEDIATE;
      INSERT INTO members VALUES(7,1,1),(7,2,1),(7,3,0),(8,3,1),(9,1,1);
      INSERT INTO messages(id,room,sender,send_key,body,deleted) VALUES
        (39,7,1,'a','Zebra',0),(40,7,2,'b','Hello',0),
        (41,7,1,'c','Apple',0),(42,7,2,'d','Hidden',1),
        (43,8,3,'e','A different room',0);
      INSERT INTO previews VALUES(7,41,'Apple'),(8,43,'A different room');
      INSERT INTO meta VALUES(1);
      COMMIT;
    `)
  }
  load(5)(db)
  return db
}
const key=i=>String(i).padStart(2,'0')
function loader(workId='') {
  return i=>require(join(__dirname,key(i)===workId?'work':'src',key(i)+'.cjs'))
}
function commitSend(db,load,room,user,key,body){
  db.exec('BEGIN IMMEDIATE')
  try{
    if(!load(4)(db,room,user)) {
      db.exec('ROLLBACK')
      return {denied:true}
    }
    const result=load(2)(db,room,user,key,body)
    if(result.created)load(3)(db,room)
    db.exec('COMMIT')
    return result
  }catch(e){
    db.exec('ROLLBACK')
    throw e
  }
}
module.exports={open,loader,commitSend}
