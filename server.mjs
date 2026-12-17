import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve(process.cwd(), 'dist');
const port = Number(process.env.PORT || process.env.SERVER_PORT || 8080);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.exe': 'application/octet-stream',
  '.gif': 'image/gif',
  '.htm': 'text/html; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.zip': 'application/zip'
};

createServer((request, response) => {
  if ((request.headers.host || '').toLowerCase().split(':')[0].endsWith('.hostingersite.com')) {
    response.setHeader('X-Robots-Tag', 'noindex, nofollow')
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    if (pathname.includes('\0')) throw new Error('Invalid path');
  } catch {
    response.writeHead(400).end('Invalid URL');
    return;
  }
  // Direct old bookmarks to the current support service instead of the retired client.
  if (pathname.toLowerCase() === '/downloads/simply-support.exe') {
    response.writeHead(302, { Location: 'https://pleasehelpus.co.uk/', 'Cache-Control': 'no-store' }).end();
    return;
  }
  const relative = normalize(pathname).replace(/^([/\\])+/, '');
  let file = resolve(root, relative || 'index.html');

  if (file !== root && !file.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }

  if (/\.(exe|zip)$/i.test(file)) {
    response.setHeader('Content-Disposition', 'attachment');
    response.setHeader('X-Content-Type-Options', 'nosniff');
  }
  response.writeHead(200, {
    'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': extname(file).match(/\.(?:htm|html)$/i) ? 'no-cache' : 'public, max-age=86400'
  });
  createReadStream(file).pipe(response);
}).listen(port, '0.0.0.0', () => {
  console.log(`Postcode Lite listening on port ${port}`);
});
