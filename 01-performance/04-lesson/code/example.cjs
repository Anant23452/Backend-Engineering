const docs = Array.from({length:100}, (_,i) => ({room:i%2,t:i}))
const ordered = docs.filter(d => d.room===1).sort((a,b)=>b.t-a.t)
console.log(ordered.slice(0,3).map(d => d.t))
