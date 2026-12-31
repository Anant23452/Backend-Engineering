// Observe the access path without depending on SQLite plan node IDs.
module.exports = function inspect(db, room, limit) {
  const query = 'SELECT id,body FROM messages WHERE room=? AND deleted=0 ORDER BY id+0 DESC LIMIT ?'
  const plan = db.prepare('EXPLAIN QUERY PLAN '+query)
    .all(room,limit).map(row => row.detail)
  const ids = db.prepare(query).all(room,limit).map(row => row.id)
  return {plan,ids}
}
