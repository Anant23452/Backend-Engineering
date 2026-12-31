module.exports = function handle(x) {
  return x.signedIn ? 202 : 401
}
