/*
 * Shows the finished site on this computer only, exactly as it will be live.
 * Run from the site folder:  npm run preview   (builds first, then prints a
 * local address). Stop it with Ctrl+C. Nothing is uploaded.
 */
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".ico": "image/x-icon", ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".woff2": "font/woff2",
};

http
  .createServer(async (req, res) => {
    const send = async (code, file) => {
      const body = await readFile(file);
      res.writeHead(code, {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(body);
    };
    try {
      const url = new URL(req.url, "http://localhost");
      let file = path.join(root, decodeURIComponent(url.pathname));
      if (file !== root && !file.startsWith(root + path.sep)) throw new Error("outside");
      if ((await stat(file)).isDirectory()) {
        if (!url.pathname.endsWith("/")) {
          res.writeHead(301, { Location: url.pathname + "/" + url.search });
          return res.end();
        }
        file = path.join(file, "index.html");
      }
      await send(200, file);
    } catch {
      try {
        await send(404, path.join(root, "404.html"));
      } catch {
        res.writeHead(404).end("Not found");
      }
    }
  })
  .on("error", (e) => {
    console.error(e.code === "EADDRINUSE" ? `Port ${port} is in use. Close the other preview first.` : e);
    process.exit(1);
  })
  .listen(port, "127.0.0.1", () => console.log(`\n  Preview: http://localhost:${port}\n  Stop with Ctrl+C\n`));
