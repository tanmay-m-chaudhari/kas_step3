const express = require('express');
const initDb      = require('./config/db');
const initCache   = require('./config/cache');
const initQueue   = require('./config/queue');
const initSearch  = require('./config/search');
const initStorage = require('./config/storage');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

async function bootstrap() {
    await initDb();
    await initCache();
    await initQueue();
    initSearch();
    initStorage();

    app.listen(process.env.PORT || 3000, () => {
        console.log('Server started');
    });
}

bootstrap().catch(console.error);
