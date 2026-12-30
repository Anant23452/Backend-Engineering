// a = Work (ms), b = Respond on acceptance
// Output order: Response ms,Completion ms
function simulate(a, b) {
  return [b?30:a+30,a+30]
}
console.log(simulate(1500, 0))
console.log(simulate(2000,1))
