module.exports = function handle(x) {
  return x.now < x.idleEnd ? 'active' : 'login'
}
