// a = Stuck requests, b = Dependency slots
// Output order: Blocked slots,Other slots
function simulate(a, b) {
  return [Math.min(a,b),30-Math.min(a,b)]
}
console.log(simulate(30, 30))
console.log(simulate(30,10))
