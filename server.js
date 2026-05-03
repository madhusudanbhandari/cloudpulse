const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {

  if (req.url === '/' || req.url === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);

  } else if (req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'healthy',
      deployment: process.env.DEPLOY_TYPE || 'local',
      hostname: os.hostname(),
      node: process.version,
      timestamp: new Date().toISOString()
    }));

  } else if (req.url === '/api/process') {
    const start = Date.now();
    let result = 0;
    for (let i = 0; i < 200000; i++) result += Math.sqrt(i);
    const latency_ms = Date.now() - start;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      result: Math.round(result),
      latency_ms,
      deployment: process.env.DEPLOY_TYPE || 'local',
      message: `Computed in ${latency_ms}ms`
    }));

  } else if (req.url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      deployment_type: process.env.DEPLOY_TYPE || 'local',
      os: os.type(),
      os_release: os.release(),
      cpu_count: os.cpus().length,
      hostname: os.hostname(),
      node_version: process.version,
      uptime_seconds: Math.round(os.uptime())
    }));

  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`CloudPulse running at http://localhost:${PORT}`);
});