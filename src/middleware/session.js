const session = require('express-session');
const RedisStore = require('connect-redis').default;
const { createClient } = require('redis');

const sessionClient = createClient({
    url: process.env.SESSION_REDIS_URL || 'redis://localhost:6380',
    socket: { reconnectStrategy: (retries) => Math.min(retries * 50, 2000) },
});

sessionClient.on('error', (err) => console.error(err));

sessionClient.connect();

const sessionMiddleware = session({
    store: new RedisStore({ client: sessionClient }),
    secret: process.env.SESSION_SECRET || 'change-me-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 86400000 },
});

module.exports = sessionMiddleware;
