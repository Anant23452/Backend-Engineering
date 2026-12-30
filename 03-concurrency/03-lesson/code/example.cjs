// a = Remote wait (ms), b = Overlap enabled
// Output order: Serial ms,Elapsed ms
function simulate(a, b) {
  return [a+60,b?Math.max(60,a):a+60]
}
console.log(simulate(150, 0))
console.log(simulate(150,1))
