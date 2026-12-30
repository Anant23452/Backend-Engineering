-- KEYS[1] = one user and operation; ARGV = capacity, tokens/second
local cap, rate = tonumber(ARGV[1]), tonumber(ARGV[2])
if not cap or not rate or cap < 1 or rate <= 0 then
  return redis.error_reply('Invalid bucket configuration')
end
local clock = redis.call('TIME')
local now = tonumber(clock[1])*1000 + math.floor(tonumber(clock[2])/1000)
local old = redis.call('HMGET', KEYS[1], 'tokens', 'at')
local at = tonumber(old[2]) or now
now = math.max(at, now)
local tokens = math.min(cap, (tonumber(old[1]) or cap) + (now-at)*rate/1000)
local ok, delay = 0, 0
if tokens >= 1 then
  ok = 1
  tokens = tokens - 1
else
  delay = math.ceil((1-tokens)*1000/rate)
end
redis.call('HSET', KEYS[1], 'tokens', tostring(tokens), 'at', now)
redis.call('PEXPIRE', KEYS[1], math.ceil(cap*1000/rate))
return {ok, math.floor(tokens), delay}
