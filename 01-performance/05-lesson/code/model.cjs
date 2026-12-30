// a = Burst size, b = Connections
// Output order: Waves,Last wait (ms),Finish (ms)
function simulate(a, b) {
  return [Math.ceil(a/b),50*(Math.ceil(a/b)-1),50*Math.ceil(a/b)]
}
console.log(simulate(12, 4))
console.log(simulate(24,8))