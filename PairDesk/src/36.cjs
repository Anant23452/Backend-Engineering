module.exports = function handle(x) {
  if (x.signedIn !== true) return 401
  if (x.canExport !== true) return 403
  if (x.sameRoom !== true) return 404
  if (x.format !== 'summary') return 400
  if (x.quotaOK !== true) return 429
  return 202
}
