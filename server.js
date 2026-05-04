const express = require('express');
const os = require('os');
const serverless = require('serverless-http');

const app = express();

const PORT = process.env.PORT || 3000;

const client=require('prom-client');

const register = new client.Registry();

client.collectDefaultMetrics({ register });

// Homepage
app.get('/', (req, res) => {

  res.send(`
    <html>
      <head>
        <title>CloudPulse Serverless</title>
      </head>

      <body style="font-family: Arial; text-align:center; padding:40px;">
        <h1>☁️ CloudPulse Serverless Deployment</h1>
        <p>Running on AWS Lambda</p>

        <a href="/api/health">Health API</a><br><br>
        <a href="/api/info">System Info API</a><br><br>
        <a href="/api/process">Processing API</a>
      </body>
    </html>
  `);

});

// Health API
app.get('/api/health', (req, res) => {

  res.json({
    status: 'healthy',
    deployment: 'AWS Lambda',
    hostname: os.hostname(),
    node: process.version,
    timestamp: new Date().toISOString()
  });

});

// Processing API
app.get('/api/process', (req, res) => {

  const start = Date.now();

  let result = 0;

  for (let i = 0; i < 200000; i++) {
    result += Math.sqrt(i);
  }

  const latency_ms = Date.now() - start;

  res.json({
    status: 'ok',
    result: Math.round(result),
    latency_ms,
    deployment: 'AWS Lambda'
  });

});

// System Info API
app.get('/api/info', (req, res) => {

  res.json({
    deployment: 'AWS Lambda',
    os: os.type(),
    cpu_count: os.cpus().length,
    node_version: process.version,
    uptime_seconds: Math.round(os.uptime())
  });

});

// Local testing
app.listen(PORT, () => {
  console.log(`Server running locally on port ${PORT}`);
});

// Lambda export
module.exports.handler = serverless(app);