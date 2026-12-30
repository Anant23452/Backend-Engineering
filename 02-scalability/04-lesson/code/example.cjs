// a = Shards, b = Copies per shard
// Output order: Writes per primary,Reads per copy,Total nodes
function simulate(a, b) {
  return [400/a,1200/(a*b),a*b]
}
console.log(simulate(1, 1))
console.log(simulate(4,2))
