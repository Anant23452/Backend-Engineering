// a = Cold starts per 100, b = Startup cost (ms)
// Output order: Average (ms),p95 (ms)
function simulate(a, b) {
  return [40+a*b/100,40+(a>5?b:0)]
}
console.log(simulate(10, 400))
console.log(simulate(5,400))
