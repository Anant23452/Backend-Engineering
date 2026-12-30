// a = Peak requests per sec, b = Instances
// Output order: Load per node,Utilization (%)
function simulate(a, b) {
  return [a/b,a/b]
}
console.log(simulate(500, 5))
console.log(simulate(700,10))
