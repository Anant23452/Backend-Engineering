// Private child process used by the disposable WAL drill.
const {DatabaseSync}=require('node:sqlite')
const {basename,dirname,resolve}=require('node:path')
const file=process.argv[2]
if(!file || !basename(dirname(resolve(file))).startsWith('pairdesk-') || basename(file)!=='source.db')throw Error('Use lab.cjs for a disposable drill')
const db=new DatabaseSync(file)
const config=process.argv[3]==='src'?require('./src/08.cjs'):require('./work/08.cjs')
config(db)
const sync=db.prepare('PRAGMA synchronous').get().synchronous
if(sync!==2)throw Error('Use FULL local synchronization')
db.exec(`BEGIN;
INSERT INTO messages(room,sender,send_key,body) VALUES(7,1,'drill-committed','Visible');
COMMIT;
BEGIN;
INSERT INTO messages(room,sender,send_key,body) VALUES(7,1,'drill-pending','Not committed');`)
process.exit(73)
