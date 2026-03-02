const express = require('express');
const { connect: connectMongo, User } = require('./db/mongo');
const cassClient = require('./db/cassandra');

const app = express();
app.use(express.json());

app.get('/users', async (req, res) => {
    const users = await User.find().limit(10);
    res.json(users);
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

async function start() {
    await connectMongo();

    cassClient.connect()
        .then(() => console.log('Secondary store connected'))
        .catch((err) => console.warn('Secondary store unavailable:', err.message));

    app.listen(process.env.PORT || 3000, () => {
        console.log('Service started');
    });
}

start().catch(console.error);
