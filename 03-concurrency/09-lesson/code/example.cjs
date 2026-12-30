// a = Simultaneous editors, b = Lock first
// Output order: Initial conflicts,Successful writes
function simulate(a, b) {
  return [b?0:a-1,b?a:1]
}
console.log(simulate(6, 0))
console.log(simulate(10,1))
