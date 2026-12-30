// a = Concurrent increments, b = Atomic increment
// Output order: Final count,Lost updates
function simulate(a, b) {
  return [10+(b?a:1),b?0:a-1]
}
console.log(simulate(5, 0))
console.log(simulate(20,1))
