// Input positions are integers from 0 to 99. Owners have unique sorted tokens.
module.exports = function route(position, owners) {
  if (!owners.length) throw Error('Empty ring')
  const owner = owners.find(item => item.token>=position)
  return (owner ?? owners[0]).name
}
