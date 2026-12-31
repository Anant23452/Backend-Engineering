module.exports = function handle(x) {
  return x.denied === false && x.actor === 'mailer' &&
    x.action === 'send' && x.resource === 'chat-notices' &&
    ['staging','prod'].includes(x.environment) && x.target === x.environment
}
