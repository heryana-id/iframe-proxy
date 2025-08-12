const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/proxy', createProxyMiddleware({
  changeOrigin: true,
  secure: false,
  target: '',
  router: (req) => {
    const url = req.query.url;
    return url || 'https://example.com';
  },
  pathRewrite: () => '',
  onProxyReq: (proxyReq) => {
    proxyReq.removeHeader('X-Frame-Options');
  },
  onProxyRes: (proxyRes) => {
    delete proxyRes.headers['x-frame-options'];
    delete proxyRes.headers['content-security-policy'];
  }
}));

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
