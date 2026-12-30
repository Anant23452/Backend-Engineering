// a = Attempts per layer, b = Retry layers
// Output order: Worst calls,Extra calls
function simulate(a, b) {
  return [a**b,a**b-1]
}
console.log(simulate(3, 3))
console.log(simulate(3,1))
