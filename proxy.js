const http = require("http");
const https = require("https");
const url = require("url");

const REMOTE_API_BASE =
  "http://4.224.186.213/evaluation-service/notifications";

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  const remoteUrl = `${REMOTE_API_BASE}${req.url}`;
  const token = "2303a52222";

  console.log(`Proxying: ${remoteUrl}`);

  const options = {
    hostname: "4.224.186.213",
    path: `/evaluation-service/notifications${req.url}`,
    method: req.method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    let data = "";

    proxyRes.on("data", (chunk) => {
      data += chunk;
    });

    proxyRes.on("end", () => {
      try {
        const jsonData = JSON.parse(data);
        res.writeHead(proxyRes.statusCode, {
          "Content-Type": "application/json",
        });
        res.end(JSON.stringify(jsonData));
      } catch (e) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON from remote API" }));
      }
    });
  });

  proxyReq.on("error", (error) => {
    console.error("Proxy error:", error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: error.message }));
  });

  proxyReq.end();
});

server.listen(5000, () => {
  console.log("CORS Proxy running on http://localhost:5000");
});
