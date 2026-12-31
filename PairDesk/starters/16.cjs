module.exports = function handle(x) {
  return x.rows.map(row => row.name)
}
