// Rebuild one derived preview from the authoritative messages.
module.exports = function rebuild(db, room) {
  const row = db.prepare(`
    SELECT id,body FROM messages WHERE room=? AND deleted=0
    ORDER BY body DESC LIMIT 1
  `).get(room)
  if (!row) return db.prepare('DELETE FROM previews WHERE room=?').run(room)
  return db.prepare(`
    INSERT INTO previews(room,msg,body) VALUES(?,?,?)
    ON CONFLICT(room) DO UPDATE SET msg=excluded.msg,body=excluded.body
  `).run(room,row.id,row.body)
}
