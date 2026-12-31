module.exports = function handle(x) {
  return x.events.at(-1)?.type ?? 'none'
}
