module.exports = function handle(x) {
  return x.incoming.filter(id => !x.seen.includes(id))
}
