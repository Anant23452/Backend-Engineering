// Decode newline-delimited UTF-8 records. Each connection gets its own decoder.
const build = function decoder(onLine) {
  const {StringDecoder}=require('node:string_decoder')
  const utf8=new StringDecoder('utf8')
  let rest=''
  return chunk => {
    const pieces=(rest+utf8.write(chunk)).split('\n')
    rest=pieces.pop()
    if (rest.length>4096 || pieces.some(x=>x.length>4096)) throw Error('Frame too large')
    for(const line of pieces) onLine(line)
  }
}

const assert=require('node:assert/strict')
const input=Buffer.from('A🌱\nB\nC\n')
for(let split=1;split<input.length;split++){
  const lines=[]
  const push=build(line=>lines.push(line))
  push(input.subarray(0,split))
  push(input.subarray(split))
  assert.deepEqual(lines,['A🌱','B','C'])
}
console.log('All two-chunk splits passed')
