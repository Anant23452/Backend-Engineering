module.exports = function handle(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return 422
  if (Object.keys(x).length !== 1 || typeof x.body !== 'string') return 422
  const size = [...x.body.trim()].length
  return size >= 1 && size <= 5 ? 200 : 422
}
