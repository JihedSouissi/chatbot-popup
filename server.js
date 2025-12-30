// Simple static file server using Node's http
const http = require('http');
const fs = require('fs');
const path = require('path');
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  // decode URL-encoded paths (e.g. spaces -> %20)
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/index.html';

  // support requests for /images/... by mapping to /public/images/
  if (reqPath.startsWith('/images/')) reqPath = '/public' + reqPath;

  const filePath = path.join(__dirname, reqPath);
  const safePath = path.normalize(filePath);
  if (!safePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.readFile(safePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }
    const ext = path.extname(safePath);
    res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
    res.end(data);
  });
}).listen(port, () => console.log(`Server running at http://localhost:${port}`));
