// a = Nodes, b = Failed nodes
// Output order: Capacity per sec,Unserved per sec
function simulate(a, b) {
  return [Math.max(0,a-b)*100,Math.max(0,250-Math.max(0,a-b)*100)]
}
console.log(simulate(3, 1))
console.log(simulate(4,1))
