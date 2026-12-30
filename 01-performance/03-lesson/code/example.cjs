const ids = ['b','a','b','gone']
const unique = [...new Set(ids)]
const rows = [{id:'a',name:'A'}, {id:'b',name:'B'}]
const byId = new Map(rows.map(r => [r.id, r.name]))
console.log(unique, ids.map(id => byId.get(id) ?? 'Deleted'))
