// A partial ordered index contains only visible messages.
module.exports = function createIndex(db) {
  db.exec(`
    CREATE INDEX IF NOT EXISTS by_room
    ON messages(id DESC,room) WHERE deleted=0
  `)
}
