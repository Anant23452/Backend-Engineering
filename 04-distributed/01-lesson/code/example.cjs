// a = Replica lag (ms), b = Read after (ms)
// Output order: Version seen,Extra wait needed
function simulate(a, b) {
  return [b>=a?2:1,Math.max(0,a-b)]
}
console.log(simulate(250, 50))
console.log(simulate(250,250))
