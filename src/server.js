const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api', createProxyMiddleware({
    target: process.env.EXTERNAL_API_URL || 'http://upstream.internal.svc',
    changeOrigin: true,
    pathRewrite: { '^/api': '' },
}));

const PORT = process.env.APP_PORT || 8080;
app.listen(PORT, () => {
    console.log(`Gateway running on port ${PORT}`);
});
