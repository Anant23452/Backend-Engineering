module.exports = function handle(x) {
  const known = new Set(x.seen)
  const jobs = []
  for (const id of x.incoming) {
    if (known.has(id)) continue
    known.add(id)
    jobs.push(id)
  }
  return jobs
}
