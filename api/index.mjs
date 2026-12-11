// Vercel serverless entry point for the read-only Think Tank room.
//
// The real room runs councils through the OpenCode CLI and writes session folders to
// disk. Vercel has neither, so this deployment is a viewer: it lists the seats, plays
// back finished councils, and answers the read-only endpoints the page needs. Every
// write endpoint returns a clear 403 instead of failing silently.
//
// The page itself and the portraits are served as static files from app/public by
// Vercel (see vercel.json). This function only handles /api/* and /healthz.
import { SEATS, BOARD, MODELS } from "./_data/seats.mjs";
import { SESSION_INDEX, SESSIONS } from "./_data/sessions.mjs";

const VIEWER_NOTE = "This is the read-only demo room. Run Think Tank locally with OpenCode to start a council or add a leader.";

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.end(JSON.stringify(body));
}

export default function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  // vercel.json rewrites /api/<route> to /api/index?route=<route> and /healthz to
  // ?route=healthz. When the function is called directly the path is already right.
  const route = url.searchParams.get("route");
  const p = route ? (route === "healthz" ? "/healthz" : `/api/${route.replace(/^\/+/, "")}`) : url.pathname;

  if (p === "/healthz") {
    res.statusCode = 200;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    return res.end("ok");
  }

  if (p === "/api/seats" && req.method === "GET") {
    return json(res, 200, {
      seats: SEATS,
      board: BOARD,
      models: MODELS,
      runner: "viewer",
      hasKey: false,
      chatModels: [],
      jobs: {},
    });
  }

  if (p === "/api/usage" && req.method === "GET") {
    return json(res, 200, { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, calls: 0 });
  }

  if (p === "/api/sessions" && req.method === "GET") {
    return json(res, 200, { sessions: SESSION_INDEX, running: null, live: null });
  }

  if (p.startsWith("/api/sessions/") && req.method === "GET") {
    const id = decodeURIComponent(p.slice("/api/sessions/".length));
    const session = SESSIONS[id];
    return session ? json(res, 200, session) : json(res, 404, { error: "not found" });
  }

  if (p === "/api/chat" && req.method === "GET") {
    return json(res, 200, { messages: [], running: false, sessionId: null });
  }

  if (p === "/api/chat/stream" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("content-type", "text/event-stream");
    res.setHeader("cache-control", "no-store");
    return res.end(': connected\n\ndata: {"type":"end"}\n\n');
  }

  // Everything else is a write: chat, adding leaders, running a council.
  if (req.method === "POST") {
    return json(res, 403, { error: VIEWER_NOTE });
  }

  return json(res, 404, { error: "not found", viewer: true });
}
