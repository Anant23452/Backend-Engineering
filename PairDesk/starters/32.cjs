module.exports = function handle(x) {
  return x.sessionOK ? 204 : 401
}
