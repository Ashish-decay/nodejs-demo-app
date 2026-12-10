const http = require("node:http");

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Hello from the Node.js demo app!");
      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;

  createServer().listen(port, () => {
    console.log(`App is running on port ${port}`);
  });
}

module.exports = { createServer };
