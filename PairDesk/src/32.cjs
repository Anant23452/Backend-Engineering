module.exports = function handle(x) {
  if (x.sessionOK !== true) return 401
  if (x.origin !== 'https://app.example.test' || x.csrfOK !== true) return 403
  return x.member === true ? 204 : 403
}
