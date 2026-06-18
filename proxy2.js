const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const token = '2303a52222';
  const path = /evaluation-service/notificationsConvertTo-Json{req.url};

  console.log(Proxying: ConvertTo-Json{req.method} ConvertTo-Json{path});

  const options = {
    hostname: '4.224.186.213',
    port: 80,
    path: path,
    method: req.method,
    headers: {
      'Authorization': Bearer ConvertTo-Json{token},
    },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    console.log(Remote returned: ConvertTo-Json{proxyRes.statusCode});
    let data = '';

    proxyRes.on('data', (chunk) => {
      data += chunk;
    });

    proxyRes.on('end', () => {
      console.log(Data: ConvertTo-Json{data.substring(0, 200)});
      res.writeHead(proxyRes.statusCode, { 'Content-Type': 'application/json' });
      res.end(data);
    });
  });

  proxyReq.on('error', (error) => {
    console.error('Error:', error.message);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: error.message }));
  });

  proxyReq.end();
});

server.listen(5000, () => {
  console.log('Proxy on http://localhost:5000');
});
