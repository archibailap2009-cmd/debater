// Сервер ИИ-генерации резолюций для Debavly (Vercel Function).
//
// POST /api/generate  { cats: ["politics", ...], lang: "ru", avoid?: ["...", ...] }
//   → 200 { text, info, cat }
//   → 429 { error: "limit" }   — исчерпан лимит (на человека или общий на день)
//   → 4xx/5xx { error: "..." }
//
// Переменные окружения (Vercel → Project → Settings → Environment Variables):
//   ANTHROPIC_API_KEY        — ключ API, обязателен. Живёт только здесь, в браузер не попадает.
//   MODEL                    — модель, по умолчанию claude-opus-5-5 (дешевле: claude-haiku-5-5).
//   ALLOWED_ORIGINS          — с каких сайтов можно звать сервер, через запятую.
//   PER_IP_DAILY             — генераций в сутки на один IP (по умолчанию 3).
//   GLOBAL_DAILY             — генераций в сутки на всех (по умолчанию 500). Это потолок расходов.
//   UPSTASH_REDIS_REST_URL,
//   UPSTASH_REDIS_REST_TOKEN — (или KV_REST_API_URL / KV_REST_API_TOKEN) необязательно, но лучше задать: тогда лимиты общие для всех
//                              копий функции. Без них лимиты считаются в памяти одной копии.

import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const MODEL = process.env.MODEL || "claude-opus-5-5";
const PER_IP_DAILY = Number(process.env.PER_IP_DAILY || 3);
const GLOBAL_DAILY = Number(process.env.GLOBAL_DAILY || 500);
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "https://archibailap2009-cmd.github.io,http://localhost:3000,http://127.0.0.1:8765")
  .split(",").map(s => s.trim()).filter(Boolean);

const client = new Anthropic(); // ключ берётся из ANTHROPIC_API_KEY
const SUPPORTS_FALLBACK = /^claude-(opus-5|sonnet-5-5|fable-5|mythos-5)/;

// ==== БАЗА РЕЗОЛЮЦИЙ: примеры стиля и чтобы не повторять уже существующие ====
let bank = null;
function loadBank() {
  if (bank) return bank;
  bank = {};
  try {
    const src = readFileSync(join(process.cwd(), "motions.js"), "utf8");
    const re = /\{ id: \d+, cat: "([a-z]+)"(?:, f: \[[^\]]*\])?, en: ("(?:[^"\\]|\\.)*")/g;
    let m;
    while ((m = re.exec(src))) (bank[m[1]] = bank[m[1]] || []).push(JSON.parse(m[2]));
  } catch (e) {
    console.error("motions.js not readable:", e.message);
  }
  return bank;
}
const sample = (arr, n) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
};

// ==== КАТЕГОРИИ И ЯЗЫКИ ====
const CATEGORIES = {
  politics: "Politics", ir: "International Relations", economics: "Economics",
  business: "Business & Work", law: "Law & Crime", philosophy: "Morality & Philosophy",
  religion: "Religion", education: "Education", science: "Science & Technology",
  health: "Health & Medicine", environment: "Environment", media: "Media & Culture",
  sport: "Sport", gender: "Gender & Feminism", lgbtq: "LGBTQ+",
  family: "Family & Relationships", society: "Society & Minorities",
  hypothetical: "Hypothetical worlds"
};

// Как в этом языке принято писать резолюции (тот же стиль, что в переводах приложения)
const LANG_STYLE = {
  en: "English. Use 'This House would …', 'This House believes that …', 'This House regrets …', 'This House prefers a world where … to …', 'This House, as X, would …'.",
  ru: "Russian. Start with «ЭП» (Эта Палата), feminine grammatical agreement: «ЭП запретила бы …» / «ЭП введёт …», «ЭП считает, что …», «ЭП сожалеет о …», «ЭП предпочитает мир, в котором …, миру, в котором …», «ЭП, как X, …». Quotes « ».",
  de: "German. 'Dieses Haus würde …', 'Dieses Haus glaubt, dass …', 'Dieses Haus bedauert …', 'Dieses Haus bevorzugt eine Welt, in der …'. Neuter pronouns for the House (es/sein).",
  es: "Spanish. 'Esta Casa …ría …' (conditional), 'Esta Casa cree que …', 'Esta Casa lamenta …', 'Esta Casa prefiere un mundo en el que …', 'Esta Casa, como X (masculine), …'.",
  pt: "Brazilian Portuguese. 'Esta Casa …ria …' (conditional), 'Esta Casa acredita que …', 'Esta Casa lamenta …', 'Esta Casa prefere um mundo em que …', 'Esta Casa, enquanto X (masculine), …'. Quotes “ ”.",
  fr: "French. 'Cette Chambre …rait …' (conditional), 'Cette Chambre estime que …', 'Cette Chambre regrette …', 'Cette Chambre préfère un monde où …', 'Cette Chambre, en tant que X (masculine), …'. Feminine agreement for Chambre. Quotes « ».",
  hi: "Hindi (Devanagari). 'यह सदन … करेगा।', 'यह सदन मानता है कि …', 'यह सदन … पर खेद व्यक्त करता है।', 'यह सदन ऐसी दुनिया को प्राथमिकता देता है जिसमें …', 'यह सदन, X के रूप में, …'.",
  ar: "Modern Standard Arabic. 'سـ… هذا المجلس …' (e.g. سيحظر هذا المجلس), 'يؤمن هذا المجلس بأنه ينبغي …', 'يأسف هذا المجلس على …', 'يفضّل هذا المجلس عالمًا …', 'بصفته X'. Quotes « ». LGBTQ+ = مجتمع الميم.",
  id: "Indonesian. 'Dewan ini akan …', 'Dewan ini percaya bahwa … seharusnya …', 'Dewan ini menyesali …', 'Dewan ini lebih memilih dunia di mana … daripada …', 'Dewan ini, sebagai X, …'. Quotes “ ”."
};

const SYSTEM = `You write motions for competitive debate (British Parliamentary / Asian Parliamentary / WSDC style) for an app used by school and university debaters.

A good motion:
- is one sentence, clear, and genuinely debatable: both sides have strong, roughly balanced arguments;
- is specific enough to argue about (a concrete policy, actor, value clash or world), not a vague slogan;
- is fresh: not a copy or light rewording of the examples or of the "avoid" list;
- fits the requested category.

Add an infoslide only when the motion uses a term, event or concept that a typical debater may not know; otherwise leave "info" as an empty string. The infoslide is neutral and factual, 1–3 short sentences.

Write both "text" and "info" in the requested language and style. Return only the JSON object.`;

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    text: { type: "string", description: "The motion, one sentence." },
    info: { type: "string", description: "Infoslide or empty string." }
  },
  required: ["text", "info"],
  additionalProperties: false
};

// ==== ЛИМИТЫ ====
const memCounters = new Map(); // запасной вариант без Redis: живёт, пока жива копия функции
const today = () => new Date().toISOString().slice(0, 10);

let limitStore = "memory";   // где считаются лимиты: "redis" или "memory" (видно в заголовке X-Limit-Store)
async function bump(key) {
  // Upstash, подключённый через Vercel, может назвать переменные по-разному — понимаем оба варианта
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    try {
      const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, 90000]])
      });
      if (res.ok) {
        const data = await res.json();
        const n = Number(data[0] && data[0].result);
        if (Number.isFinite(n)) { limitStore = "redis"; return n; }
      }
      console.error("Upstash error", res.status);
    } catch (e) {
      console.error("Upstash unreachable", e.message);
    }
  }
  limitStore = "memory";
  const n = (memCounters.get(key) || 0) + 1;
  memCounters.set(key, n);
  return n;
}

function clientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || String(req.headers["x-real-ip"] || "unknown");
}

// ==== CORS ====
function applyCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  // запрос без Origin — тот же сайт на Vercel или curl; чужой сайт с Origin не пускаем
  return !origin || ALLOWED_ORIGINS.includes(origin) || isSameHost(req, origin);
}
function isSameHost(req, origin) {
  try { return new URL(origin).host === req.headers.host; } catch (e) { return false; }
}

// ==== ОБРАБОТЧИК ====
export default async function handler(req, res) {
  const allowed = applyCors(req, res);
  if (req.method === "OPTIONS") return res.status(allowed ? 204 : 403).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!allowed) return res.status(403).json({ error: "origin" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: "not_configured" });

  // --- проверка входа: только известные категории и языки ---
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  const lang = LANG_STYLE[body.lang] ? body.lang : "en";
  let cats = Array.isArray(body.cats) ? body.cats.filter(c => CATEGORIES[c]) : [];
  if (!cats.length) cats = Object.keys(CATEGORIES);
  const cat = cats[Math.floor(Math.random() * cats.length)];
  const avoid = (Array.isArray(body.avoid) ? body.avoid : [])
    .filter(s => typeof s === "string").slice(0, 5).map(s => s.slice(0, 300));

  // --- лимиты: сначала на человека, потом общий на день ---
  const day = today();
  const perIp = await bump(`gen:ip:${clientIp(req)}:${day}`);
  res.setHeader("X-Limit-Store", limitStore);
  res.setHeader("X-Limit-Remaining", String(Math.max(0, PER_IP_DAILY - perIp)));
  if (perIp > PER_IP_DAILY) return res.status(429).json({ error: "limit" });
  if (await bump(`gen:all:${day}`) > GLOBAL_DAILY) return res.status(429).json({ error: "limit" });

  const examples = sample(loadBank()[cat] || [], 8);
  const prompt = [
    `Category: ${CATEGORIES[cat]}`,
    `Language and style: ${LANG_STYLE[lang]}`,
    examples.length ? `Existing motions in this category (style reference — do not repeat them):\n${examples.map(e => `- ${e}`).join("\n")}` : "",
    avoid.length ? `Recently shown to this user — do not repeat or rephrase:\n${avoid.map(e => `- ${e}`).join("\n")}` : "",
    "Write one new motion."
  ].filter(Boolean).join("\n\n");

  const params = {
    model: MODEL,
    max_tokens: 4000,
    system: SYSTEM,
    output_config: {
      effort: "low", // простая творческая задача — глубокие размышления не нужны
      format: { type: "json_schema", schema: OUTPUT_SCHEMA }
    },
    messages: [{ role: "user", content: prompt }]
  };

  try {
    // Если модель откажется отвечать, запрос сам перейдёт на запасную модель.
    // У Haiku и старых моделей такой функции нет — для них обычный запрос.
    const response = SUPPORTS_FALLBACK.test(MODEL)
      ? await client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
      : await client.messages.create(params);

    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const textBlock = response.content.find(b => b.type === "text");
    let out;
    try { out = JSON.parse(textBlock ? textBlock.text : ""); } catch (e) { out = null; }
    if (!out || typeof out.text !== "string" || !out.text.trim()) {
      return res.status(502).json({ error: "bad_output" });
    }
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({
      text: out.text.trim().slice(0, 600),
      info: (out.info || "").trim().slice(0, 800),
      cat
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "busy" });
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("Anthropic auth error — check ANTHROPIC_API_KEY");
      return res.status(500).json({ error: "not_configured" });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("Anthropic API error", error.status, error.message);
      return res.status(502).json({ error: "upstream" });
    }
    console.error("Unexpected error", error);
    return res.status(500).json({ error: "internal" });
  }
}
