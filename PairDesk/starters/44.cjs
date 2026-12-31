module.exports = function handle(x) {
  return x.action === 'accept' ? 'accepted' : 'declined'
}
