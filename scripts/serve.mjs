// Minimal static server for the `out/` export (no dependencies).
// Usage: node scripts/serve.mjs [port] [basePath]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const port = Number(process.argv[2] ?? 4173);
const basePath = process.argv[3] ?? "";
const root = join(process.cwd(), "out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".ico": "image/x-icon",
};

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  if (basePath && path.startsWith(basePath)) path = path.slice(basePath.length) || "/";
  let file = normalize(join(root, path));
  if (!file.startsWith(root)) return void res.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
  } catch {
    file = join(root, "404.html");
    res.statusCode = 404;
  }
  try {
    const body = await readFile(file);
    const ext = extname(file);
    res.setHeader("content-type", types[ext] ?? "application/octet-stream");
    // Gzip text like GitHub Pages does, so local Lighthouse runs are realistic.
    if ([".html", ".js", ".css", ".json", ".svg", ".txt"].includes(ext) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
      res.setHeader("content-encoding", "gzip");
      return void res.end(gzipSync(body));
    }
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
}).listen(port, () => console.log(`serving out/ on http://localhost:${port}${basePath}/`));
