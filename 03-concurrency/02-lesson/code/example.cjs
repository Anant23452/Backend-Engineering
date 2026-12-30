// a = CPU jobs, b = Workers
// Output order: Compute ms,Total ms
function simulate(a, b) {
  return [100*Math.ceil(a/Math.min(4,b)),100*Math.ceil(a/Math.min(4,b))+5*b]
}
console.log(simulate(16, 1))
console.log(simulate(16,4))
