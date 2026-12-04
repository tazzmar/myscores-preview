import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.MYSCORES_PORT || 4173);
const files = {
  "/": ["index.html", "text/html"], "/index.html": ["index.html", "text/html"],
  "/styles.css": ["styles.css", "text/css"], "/app.js": ["app.js", "text/javascript"],
  "/sources.js": ["sources.js", "text/javascript"], "/nfl.json": ["nfl.json", "application/json"]
};
createServer(async (request, response) => {
  const path = request.url.split("?")[0];
  const asset = Object.hasOwn(files, path) ? files[path] : null;
  if (!asset) { response.writeHead(404).end("Not found"); return; }
  try {
    const [name, type] = asset;
    const body = await readFile(new URL("../site/" + name, import.meta.url));
    response.writeHead(200, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-cache" }).end(body);
  } catch {
    response.writeHead(500).end("Asset unavailable");
  }
}).listen(port, "127.0.0.1", () => console.log("MyScores: http://127.0.0.1:" + port + "/"));
