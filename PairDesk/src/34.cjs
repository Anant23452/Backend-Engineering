module.exports = function handle(x) {
  if (x.member !== true || x.sameRoom !== true) return 'hidden'
  if (!['cards','images'].includes(x.provider)) return 'blocked'
  if (x.egressOK !== true || x.redirected !== false) return 'blocked'
  return 'preview'
}
