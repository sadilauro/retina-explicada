// Sirve esta carpeta en la wifi de casa para abrir la app desde el iPhone o el iPad.
// Uso:  node probar-en-movil.js     (Ctrl+C para parar)
// Solo lectura: no acepta subidas ni sale de esta carpeta.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const raiz = __dirname, puerto = 8080;
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.md': 'text/plain; charset=utf-8' };
http.createServer((q, r) => {
  if (q.method !== 'GET' && q.method !== 'HEAD') { r.writeHead(405); return r.end(); }
  const ruta = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const f = path.join(raiz, ruta === '/' ? 'index.html' : ruta);
  if (!f.startsWith(raiz + path.sep) || path.basename(f) === 'probar-en-movil.js') { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); return r.end('No existe'); }
    r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    r.end(d);
  });
}).listen(puerto, '0.0.0.0', () => {
  console.log('Abra en el iPhone (misma wifi que este ordenador):');
  for (const lista of Object.values(os.networkInterfaces())) for (const i of lista)
    if (i.family === 'IPv4' && !i.internal) console.log('  http://' + i.address + ':' + puerto);
});
