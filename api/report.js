// Жалобы на резолюции из приложения Debavly (Vercel Function).
//
// POST /api/report  { id: 123, lang: "ru", reason: "translation", comment?: "..." }
//   → 200 { ok: true }
//   → 429 { error: "limit" } — больше REPORTS_PER_DAY жалоб в сутки с одного адреса
//
// Жалобы лежат в Redis (Upstash) в списке "reports" — новые сверху, хранится 2000 последних.
// Посмотреть: Upstash → база → Data Browser → ключ reports.
// Каждая запись — JSON: { at, id, lang, reason, comment, text }.

import { applyCors, bump, readBody, redis, today, visitorId } from "../lib/shared.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const REASONS = ["translation", "unclear", "outdated", "offensive", "other"];
const LANGS = ["ru", "en", "de", "es", "pt", "fr", "hi", "ar", "id"];
const REPORTS_PER_DAY = Number(process.env.REPORTS_PER_DAY || 20);

// английский текст резолюции по id — чтобы в жалобе было видно, о какой речь
let motions = null;
function motionText(id) {
  if (!motions) {
    motions = new Map();
    try {
      const src = readFileSync(join(process.cwd(), "motions.js"), "utf8");
      const re = /\{ id: (\d+), cat: "[a-z]+"(?:, f: \[[^\]]*\])?, en: ("(?:[^"\\]|\\.)*")/g;
      let m;
      while ((m = re.exec(src))) motions.set(Number(m[1]), JSON.parse(m[2]));
    } catch (e) {
      console.error("motions.js not readable:", e.message);
    }
  }
  return motions.get(id) || "";
}

export default async function handler(req, res) {
  const allowed = applyCors(req, res, "POST, OPTIONS");
  if (req.method === "OPTIONS") return res.status(allowed ? 204 : 403).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!allowed) return res.status(403).json({ error: "origin" });
  res.setHeader("Cache-Control", "no-store");

  const body = readBody(req);
  const id = Number(body.id);
  const text = Number.isInteger(id) ? motionText(id) : "";
  if (!text) return res.status(400).json({ error: "id" });
  const reason = REASONS.includes(body.reason) ? body.reason : "other";
  const lang = LANGS.includes(body.lang) ? body.lang : "en";
  const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, 500) : "";

  const count = await bump(`report:ip:${visitorId(req)}:${today()}`);
  if (count.n > REPORTS_PER_DAY) return res.status(429).json({ error: "limit" });

  const entry = JSON.stringify({ at: new Date().toISOString(), id, lang, reason, comment, text });
  const out = await redis([["LPUSH", "reports", entry], ["LTRIM", "reports", 0, 1999]]);
  if (!out) {
    console.log("REPORT", entry); // без Redis — хотя бы в логах Vercel
  }
  return res.status(200).json({ ok: true });
}
