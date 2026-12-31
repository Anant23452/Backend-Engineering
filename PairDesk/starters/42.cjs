module.exports = function handle(x) {
  return x.body ? 'create' : 'invalid'
}
