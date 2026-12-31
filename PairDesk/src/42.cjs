module.exports = function handle(x) {
  if (x.member !== true) return 'forbidden'
  if (typeof x.body !== 'string') return 'invalid'
  const body = x.body.trim()
  if (body.length < 1 || body.length > 80) return 'invalid'
  return x.duplicate === true ? 'existing' : 'create'
}
