// a = Uploads, b = Permits
// Output order: Elapsed ms,Excess slots
function simulate(a, b) {
  return [Math.ceil(a/b)*100,Math.max(0,Math.min(a,b)-3)]
}
console.log(simulate(12, 1))
console.log(simulate(12,3))
