// Local teaching service. Demo user numbers are NOT authentication.
const http=require('node:http')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {commitSend}=require('./database.cjs')
function createServer(db,load,{log=false}={}){
  const clients=new Set()
  const home=readFileSync(join(__dirname,'console.html'))
  const allowed=load(4), encode=load(13)
  function publish(row){
    for(const c of clients){
      if(c.room!==row.room) continue
      if(!allowed(db,c.room,c.user)){c.res.end();clients.delete(c);continue}
      // Send an invalidation. The client re-reads the authorized resource.
      if(!c.res.write('id: '+row.id+'\ndata: '+JSON.stringify({id:row.id})+'\n\n')){
        c.res.end();clients.delete(c)
      }
    }
  }
  const server=http.createServer(async (req,res)=>{
    const t=performance.now()
    const reply=(status,value,headers={})=>{
      const result=encode(value)
      res.writeHead(status,{...result.headers,...headers})
      res.end(result.text)
    }
    const fail=(status,error,headers)=>reply(status,{error},headers)
    try{
      const addr='127.0.0.1:'+server.address().port
      if(req.headers.host!==addr || (req.headers.origin && req.headers.origin!=='http://'+addr))return fail(403,'Local requests only')
      const url=new URL(req.url,'http://'+addr)
      const path=url.pathname
      if(log)res.once('finish',()=>console.log(req.method,path,res.statusCode,(performance.now()-t).toFixed(2)+' ms'))
      if(path==='/'&&req.method==='GET'){
        res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
        return res.end(home)
      }
      const user=Number(req.headers['x-demo-user']??url.searchParams.get('as'))
      if(![1,2,3].includes(user))return fail(400,'Choose X-Demo-User 1, 2 or 3')
      // The optional workshop passes fictional values through the same decision
      // functions as the browser. Only the bundled functions are executed here.
      const ticket = /^\/practice\/(1[6-9]|[23][0-9]|4[0-8])$/.exec(path)
      if (ticket) {
        if (req.method !== 'POST') return fail(405,'Use POST',{Allow:'POST'})
        if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json')
          return fail(415,'Use JSON')
        const chunks = []
        let count = 0
        for await (const chunk of req) {
          count += chunk.length
          if (count > 8192) return fail(413,'Sample too large')
          chunks.push(chunk)
        }
        let input
        try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')) }
        catch { return fail(400,'Invalid JSON') }
        const fn = load(Number(ticket[1]))
        try { return reply(200,{result:fn(input)}) }
        catch { return fail(422,'Check fixture fields') }
      }

      if(path==='/inbox'&&req.method==='GET')return reply(200,load(1)(db,user))
      const match=path.match(/^\/rooms\/([1-9]\d*)\/(events|messages)(?:\/([1-9]\d*))?$/)
      if(!match)return fail(404,'Unknown route')
      const room=Number(match[1]),id=Number(match[3])
      if(!Number.isSafeInteger(room)||(match[3]&&!Number.isSafeInteger(id)))return fail(400,'Invalid ID')
      if(!allowed(db,room,user))return fail(403,'Membership required')
      if(match[2]==='events'){
        if(match[3])return fail(404,'Unknown event route')
        if(req.method!=='GET')return fail(405,'Use GET',{Allow:'GET'})
        res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'})
        res.write(': ready\n\n')
        const c={room,user,res}
        clients.add(c);res.on('close',()=>clients.delete(c))
        return
      }
      if(req.method==='GET'){
        if(id){
          const row=db.prepare('SELECT id,room,sender,body FROM messages WHERE room=? AND id=? AND deleted=0').get(room,id)
          return row?reply(200,row):fail(404,'No such message')
        }
        const before=Number(url.searchParams.get('before')??Number.MAX_SAFE_INTEGER)
        const size=Number(url.searchParams.get('limit')??20)
        if(!Number.isSafeInteger(before)||before<1||!Number.isInteger(size)||size<1||size>50)return fail(400,'Use a positive cursor and limit 1 to 50')
        return reply(200,load(7)(db,room,before,size))
      }
      if(id||req.method!=='POST')return fail(405,'Unsupported method',{Allow:id?'GET':'GET, POST'})
      if(req.headers['content-type']?.split(';')[0].trim().toLowerCase()!=='application/json')return fail(415,'Use application/json')
      const key=req.headers['idempotency-key']
      if(!key||!/^[A-Za-z0-9_-]{1,64}$/.test(key))return fail(400,'Provide a send key, 1 to 64 letters, digits, dashes or underscores')
      const chunks=[];let length=0
      for await(const chunk of req){
        length+=chunk.length
        if(length>8192)return fail(413,'Request too large')
        chunks.push(chunk)
      }
      let data
      try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return fail(400,'Invalid JSON')}
      if(typeof data?.body!=='string'||!data.body.trim()||data.body.length>500)return fail(422,'Use a message of 1 to 500 characters')
      const result=commitSend(db,load,room,user,key,data.body)
      if(result.denied)return fail(403,'Membership required')
      const dto=load(15)(result)
      if(result.created)publish(result.row)
      return reply(dto.status,dto.body,dto.location?{Location:dto.location}:{})
    }catch(e){
      if(log)console.error(e.message)
      if(!res.headersSent)fail(500,'Exercise failed. Check the local terminal.')
      else res.destroy()
    }
  })
  server.stop=()=>new Promise(resolve=>{
    for(const c of clients)c.res.end()
    server.close(resolve)
    server.closeAllConnections()
  })
  return server
}
module.exports={createServer}
