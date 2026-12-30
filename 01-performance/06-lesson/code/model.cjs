// a = Hits per 100, b = Miss penalty (ms)
// Output order: Source reads,Mean (ms),p95 (ms)
function simulate(a, b) {
  return [100-a,5+(100-a)*b/100,a>=95?5:5+b]
}
console.log(simulate(80, 200))
console.log(simulate(90,200))