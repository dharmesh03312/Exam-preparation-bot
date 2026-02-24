const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const target = process.env.BACKEND_URL || 'http://localhost:8000';

app.use('/api', createProxyMiddleware({ target, changeOrigin: true }));

app.use(express.static(path.join(__dirname, 'build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Proxy server running on ${port}, proxying to ${target}`));



