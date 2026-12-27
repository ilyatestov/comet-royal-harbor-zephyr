import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";

const file = "/workspace/artifacts/covers/SHAMONXE_Concrete_Bite_3000.jpg";
const size = statSync(file).size;

const page = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Concrete Bite — обложка</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background: #070708;
      color: #f4f7f8;
      font-family: system-ui, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 28px 16px 48px;
    }
    p { margin: 0 0 16px; letter-spacing: 0.14em; font-size: 12px; color: #c9d0d4; }
    img { width: min(92vw, 640px); height: auto; display: block; }
    a {
      margin-top: 22px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 52px;
      padding: 0 28px;
      background: #f4f7f8;
      color: #111;
      text-decoration: none;
      font-weight: 700;
      letter-spacing: 0.06em;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <p>SHAMONXE · CONCRETE BITE · 3000×3000 JPG</p>
  <img src="/cover.jpg" alt="Обложка Concrete Bite">
  <a href="/download">СКАЧАТЬ ОБЛОЖКУ</a>
</body>
</html>`;

createServer((req, res) => {
  const url = req.url?.split("?")[0] ?? "/";
  if (url === "/cover.jpg" || url === "/download") {
    const bytes = statSync(file).size;
    res.writeHead(200, {
      "Content-Type": "image/jpeg",
      "Content-Length": bytes,
      "Cache-Control": "no-store",
      ...(url === "/download"
        ? { "Content-Disposition": 'attachment; filename="SHAMONXE_Concrete_Bite_3000.jpg"' }
        : {}),
    });
    createReadStream(file).pipe(res);
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
}).listen(8080, "0.0.0.0");
