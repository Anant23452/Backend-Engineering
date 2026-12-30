// a = Requests per second, b = Fast server share (%)
// Output order: Fast load (%),Slow load (%)
function simulate(a, b) {
  return [a*b/120,a*(100-b)/60]
}
console.log(simulate(150, 50))
console.log(simulate(150,70))
