import http from 'node:http';
let store = {};
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Methods', '*');
  if (req.method === 'OPTIONS') { res.end(); return; }
  const key = req.url;
  if (req.method === 'POST') { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => { store[key] = b; res.end('ok ' + b.length); }); }
  else res.end(store[key] ?? 'null');
}).listen(8082, '127.0.0.1');
