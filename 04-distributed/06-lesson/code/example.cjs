// a = Partitions, b = Group consumers
// Output order: Active,Idle,Max records per sec
function simulate(a, b) {
  return [Math.min(a,b),Math.max(0,b-a),50*Math.min(a,b)]
}
console.log(simulate(3, 8))
console.log(simulate(6,6))
