// a = Isolated bookings, b = Require authority
// Output order: Refused,Excess bookings
function simulate(a, b) {
  return [b?a:0,b?0:a]
}
console.log(simulate(3, 0))
console.log(simulate(5,1))
