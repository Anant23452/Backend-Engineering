module.exports = function handle(x) {
  if (x.disabled) return 'login'
  if (x.valid) return 'use'
  if (!x.grant) return 'login'
  return x.inFlight ? 'wait' : 'renew'
}
