const express = require('express');
const dataRoute = require('./routes/data');

const app = express();
app.use(express.json());

app.get('/data', dataRoute);
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
