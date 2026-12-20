// Общее для серверных функций Debavly: Redis (Upstash), счётчики, CORS, анонимный id посетителя.
import { createHash } from "node:crypto";

export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "https://archibailap2009-cmd.github.io,http://localhost:3000,http://127.0.0.1:8765")
  .split(",").map(s => s.trim()).filter(Boolean);

export const today = () => new Date().toISOString().slice(0, 10);

// ==== REDIS ====
// Upstash, подключённый через Vercel, может назвать переменные по-разному — понимаем оба варианта
function redisConf() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

// Несколько команд одним запросом. Возвращает массив результатов или null, если Redis недоступен.
export async function redis(commands) {
  const conf = redisConf();
  if (!conf) return null;
  try {
    const res = await fetch(`${conf.url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${conf.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands)
    });
    if (!res.ok) { console.error("Upstash error", res.status); return null; }
    const data = await res.json();
    return data.map(x => x && x.result);
  } catch (e) {
    console.error("Upstash unreachable", e.message);
    return null;
  }
}

// ==== СЧЁТЧИКИ ====
const memCounters = new Map(); // запасной вариант без Redis: живёт, пока жива копия функции

// +1 к счётчику на сутки. store — где посчитано: "redis" или "memory".
export async function bump(key) {
  const out = await redis([["INCR", key], ["EXPIRE", key, 90000]]);
  const n = out && Number(out[0]);
  if (Number.isFinite(n) && n > 0) return { n, store: "redis" };
  const m = (memCounters.get(key) || 0) + 1;
  memCounters.set(key, m);
  return { n: m, store: "memory" };
}

// Текущее значение счётчика без изменения
export async function peek(key) {
  const out = await redis([["GET", key]]);
  if (out) return Number(out[0]) || 0;
  return memCounters.get(key) || 0;
}

// ==== КТО ПРИШЁЛ ====
// IP не храним: только его хеш с «солью». По хешу нельзя узнать IP, но лимиты считаются так же.
export function visitorId(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const ip = fwd || String(req.headers["x-real-ip"] || "unknown");
  const salt = process.env.IP_SALT || "debavly-limits";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 20);
}

// ==== CORS ====
export function applyCors(req, res, methods) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", methods);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Expose-Headers", "X-Limit-Remaining, X-Limit-Store");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  // запрос без Origin — тот же сайт на Vercel или curl; чужой сайт с Origin не пускаем
  return !origin || ALLOWED_ORIGINS.includes(origin) || isSameHost(req, origin);
}
function isSameHost(req, origin) {
  try { return new URL(origin).host === req.headers.host; } catch (e) { return false; }
}

export function readBody(req) {
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  return body && typeof body === "object" ? body : {};
}
