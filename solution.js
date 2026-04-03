const http = require("http");

const port = Number(process.argv[2]) || 3000;

function sendText(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
  });
  res.end(body);
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

function parseNumber(searchParams, key) {
  if (!searchParams.has(key)) {
    return null;
  }

  const rawValue = searchParams.get(key);
  if (rawValue === null || rawValue.trim() === "") {
    return null;
  }

  const value = Number(rawValue);
  return Number.isFinite(value) ? value : null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/") {
    sendText(res, 200, "Welcome to Manual HTTP Router");
    return;
  }

  if (req.method === "GET" && url.pathname === "/time") {
    sendJson(res, 200, { now: new Date().toISOString() });
    return;
  }

  if (req.method === "GET" && url.pathname === "/echo") {
    sendText(res, 200, url.searchParams.get("msg") || "");
    return;
  }

  if (req.method === "GET" && url.pathname === "/sum") {
    const a = parseNumber(url.searchParams, "a");
    const b = parseNumber(url.searchParams, "b");

    if (a === null || b === null) {
      sendJson(res, 400, { error: "Invalid numbers" });
      return;
    }

    sendJson(res, 200, { sum: a + b });
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(port);
