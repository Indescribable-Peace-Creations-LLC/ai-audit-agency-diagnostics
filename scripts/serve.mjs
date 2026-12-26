import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function safeJoin(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const resolved = path.normalize(path.join(dist, decoded));
  if (!resolved.startsWith(dist)) return null;
  return resolved;
}

function resolveFile(urlPath) {
  const direct = safeJoin(urlPath);
  if (!direct) return null;
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  const asIndex = path.join(direct, "index.html");
  if (existsSync(asIndex)) return asIndex;
  if (!path.extname(direct)) {
    const htmlFile = `${direct}.html`;
    if (existsSync(htmlFile)) return htmlFile;
  }
  return path.join(dist, "index.html");
}

const server = createServer((req, res) => {
  const file = resolveFile(req.url || "/");
  if (!file || !existsSync(file)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  const ext = path.extname(file);
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  createReadStream(file).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Serving ${dist} at http://${host}:${port}`);
});
