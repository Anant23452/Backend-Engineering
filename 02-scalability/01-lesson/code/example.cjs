// a = Instances, b = Shared store
// Output order: Session hits,Missed sessions
function simulate(a, b) {
  return [b?120:120/a,b?0:120-120/a]
}
console.log(simulate(3, 0))
console.log(simulate(4,1))
