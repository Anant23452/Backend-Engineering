// Apply committed, ordered events to a second SQLite database in this lab.
// A single contiguous source emits sequence numbers beginning at one.
module.exports = function apply(replica, events) {
  replica.exec('BEGIN IMMEDIATE')
  try {
    let pos = replica.prepare('SELECT pos FROM watermark').get().pos
    for (const event of events) {
      if (event.seq<=pos) continue
      // TODO Detect a gap before applying a later event.
      replica.prepare('INSERT INTO copies VALUES(?,?)').run(event.seq,event.text)
      pos=event.seq
    }
    replica.prepare('UPDATE watermark SET pos=?').run(pos)
    replica.exec('COMMIT')
    return pos
  } catch (error) {
    replica.exec('ROLLBACK')
    throw error
  }
}
