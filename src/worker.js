const { Pool } = require('pg');
const processData = require('./tasks/processData');

const pool = new Pool({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME     || 'core_db',
    user:     process.env.DB_USER     || 'admin',
    password: process.env.DB_PASSWORD || '',
    max: 5,
    idleTimeoutMillis: 30000,
});

setInterval(async () => {
    await processData(pool);
}, 5000);

processData(pool).catch(console.error);
