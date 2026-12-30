// a = Servers, b = Shared adapter
// Output order: Live recipients,Missed recipients
function simulate(a, b) {
  return [b?120:120/a,b?0:120-120/a]
}
console.log(simulate(2, 0))
console.log(simulate(3,1))
