// The database also enforces a composite foreign key for historical sends.
module.exports = function allowed(db, room, userId) {
  return Boolean(db.prepare(`
    SELECT 1 FROM members
    WHERE user_id=? AND room=? AND active=1
  `).get(userId,room))
}
