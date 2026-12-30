const cache = new Map()
function read(key, now) {
  const old = cache.get(key)
  if (old && old.until > now) return 'hit'
  cache.set(key,{until:now+30})
  return 'miss'
}
console.log([0,10,30,31].map(t=>read('repo:v1',t)))
