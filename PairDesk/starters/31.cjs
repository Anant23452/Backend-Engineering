module.exports = function handle(x) {
  return x.daysLeft > 14 ? 'ready' : 'renew'
}
