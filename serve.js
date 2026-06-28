const http = require("http");
const fs = require("fs");
const path = require("path");

const dir = "out";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url).split("?")[0];
  if (p === "/") p = "index.html";
  else if (!path.extname(p)) p = p.replace(/\/$/, "") + ".html";

  let u = path.join(dir, p);
  if (!fs.existsSync(u) || fs.statSync(u).isDirectory()) {
    u = path.join(dir, "404.html");
  }

  const ext = path.extname(u);
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(u).pipe(res);
});

srv.listen(8080, () => console.log("serving out on http://localhost:8080"));
