// a = Slow requests, b = Slow read (ms)
// Output order: Mean (ms),p95 (ms),p99 (ms)
function simulate(a, b) {
  return [200+a*(b-150)/100,a>=6?b+50:200,a>=2?b+50:200]
}
console.log(simulate(5, 800))
console.log(simulate(6,200))