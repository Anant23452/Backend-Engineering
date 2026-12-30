// a = Delivered messages, b = Ack after processing
// Output order: Requeued,Lost work
function simulate(a, b) {
  return [b?a/2:0,b?0:a/2]
}
console.log(simulate(12, 0))
console.log(simulate(20,1))
