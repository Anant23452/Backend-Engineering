'use strict'
const fs=require('node:fs')
const {join}=require('node:path')
const {once}=require('node:events')
const {open,loader}=require('./database.cjs')
const {createServer}=require('./server.cjs')
const check=require('./checks.cjs')
const folder=join(__dirname,'work')
const ids=Array.from({length:24},(_,i)=>String(i+1).padStart(2,'0'))
const [command='help',arg]=process.argv.slice(2)
const id=arg?.padStart(2,'0')
const path=n=>join(folder,n+'.cjs')
const mkdir=()=>fs.mkdirSync(folder,{recursive:true})
function ensure(n){
 if(!ids.includes(n))throw Error('Choose one exercise from 01 to 24')
}
function work(n){
 ensure(n)
 if(!fs.existsSync(path(n)))throw Error('Run node lab.cjs start '+n+' first')
 return loader(n)
}
async function execute(n,reference=false,trace=true){
 const load=reference?loader():work(n)
 await check(Number(n),load,trace)
 console.log('PASS '+n+' · '+(reference?'reference':'work/'+n+'.cjs'))
}
async function main(){
 if(command==='start'||command==='blank'){
  ensure(id);mkdir()
  const starter=join(__dirname,'starters',id+'.cjs')
  if(fs.existsSync(path(id)))console.log('Existing work kept')
  else if(command==='blank'){
   const header=fs.readFileSync(starter,'utf8').split('{',1)[0]
   fs.writeFileSync(path(id),header+"{\n  throw Error('Implement this function')\n}\n",{flag:'wx'})
  }else fs.copyFileSync(starter,path(id),fs.constants.COPYFILE_EXCL)
  console.log('Edit work/'+id+'.cjs. Run node lab.cjs check '+id)
 }else if(command==='check'||command==='demo'){
  ensure(id)
  await execute(id,command==='demo')
 }else if(command==='test'||command==='report'){
  const reference=command==='test'
  const selected=ids.filter(n=>reference||fs.existsSync(path(n)))
  if(!selected.length)throw Error('Start a ticket first. Try node lab.cjs start 01')
  const rows=[]
  for(const n of selected){
   try{await execute(n,reference,false);rows.push({id:n,pass:true})}
   catch(e){console.error('FAIL '+n,e.message);process.exitCode=1;rows.push({id:n,pass:false})}
  }
  if(!reference){
   fs.writeFileSync(join(folder,'results.json'),JSON.stringify({format:'pairdesk-1',at:new Date().toISOString(),rows},null,2))
   console.log('Import work/results.json into the course project page.')
  }
 }else if(command==='serve'){
  if(id&&Number(id)<16&&!['01','02','03','04','05','07','08','13','15'].includes(id))throw Error('This ticket is a standalone drill. Use check instead.')
  const load=id?work(id):loader()
  mkdir()
  const file=join(folder,id?'trial-'+id+'.db':'demo.db')
  const db=open(file,load)
  const server=createServer(db,load,{log:true})
  server.listen(Number(process.env.PORT||4177),'127.0.0.1')
  await once(server,'listening')
  console.log('Open http://127.0.0.1:'+server.address().port+' in two tabs. Stop with Ctrl+C.')
  console.log('Database',file)
  const close=async()=>{await server.stop();db.close()}
  process.once('SIGINT',close);process.once('SIGTERM',close)
 }else if(command==='probe'){
  const root='http://127.0.0.1:'+Number(process.env.PORT||4177)
  const key='trial-'+Date.now()
  async function call(route,user,body){
   const opt={headers:{'X-Demo-User':String(user)},signal:AbortSignal.timeout(3000)}
   if(body){
    opt.method='POST';opt.headers['Content-Type']='application/json'
    opt.headers['Idempotency-Key']=key;opt.body=JSON.stringify({body})
   }
   const res=await fetch(root+route,opt)
   console.log(opt.method||'GET',route,'→',res.status,res.headers.get('location')||'',await res.text())
  }
  const route='/rooms/7/messages'
  await call('/inbox',1)
  await call(route,1,'Pair at 5?');await call(route,1,'Pair at 5?');await call(route,1,'Pair at 6?')
  await call(route+'?limit=2',2);await call(route,3)
 }else{
  console.log('Node 24 · node lab.cjs test | serve [NN] | probe | start NN | blank NN | check NN | demo NN | report')
 }
}
main().catch(error=>{console.error(error.stack);process.exitCode=1})
