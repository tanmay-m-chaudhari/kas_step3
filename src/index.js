const express = require('express');
const db = require('./infrastructure/database');

const app = express();
app.use(express.json());

app.get('/users', async (req, res) => {
    const { rows } = await db.query('SELECT id, email FROM users LIMIT 10');
    res.json(rows);
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
