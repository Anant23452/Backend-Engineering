const burst = 24, pool = 8
const jobs = Array.from({length:burst}, (_,i)=>{
  const wait = Math.floor(i / pool) * 50
  return {wait, finish:wait+50}
})
console.table(jobs.slice(-3))
