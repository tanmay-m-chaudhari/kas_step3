const { createClient } = require('redis');

module.exports = async () => {
    const client = createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379',
    });
    client.on('error', (err) => console.error(err));
    await client.connect();
    return client;
};
