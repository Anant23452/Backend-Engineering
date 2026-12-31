module.exports = function handle(x) {
  if (!['sql','doc'].includes(x.source)) return null
  const messages = x.rows.map(row => x.source === 'sql'
    ? {id: row.id, body: row.body}
    : {id: row.seq, body: row.text})
  return messages.sort((a,b) => a.id - b.id)
}
