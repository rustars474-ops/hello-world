// Minimal static server for local preview: bun serve.mjs
const root = import.meta.dir;
const port = 57348;
const types = {
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

Bun.serve({
  hostname: "127.0.0.1",
  port,
  fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes("..")) return new Response("Bad request", { status: 400 });
    if (path === "/") path = "/index.html";
    const file = Bun.file(root + path);
    if (!file.size) return new Response("Not found", { status: 404 });
    const ext = path.slice(path.lastIndexOf("."));
    return new Response(file, {
      headers: { "content-type": types[ext] || "application/octet-stream" },
    });
  },
});

console.log(`serving ${root} on http://127.0.0.1:${port}`);
