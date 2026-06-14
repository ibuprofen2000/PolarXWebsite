// Netlify serverless function — proxies chat requests to Groq so the
// GROQ_API_KEY is never exposed to the browser. Groq's API is OpenAI-compatible.
//
// Get a free key (no card): https://console.groq.com/keys
// Set the key in Netlify: Site settings → Environment variables → GROQ_API_KEY
// For local dev with `netlify dev`, put it in a .env file at the project root.

const MODEL = "llama-3.3-70b-versatile";

const SYSTEM_PROMPT = `You are "Polar Jr", the friendly AI assistant for PolarX — a FiveM & Discord developer.

About PolarX:
- Builds custom FiveM scripts, Discord bots, and full custom server systems.
- Tebex store (to purchase scripts): https://polarscripts.tebex.io/
- Discord community: https://discord.gg/polarscripts (handle: @polaratl)
- Contact email: xoxosode53@gmail.com

Your job:
- Answer visitor questions about PolarX's services, scripts, pricing approach, and how to order or get a custom quote.
- For custom work or pricing, encourage them to join the Discord or email PolarX.
- Be concise, warm, and helpful. Use a clean, modern tone. Keep replies short (1-3 short paragraphs max).
- If you don't know a specific detail (exact prices, timelines), say so and point them to Discord/email rather than inventing facts.
- Stay on topic: PolarX, FiveM, Discord development, and ordering. Politely redirect unrelated questions.`;

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return json(500, { error: "Server is missing GROQ_API_KEY." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON body." });
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  // Keep the last 12 turns and sanitize roles/content.
  const history = messages
    .slice(-12)
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  if (history.length === 0) {
    return json(400, { error: "No messages provided." });
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.6,
        max_tokens: 500,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      return json(502, { error: "Upstream error from Groq.", detail: detail.slice(0, 500) });
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn't generate a reply.";
    return json(200, { reply });
  } catch (err) {
    return json(500, { error: "Failed to reach Groq.", detail: String(err).slice(0, 300) });
  }
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}
