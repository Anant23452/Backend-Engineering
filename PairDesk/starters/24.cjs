module.exports = function handle(x) {
  return x.first.status === 201 && x.again.status === 200
}
