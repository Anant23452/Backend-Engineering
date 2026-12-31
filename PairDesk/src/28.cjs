module.exports = function handle(x) {
  if (x.used !== false || !x.expected || x.state !== x.expected) return 'reject'
  if (x.verified !== true || x.nonceOK !== true) return 'reject'
  return 'establish'
}
