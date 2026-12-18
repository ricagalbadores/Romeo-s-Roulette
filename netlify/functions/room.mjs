import { getStore } from "@netlify/blobs";

const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store"
};

export default async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  const url = new URL(request.url);
  const room = (url.searchParams.get("room") || "001").replace(/[^0-9A-Za-z_-]/g, "").slice(0, 24);
  if (!room) return new Response(JSON.stringify({ error: "Invalid room" }), { status: 400, headers });
  const store = getStore("romeos-roulette-demo-rooms");
  const key = `room-${room}`;

  if (request.method === "GET") {
    const state = await store.get(key, { type: "json" });
    return new Response(JSON.stringify(state || {}), { status: 200, headers });
  }

  if (request.method === "POST") {
    let state;
    try {
      state = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers });
    }

    const clean = {
      balance: String(state.balance || "$1,000").slice(0, 24),
      bet: String(state.bet || "$0").slice(0, 24),
      lastWin: String(state.lastWin || "$0").slice(0, 24),
      result: String(state.result || "Waiting for bets").slice(0, 180),
      history: String(state.history || "").slice(0, 500),
      updatedAt: new Date().toISOString()
    };

    await store.setJSON(key, clean);
    return new Response(JSON.stringify({ ok: true, updatedAt: clean.updatedAt }), { status: 200, headers });
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { ...headers, allow: "GET, POST, OPTIONS" }
  });
};
