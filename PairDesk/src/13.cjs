// Serialize once. A length header counts encoded bytes.
module.exports = function encode(value) {
  const text=JSON.stringify(value)
  return {text,headers:{
    'Content-Type':'application/json; charset=utf-8',
    'Content-Length':Buffer.byteLength(text,'utf8'),
    'Cache-Control':'no-store'
  }}
}
