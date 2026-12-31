module.exports = function handle(x) {
  switch (x.purpose) {
    case 'password': return 'password-hash'
    case 'private-export': return 'authenticated-encryption'
    case 'release': return 'signature'
    case 'internal-event': return 'mac'
    default: return 'reject'
  }
}
