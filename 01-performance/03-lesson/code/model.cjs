// a = Chats, b = IDs per batch
// Output order: Loop calls,Batched calls,Time (ms)
function simulate(a, b) {
  return [1+a,1+Math.ceil(.75*a/b),8*(1+Math.ceil(.75*a/b))]
}
console.log(simulate(20, 1))
console.log(simulate(40,15))