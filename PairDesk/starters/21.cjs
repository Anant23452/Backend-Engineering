module.exports = function handle(x) {
  return x && x.body ? 200 : 422
}
