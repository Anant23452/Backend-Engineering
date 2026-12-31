// PairDesk uses a globally unique, increasing ID as its complete sort key.
module.exports = function history(db, room, before, size) {
  const found = db.prepare(`
    SELECT id,room,sender,body FROM messages
    WHERE room=? AND deleted=0 AND id<?
    ORDER BY id DESC LIMIT ?
  `).all(room,before,size+1)
  const items = found.slice(0,size)
  const next = found.length>size ? items.at(-1).id : null
  return {items,next}
}
