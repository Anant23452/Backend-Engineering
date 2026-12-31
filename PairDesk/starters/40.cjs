module.exports = function handle(x) {
  return x.nodes[x.turn % x.nodes.length]?.id ?? null
}
