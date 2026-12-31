module.exports = function handle(x) {
  return x.saved ? 'caught-up' : 'storage'
}
