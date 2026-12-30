// a = Arrivals per second, b = Capacity per second
// Output order: Utilization (%),Mean (ms),In system
function simulate(a, b) {
  return [100*a/b,a<b?1000/(b-a):Infinity,a<b?a/(b-a):Infinity]
}
console.log(simulate(95, 100))
console.log(simulate(90,115))