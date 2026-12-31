module.exports = function handle(x) {
  let state = 'none'
  let version = 0
  for (const e of x.events) {
    if (e.v !== version + 1) return 'invalid'
    if (state === 'none' && e.type === 'opened') state = 'pending'
    else if (state === 'pending' && ['accepted','declined'].includes(e.type)) state = e.type
    else return 'invalid'
    version = e.v
  }
  return state
}
