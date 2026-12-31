module.exports = function handle(x) {
  if (x.saved !== true) return 'storage'
  if (x.pending === 0) return 'caught-up'
  if (x.workerUp !== true) return 'worker'
  return x.oldestSec >= 30 ? 'lag' : 'in-flight'
}
