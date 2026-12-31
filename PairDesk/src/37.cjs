module.exports = function handle(x) {
  if (x.allowed !== true) return 'forbidden'
  return x.committed === true ? 'saved' : 'pending'
}
