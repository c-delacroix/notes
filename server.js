const http = require('http');
const https = require('https');
const os = require('os');

function egress() {
  return new Promise((resolve) => {
    const req = https.get('https://api.ipify.org?format=json', { timeout: 5000 }, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => resolve(d.trim()));
    });
    req.on('error', (e) => resolve('err:' + e.message));
    req.on('timeout', () => { req.destroy(); resolve('timeout'); });
  });
}

http.createServer(async (req, res) => {
  const ip = await egress();
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('ok host=' + os.hostname() + ' egress=' + ip + ' t=' + new Date().toISOString() + '\n');
}).listen(process.env.PORT || 3000, () => console.log('listening'));
