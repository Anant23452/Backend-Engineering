// Serialize once. A length header counts encoded bytes.
const build = function encode(value) {
  const text=JSON.stringify(value)
  return {text,headers:{
    'Content-Type':'application/json; charset=utf-8',
    'Content-Length':Buffer.byteLength(text,'utf8'),
    'Cache-Control':'no-store'
  }}
}

const assert=require('node:assert/strict')
for(const body of ['Hello','हैलो','Ready 🌱']){
  const {text,headers}=build({body})
  console.log(text,text.length,headers['Content-Length'])
  assert.equal(Buffer.from(text,'utf8').length,headers['Content-Length'])
}
