module.exports = function handle(x) {
  if (!/^\/rooms\/[1-9][0-9]*\/messages$/.test(x.path)) return 404
  if (!['GET','POST'].includes(x.method)) return 405
  if (!x.signedIn) return 401
  return x.credits > 0 ? 200 : 429
}
