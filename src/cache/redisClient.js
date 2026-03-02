const { createClient } = require('redis');

const cacheClient = createClient({
    url: process.env.CACHE_REDIS_URL || 'redis://localhost:6379',
    socket: { reconnectStrategy: (retries) => Math.min(retries * 50, 2000) },
});

cacheClient.on('error', (err) => console.error(err));

module.exports = cacheClient;
