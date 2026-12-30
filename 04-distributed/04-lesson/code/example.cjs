// a = Arrival rate, b = Workers
// Output order: Backlog after 10s,Capacity per sec
function simulate(a, b) {
  return [Math.max(0,a-20*b)*10,20*b]
}
console.log(simulate(90, 2))
console.log(simulate(90,5))
