// a = Burst requests, b = Bucket capacity
// Output order: Admitted,Rejected
function simulate(a, b) {
  return [Math.min(a,b),Math.max(0,a-b)]
}
console.log(simulate(25, 20))
console.log(simulate(30,10))
