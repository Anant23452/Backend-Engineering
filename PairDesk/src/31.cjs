module.exports = function handle(x) {
  if (x.trusted !== true || x.nameOK !== true || x.validNow !== true) return 'block'
  if (!Number.isInteger(x.daysLeft) || x.daysLeft < 0) return 'block'
  return x.daysLeft <= 14 ? 'renew' : 'ready'
}
