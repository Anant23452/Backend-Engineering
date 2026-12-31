module.exports = function handle(x) {
  return x.signedIn ? 200 : 401
}
