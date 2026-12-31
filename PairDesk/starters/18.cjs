module.exports = function handle(x) {
  return x.seen.concat(x.history, x.live)
}
