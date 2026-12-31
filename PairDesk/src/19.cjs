module.exports = function handle(x) {
  const {id,body} = x.row
  if (x.v === 1) return {id, text:body}
  if (x.v === 2) return {id, content:body}
  return {error:'unsupported'}
}
