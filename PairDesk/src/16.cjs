module.exports = function handle(x) {
  const names = new Map(x.rows.map(r => [r.id, r.name]))
  return x.ids.map(id => names.get(id) ?? null)
}
