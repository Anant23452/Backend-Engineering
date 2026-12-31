module.exports = function handle(x) {
  const {first, again, rows, events} = x
  return first.status === 201 && again.status === 200 &&
    Number.isSafeInteger(first.id) && first.id > 0 &&
    first.id === again.id && rows === 1 && events === 1
}
