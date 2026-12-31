module.exports = function handle(x) {
  return x.role === 'reviewer' && x.suspended === false &&
    typeof x.actorOrg === 'string' && x.actorOrg.length > 0 &&
    x.actorOrg === x.roomOrg && x.assigned === true
}
