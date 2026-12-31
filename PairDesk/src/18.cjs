module.exports = function handle(x) {
  const ids = new Set([...x.seen, ...x.history, ...x.live])
  return [...ids].sort((a,b) => a-b)
}
