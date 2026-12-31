// Decode newline-delimited UTF-8 records. Each connection gets its own decoder.
module.exports = function decoder(onLine) {
  const {StringDecoder}=require('node:string_decoder')
  const utf8=new StringDecoder('utf8')
  let rest=''
  return chunk => {
    const pieces=(rest+utf8.write(chunk)).split('\n')
    pieces.pop(); rest=''
    if (rest.length>4096 || pieces.some(x=>x.length>4096)) throw Error('Frame too large')
    for(const line of pieces) onLine(line)
  }
}
