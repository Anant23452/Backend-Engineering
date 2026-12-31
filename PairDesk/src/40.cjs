module.exports = function handle(x) {
  const pool = x.nodes.filter(n => n.ready === true && n.draining === false)
  if (!pool.length) return null
  return pool[x.turn % pool.length].id
}
