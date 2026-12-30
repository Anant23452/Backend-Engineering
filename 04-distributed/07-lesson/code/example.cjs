// a = Deliveries, b = Atomic deduplication
// Output order: Credits applied,Extra credits
function simulate(a, b) {
  return [b?1:a,b?0:a-1]
}
console.log(simulate(4, 0))
console.log(simulate(7,1))
