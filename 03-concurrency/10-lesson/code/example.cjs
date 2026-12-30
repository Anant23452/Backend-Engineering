// a = Committed change, b = Stable snapshot
// Output order: First read,Second read
function simulate(a, b) {
  return [100,b?100:100+a]
}
console.log(simulate(40, 0))
console.log(simulate(60,1))
