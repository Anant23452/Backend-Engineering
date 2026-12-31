module.exports = function handle(x) {
  return x.verified ? 'establish' : 'reject'
}
