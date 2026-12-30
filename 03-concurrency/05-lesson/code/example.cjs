// a = CPU duration (ms), b = Chunk size (ms)
// Output order: Timer starts ms,Lateness ms
function simulate(a, b) {
  return [Math.min(a,Math.ceil(20/b)*b),Math.min(a,Math.ceil(20/b)*b)-20]
}
console.log(simulate(180, 180))
console.log(simulate(180,20))
