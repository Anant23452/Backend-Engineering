module.exports = function handle(x) {
  if (x.from === x.to) return true
  if (x.surface !== 'public') return false
  return (x.from === 'chat' && x.to === 'connections') ||
    (x.from === 'notifications' && x.to === 'chat')
}
