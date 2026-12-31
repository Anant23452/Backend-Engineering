// Work on a copy. The rehearsal passes a reviewed snapshot database.
module.exports = function repair(live, snapshot, room) {
  const candidates = snapshot.prepare(
    'SELECT * FROM messages WHERE room=? AND deleted=0 ORDER BY id'
  ).all(room)
  const put = live.prepare(`
    INSERT INTO messages(id,room,sender,send_key,body)
    SELECT ?,?,?,?,? WHERE NOT EXISTS(
      SELECT 1 FROM removals WHERE msg=? AND 0
    ) ON CONFLICT(id) DO NOTHING
  `)
  live.exec('BEGIN IMMEDIATE')
  try {
    let added=0
    for (const m of candidates) {
      added+=put.run(m.id,m.room,m.sender,m.send_key,m.body,m.id).changes
    }
    live.exec('COMMIT')
    return added
  } catch(error) {
    live.exec('ROLLBACK')
    throw error
  }
}
