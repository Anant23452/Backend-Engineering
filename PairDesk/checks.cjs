const assert=require('node:assert/strict')
const {DatabaseSync,backup}=require('node:sqlite')
const {open,commitSend}=require('./database.cjs')
const {spawnSync}=require('node:child_process')
const {join}=require('node:path')
const {createServer}=require('./server.cjs')
const {mkdtempSync,rmSync}=require('node:fs')
const {tmpdir}=require('node:os')
const net=require('node:net')
const dgram=require('node:dgram')
const {once}=require('node:events')
async function check(i,load,trace=false){
 const dir=mkdtempSync(join(tmpdir(),'pairdesk-'))
 const file=join(dir,'source.db')
 let db,aux
 const fn=load(i)
 const log=(...v)=>{if(trace)console.log(...v)}
 try{
  const seed=path=>open(path,require('./database.cjs').loader())
  db=seed(file)
  if (i >= 16 && i <= 36) {
    const server = createServer(db,load)
    server.listen(0,'127.0.0.1')
    await once(server,'listening')
    const url = 'http://127.0.0.1:'+server.address().port+'/practice/'+i
    try {
      for (const [label,input,expected] of require('./fixtures.json')[i]) {
        const response = await fetch(url,{
          method:'POST',
          headers:{'X-Demo-User':'1','Content-Type':'application/json'},
          body:JSON.stringify(input),signal:AbortSignal.timeout(4000)
        })
        const data = await response.json()
        log(label, input, '→', data)
        assert.equal(response.status,200,label)
        assert.deepEqual(data.result,expected,label)
      }
    } finally { await server.stop() }
  }

  if(i===1){
   const rooms=fn(db,1).map(x=>[x.room,x.total])
   log('Alice',rooms)
   assert.deepEqual(rooms,[[7,3],[9,0]],'Room 9 must survive with zero messages')
   assert.deepEqual(fn(db,3).map(r=>r.room),[8])
   assert.deepEqual(fn(db,88),[])
  }
  if(i===2){
   const send=(user,key,body)=>commitSend(db,load,7,user,key,body)
   const first=send(1,'K','Hi'),again=send(1,'K','Hi'),conflict=send(1,'K','Bye')
   log('First, retry and changed payload',first,again,conflict)
   assert.equal(first.created,true);assert.equal(again.created,false)
   assert.equal(first.row.id,again.row.id)
   assert.equal(conflict.conflict,true,'Same key and a different body must conflict')
   assert.equal(send(2,'K','Hi').created,true)
   assert.equal(send(1,'K2','Hi').created,true)
   assert.equal(db.prepare("SELECT count(*) n FROM messages WHERE send_key='K'").get().n,2)
   assert.equal(send(2,'d','Hidden').conflict,true)
  }
  if(i===3){
   fn(db,7);fn(db,7)
   const read=()=>db.prepare('SELECT * FROM previews WHERE room=7').get()
   log('Preview',read())
   assert.equal(read().msg,41,'Newest visible ID must win, independent of the text')
   db.exec('UPDATE messages SET deleted=1 WHERE id=41')
   fn(db,7);assert.equal(read().msg,40)
   db.exec('UPDATE messages SET deleted=1 WHERE room=7')
   fn(db,7);assert.equal(read(),undefined)
  }
  if(i===4){
   log('Alice, Carol, wrong room',fn(db,7,1),fn(db,7,3),fn(db,8,1))
   assert.equal(fn(db,7,1),true)
   assert.equal(fn(db,7,3),false,'An inactive member must be denied')
   assert.equal(fn(db,8,1),false)
   assert.throws(()=>db.exec("INSERT INTO messages(room,sender,send_key,body) VALUES(9,2,'k','Oops')"),/FOREIGN KEY/)
  }
  if(i===5 || i===6){
   db.exec(`DROP INDEX by_room;
    WITH RECURSIVE seq(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM seq WHERE x<5000)
    INSERT INTO messages(room,sender,send_key,body)
    SELECT 8,3,'p'||x,'Bulk '||x FROM seq;`)
   const before=load(6)(db,7,3)
   load(5)(db);load(5)(db)
   const after=load(6)(db,7,3)
   log('Before',before,'After',after)
   assert.deepEqual(after.ids,[41,40,39]);assert.deepEqual(before.ids,after.ids)
   const cols=db.prepare("PRAGMA index_info('by_room')").all().map(x=>x.name)
   assert.deepEqual(cols,['room','id'],'Use room first, then id')
   assert.match(after.plan.join(' '),/SEARCH .*by_room/)
   assert.doesNotMatch(after.plan.join(' '),/TEMP B-TREE/,'The new plan still sorts')
  }
  if(i===7){
   const one=fn(db,7,Number.MAX_SAFE_INTEGER,2)
   commitSend(db,load,7,2,'new','new head')
   const two=fn(db,7,one.next,2)
   log('Page one and page two',one,two)
   assert.equal(one.next,40,'The cursor belongs to the last visible row')
   assert.deepEqual([...one.items,...two.items].map(x=>x.id),[41,40,39])
   assert.equal(two.next,null)
  }
  if(i===8){
   db.close();db=null
   // Exit a separate writer without calling close. Never open a real chat file here.
   const child=spawnSync(process.execPath,[join(__dirname,'crash.cjs'),file,load(8)===require('./src/08.cjs')?'src':'work'],{encoding:'utf8',timeout:6000})
   log(child.stdout,child.stderr)
   assert.equal(child.status,73,child.stderr)
   aux=new DatabaseSync(file)
   const mode=aux.prepare('PRAGMA journal_mode').get().journal_mode
   const ids=aux.prepare("SELECT send_key FROM messages WHERE send_key LIKE 'drill-%'").all().map(x=>x.send_key)
   log('Reopened',mode,ids)
   assert.equal(mode,'wal','The writer never enabled WAL mode')
   assert.deepEqual(ids,['drill-committed'])
  }
  if(i===9){
   aux=new DatabaseSync(join(dir,'follower.db'))
   aux.exec('CREATE TABLE watermark(pos INTEGER); INSERT INTO watermark VALUES(0); CREATE TABLE copies(seq INTEGER PRIMARY KEY,text TEXT)')
   const event=seq=>({seq,text:'Update '+seq})
   assert.equal(fn(aux,[event(1),event(2)]),2)
   assert.equal(fn(aux,[event(2)]),2)
   log('After duplicate',aux.prepare('SELECT * FROM watermark').get())
   assert.throws(()=>fn(aux,[event(3),event(5)]),/Missing event/,'Reject a gap even after a valid event')
   assert.equal(aux.prepare('SELECT pos FROM watermark').get().pos,2)
   assert.equal(aux.prepare('SELECT count(*) n FROM copies').get().n,2)
   assert.equal(fn(aux,[event(3),event(4),event(5)]),5)
   log('Repaired through',aux.prepare('SELECT * FROM watermark').get())
  }
  if(i===10){
   const old=[{token:20,name:'A'},{token:50,name:'B'},{token:80,name:'C'}]
   const fresh=[...old,{token:65,name:'D'}].sort((a,b)=>a.token-b.token)
   const moved=Array.from({length:100},(_,i)=>i).filter(x=>fn(x,old)!==fn(x,fresh))
   log('Positions moved',moved)
   assert.equal(fn(20,old),'A','An exact token belongs to its owner')
   assert.equal(fn(95,old),'A')
   assert.deepEqual(moved,Array.from({length:15},(_,i)=>i+51))
   assert.throws(()=>fn(12,[]),/Empty/)
  }
  if(i===11){
   db.exec("ALTER TABLE messages ADD COLUMN content TEXT; UPDATE messages SET content='Stale' WHERE id=39")
   const passes=Array.from({length:4},()=>fn(db,2))
   log('Batch sizes',passes)
   assert.deepEqual(passes,[2,2,1,0],'Reconcile the non-null stale copy too')
   assert.equal(db.prepare('SELECT count(*) n FROM messages WHERE content IS NOT body').get().n,0)
   assert.throws(()=>fn(db,0),/Invalid/)
  }
  if(i===12){
   const path=join(dir,'snapshot.db')
   await backup(db,path)
   aux=new DatabaseSync(path,{readOnly:true})
   assert.equal(aux.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
   db.exec(`UPDATE messages SET body='Edited' WHERE id=39;
     DELETE FROM messages WHERE id IN (40,41,43);
     INSERT INTO removals VALUES(40);`)
   const counts=[fn(db,aux,7),fn(db,aux,7)]
   log('Recovered per pass',counts,db.prepare('SELECT id,body FROM messages ORDER BY id').all())
   assert.deepEqual(counts,[1,0],'Only message 41 should return')
   assert.equal(db.prepare('SELECT body FROM messages WHERE id=39').get().body,'Edited')
   assert.deepEqual(db.prepare('SELECT id FROM messages WHERE deleted=0 ORDER BY id').all().map(r=>r.id),[39,41])
  }
  if(i===13){
   for(const body of ['Hello','हैलो 🌱','text with "quotes"']){
    const {headers,text}=fn({body})
    log(body,headers['Content-Length'],Buffer.byteLength(text))
    assert.equal(headers['Content-Length'],Buffer.byteLength(text),'Count UTF-8 bytes')
    assert.deepEqual(JSON.parse(text),{body})
    assert.match(headers['Content-Type'],/^application\/json/)
   }
   await httpCheck(db,load,log)
  }
  if(i===14)await sockets(fn,log)
  if(i===15)await httpCheck(db,load,log)
 }finally{
  aux?.close();db?.close()
  rmSync(dir,{recursive:true,force:true,maxRetries:3})
 }
}
async function sockets(decoder,log){
 const lines=[],push=decoder(x=>lines.push(x))
 const raw=Buffer.from('A🌱\nB\nC\n')
 push(raw.subarray(0,3));push(raw.subarray(3,7));push(raw.subarray(7))
 log('From uneven chunks',lines)
 assert.deepEqual(lines,['A🌱','B','C'],'Preserve bytes and incomplete frames between reads')
 assert.throws(()=>push(Buffer.alloc(4097,97)),/too large/)
 const listener=net.createServer(c=>c.end('one\ntwo\n'))
 listener.listen(0,'127.0.0.1');await once(listener,'listening')
 const c=net.connect(listener.address().port,'127.0.0.1')
 const got=[]
 try{
  c.on('data',decoder(x=>got.push(x)))
  await once(c,'end',{signal:AbortSignal.timeout(3000)})
  assert.deepEqual(got,['one','two']);log('TCP',got)
 }finally{c.destroy();listener.close()}
 const udp=dgram.createSocket('udp4')
 try{
  udp.bind(0,'127.0.0.1');await once(udp,'listening')
  const received=once(udp,'message',{signal:AbortSignal.timeout(3000)})
  udp.send('one\ntwo',udp.address().port,'127.0.0.1')
  const [packet]=await received
  assert.equal(packet.toString(),'one\ntwo');log('One UDP datagram',packet.toString())
 }finally{udp.close()}
}
async function httpCheck(db,load,log){
 const server=createServer(db,load)
 server.listen(0,'127.0.0.1');await once(server,'listening')
 const root='http://127.0.0.1:'+server.address().port
 const path='/rooms/7/messages'
 const signal=AbortSignal.timeout(6000)
 const get=(p,user='1')=>fetch(root+p,{headers:{'X-Demo-User':user},signal})
 const send=(text,key='repeat')=>fetch(root+path,{method:'POST',signal,headers:{'X-Demo-User':'1','Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({body:text,sender:3})})
 let reader
 try{
  const stream=await get('/rooms/7/events','2')
  assert.equal(stream.status,200)
  reader=stream.body.getReader()
  let buf=''
  async function nextFrame(){
   while(!buf.includes('\n\n')){
    const part=await reader.read()
    if(part.done)throw Error('Unexpected stream end')
    buf+=Buffer.from(part.value).toString()
   }
   const end=buf.indexOf('\n\n')
   const msg=buf.slice(0,end);buf=buf.slice(end+2)
   return msg
  }
  assert.equal(await nextFrame(),': ready')
  const first=await send('Ready 🌱')
  const body=await first.json()
  assert.equal(first.status,201);assert.equal(body.sender,1)
  assert.equal(first.headers.get('location'),path+'/'+body.id)
  const event=await nextFrame();assert.ok(event.startsWith('id: '+body.id+'\n'))
  const retry=await send('Ready 🌱')
  log('create, retry',first.status,retry.status,'Location',first.headers.get('location'))
  assert.equal(retry.status,200,'An identical replay returns 200')
  assert.deepEqual(await retry.json(),body)
  const conflict=await send('Changed')
  assert.equal(conflict.status,409)
  const follow=await get(first.headers.get('location'),'2')
  assert.deepEqual(await follow.json(),body)
  assert.equal((await get(path,'3')).status,403)
  assert.equal((await get(path+'?limit=100')).status,400)
  assert.equal((await send('   ','empty')).status,422)
  const last=await (await send('Next','next')).json()
  const frame=await nextFrame()
  assert.ok(frame.startsWith('id: '+last.id+'\n'),'Do not publish duplicate events on replay')
  log('Conflict 409 · denied 403 · second event',last.id)
 }finally{
  if(reader)await reader.cancel().catch(()=>{})
  await server.stop()
 }
}
module.exports=check
