const express = require('express');
const sessionMiddleware = require('./middleware/session');
const cacheClient = require('./cache/redisClient');
const db = require('./db/postgres');

const app = express();
app.use(express.json());
app.use(sessionMiddleware);

cacheClient.connect().catch(console.error);

app.get('/health', async (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/cache-test', async (req, res) => {
    await cacheClient.set('ping', 'pong', { EX: 60 });
    const val = await cacheClient.get('ping');
    res.json({ result: val });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
