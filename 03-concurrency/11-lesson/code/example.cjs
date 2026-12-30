// a = Pause (ms), b = Fencing enabled
// Output order: Accepted writes,Stale overwrites
function simulate(a, b) {
  return [a<=100?1:b?1:2,a>100&&!b?1:0]
}
console.log(simulate(200, 0))
console.log(simulate(200,1))
