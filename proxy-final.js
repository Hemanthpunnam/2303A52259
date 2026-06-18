const http = require("http");

function makeRequest(urlPath, token, res, redirectCount = 0) {
  if (redirectCount > 5) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Too many redirects" }));
    return;
  }

  const options = {
    hostname: "4.224.186.213",
    port: 80,
    path: urlPath,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  console.log(`Request to: ${options.path} (redirect: ${redirectCount})`);

  const proxyReq = http.request(options, (proxyRes) => {
    console.log(`Response: ${proxyRes.statusCode}`);

    if (proxyRes.statusCode === 301 || proxyRes.statusCode === 302) {
      const location = proxyRes.headers.location;
      console.log(`Redirect to: ${location}`);
      makeRequest(location, token, res, redirectCount + 1);
      return;
    }

    let data = "";
    proxyRes.on("data", (chunk) => {
      data += chunk;
    });

    proxyRes.on("end", () => {
      console.log(`Data length: ${data.length}`);
      res.writeHead(proxyRes.statusCode, { "Content-Type": "application/json" });
      res.end(data);
    });
  });

  proxyReq.on("error", (error) => {
    console.error("Error:", error.message);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: error.message }));
  });

  proxyReq.setTimeout(5000);
  proxyReq.end();
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  const token = "2303a52222";
  const path = `/evaluation-service/notifications${req.url}`;

  makeRequest(path, token, res);
});

server.listen(5000, () => {
  console.log("Proxy on http://localhost:5000");
});
