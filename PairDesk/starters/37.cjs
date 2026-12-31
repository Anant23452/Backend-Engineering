module.exports = function handle(x) {
  return x.pushed ? 'saved' : 'pending'
}
