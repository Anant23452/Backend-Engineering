module.exports = function handle(x) {
  const id = v => Number.isSafeInteger(v) && v > 0
  return Array.isArray(x?.items) && (x.next === null || id(x.next)) &&
    x.items.every(m => id(m?.id) && typeof m.body === 'string')
}
