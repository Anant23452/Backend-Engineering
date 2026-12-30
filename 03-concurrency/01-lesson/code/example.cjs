// a = Reads, b = Concurrent reads
// Output order: Sequential ms,Bounded ms
function simulate(a, b) {
  return [a*80,Math.ceil(a/b)*80]
}
console.log(simulate(12, 1))
console.log(simulate(12,4))
