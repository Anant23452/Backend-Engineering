// a = Hits per 100, b = Origin penalty (ms)
// Output order: Origin requests,Average (ms)
function simulate(a, b) {
  return [100-a,20+(100-a)*b/100]
}
console.log(simulate(50, 200))
console.log(simulate(90,200))
