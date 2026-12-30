// a = Transfers, b = Ordered locking
// Output order: Completed,Blocked
function simulate(a, b) {
  return [b?a:0,b?0:a]
}
console.log(simulate(8, 0))
console.log(simulate(8,1))
