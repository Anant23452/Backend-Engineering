module.exports = function handle(x) {
  const keep = result => ({applied:x.applied, preview:x.preview, result})
  if (x.seq <= x.applied) return keep('duplicate')
  if (x.seq !== x.applied + 1) return keep('gap')
  return {applied:x.seq, preview:x.text, result:'updated'}
}
