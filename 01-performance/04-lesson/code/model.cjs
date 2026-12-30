// a = Messages per room, b = Index
// Output order: Docs examined,Rows returned,Rows to sort
function simulate(a, b) {
  return [b===2?20:b?a:100*a,20,b===2?0:a]
}
console.log(simulate(500, 0))
console.log(simulate(1000,2))