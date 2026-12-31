// Return one row per active room, including rooms with zero messages.
module.exports = function inbox(db, userId) {
  return db.prepare(`
    SELECT v.room, count(m.id) AS total
    FROM members v LEFT JOIN messages m
      ON m.room=v.room AND m.deleted=0
    WHERE v.user_id=? AND v.active=1
    GROUP BY v.room ORDER BY v.room
  `).all(userId)
}
