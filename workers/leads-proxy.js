// Cloudflare Worker: принимает заявку с сайта и пересылает в Telegram-группу.
// Секреты задаются через `wrangler secret put` или в дашборде Workers:
//   BOT_TOKEN — токен бота от @BotFather
//   CHAT_ID   — id группы (например -5345416925)

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return new Response("method not allowed", { status: 405, headers: cors });
    }

    let lead;
    try {
      lead = await request.json();
    } catch {
      return new Response("bad json", { status: 400, headers: cors });
    }

    const lines = (lead.fields || [])
      .filter(([k, v]) => k && v)
      .map(([k, v]) => `${escapeHtml(k)}: ${escapeHtml(v)}`);
    if (!lines.length) {
      return new Response("empty", { status: 400, headers: cors });
    }

    const text = `📋 <b>Новая заявка — ${escapeHtml(lead.form || "сайт")}</b>\n\n${lines.join("\n")}`;

    const tg = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    return new Response(tg.ok ? "ok" : "tg error", { status: tg.ok ? 200 : 502, headers: cors });
  },
};
