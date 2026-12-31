// Translate a database result into a resource representation.
module.exports = function response(result) {
  if (result.conflict) return {status:409,body:{error:'Send key conflict'}}
  const {row,created}=result
  return {
    status:created?201:200,
    location:'/rooms/'+row.room+'/messages/'+row.id,
    body:{id:row.id,room:row.room,sender:row.sender,body:row.body}
  }
}
