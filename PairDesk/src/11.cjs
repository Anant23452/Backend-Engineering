// Use only while body is authoritative and old writers have drained.
module.exports = function backfill(db, batchSize) {
  if (!Number.isSafeInteger(batchSize) || batchSize<1) throw Error('Invalid batch')
  const result = db.prepare(`
    UPDATE messages SET content=body
    WHERE id IN (
      SELECT id FROM messages WHERE content IS NOT body
      ORDER BY id LIMIT ?
    ) AND content IS NOT body
  `).run(batchSize)
  return result.changes
}
