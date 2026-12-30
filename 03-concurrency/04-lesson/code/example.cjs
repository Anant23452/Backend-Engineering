// a = Read duration (ms), b = Nonblocking mode
// Output order: Probe wait ms,Read ms
function simulate(a, b) {
  return [b?0:a-10,a]
}
console.log(simulate(200, 0))
console.log(simulate(200,1))
