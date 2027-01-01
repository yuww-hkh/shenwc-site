const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = process.env.PORT || 3000;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (urlPath === '/') urlPath = '/index.html';
  // Site assets are referenced as /assets/<file> but stored flat in this repo.
  const name = path.basename(urlPath);
  const filePath = path.join(root, name);
  const isAsset = urlPath.startsWith('/assets/');
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // SPA fallback for non-asset routes.
      if (!isAsset && !path.extname(urlPath)) {
        fs.readFile(path.join(root, 'index.html'), (e2, html) => {
          if (e2) { res.writeHead(500); return res.end('error'); }
          res.writeHead(200, { 'Content-Type': types['.html'] });
          res.end(html);
        });
      } else {
        res.writeHead(404); res.end('not found');
      }
      return;
    }
    const headers = {
      'Content-Type': types[path.extname(name)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    };
    if (isAsset) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    res.writeHead(200, headers);
    res.end(data);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log('shenwc site listening on ' + port);
});
