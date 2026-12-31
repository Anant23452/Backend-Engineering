// Translate a database result into a resource representation.
const build = function response(result) {
  if (result.conflict) return {status:409,body:{error:'Send key conflict'}}
  const {row,created}=result
  return {
    status:created?201:200,
    location:'/rooms/'+row.room+'/messages/'+row.id,
    body:{id:row.id,room:row.room,sender:row.sender,body:row.body}
  }
}

const assert=require('node:assert/strict')
const row={room:7,id:44,sender:1,body:'Hello'}
const original=build({row,created:true})
const replay=build({row,created:false})
assert.equal(original.location,replay.location)
assert.equal(original.status,201)
assert.equal(replay.status,200)
assert.equal(build({conflict:true}).status,409)
console.log(original,replay)
