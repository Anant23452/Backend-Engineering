const p95 = durations => {
  if (!durations.length) return null
  const sorted = [...durations].sort((a,b) => a-b)
  return sorted[Math.ceil(sorted.length * .95)-1]
}
console.log(p95([...Array(94).fill(200), ...Array(6).fill(850)]))
