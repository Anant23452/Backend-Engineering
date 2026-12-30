// a = Reservations, b = Successful releases
// Output order: Still reserved,Released
function simulate(a, b) {
  return [Math.max(0,a-b),Math.min(a,b)]
}
console.log(simulate(8, 0))
console.log(simulate(12,12))
