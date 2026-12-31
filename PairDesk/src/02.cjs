// The caller already owns a write transaction and checked membership.
module.exports = function send(db, room, sender, key, body) {
  const result = db.prepare(`
    INSERT INTO messages(room,sender,send_key,body) VALUES(?,?,?,?)
    ON CONFLICT(room,sender,send_key) DO NOTHING
  `).run(room,sender,key,body)
  const row = db.prepare(`
    SELECT id,room,sender,body,deleted FROM messages
    WHERE room=? AND sender=? AND send_key=?
  `).get(room,sender,key)
  if (row.deleted || row.body !== body) return {conflict:true}
  return {created:result.changes===1, row}
}
