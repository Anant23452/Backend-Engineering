// Configure a new file-backed SQLite connection before starting transactions.
module.exports = function configure(db) {
  db.exec('PRAGMA journal_mode=DELETE')
  db.exec('PRAGMA synchronous=FULL')
  db.exec('PRAGMA foreign_keys=ON')
  db.exec('PRAGMA busy_timeout=2000')
}
