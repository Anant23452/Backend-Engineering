// a = Committed orders, b = Relay completions
// Output order: Pending,Published
function simulate(a, b) {
  return [Math.max(0,a-b),Math.min(a,b)]
}
console.log(simulate(15, 5))
console.log(simulate(25,25))
