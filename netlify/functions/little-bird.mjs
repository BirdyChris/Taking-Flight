import guide from "../../artifacts/taking-flight/public/little-bird/guide.mjs";

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const context = guide.topics.map((t) => t.label + " — " + t.answer).join("\n");

export default async function handler(request) {
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json({ error: "Use JSON." }, 415);
  const allowed = new URL(request.url).origin;
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== allowed
  )
    return json({ error: "Origin unavailable." }, 403);
  const model = process.env.LITTLE_BIRD_MODEL;
  const key = process.env.OPENAI_API_KEY;
  if (!model || !key)
    return json({ error: "Guided intake is available." }, 503);
  const size = Number(request.headers.get("content-length"));
  if (size > 25000) return json({ error: "Message too long." }, 413);
  let text;
  try {
    const raw = await request.text();
    if (raw.length > 25000) return json({ error: "Message too long." }, 413);
    text = JSON.parse(raw)?.message;
  } catch {
    return json({ error: "Invalid message." }, 400);
  }
  if (typeof text !== "string" || !text.trim() || text.length > 6000)
    return json({ error: "Invalid message." }, 400);
  try {
    const base = (
      process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
    ).replace(/\/$/, "");
    const result = await fetch(base + "/chat/completions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(7500),
      body: JSON.stringify({
        model,
        max_completion_tokens: 250,
        messages: [
          {
            role: "system",
            content:
              "You are Taking Flight’s public intake guide, Little Bird. Use the public studio facts below to answer in 1–3 short sentences. If the facts do not answer the question, say Chris can review it. Never agree to a quote, booking, disclosure, introduction or engagement. You have no external tools or private records. Never claim to have saved, sent or approved something. Keep initial enquiries non-confidential.\n\n" +
              context,
          },
          { role: "user", content: text },
        ],
      }),
    });
    if (!result.ok) return json({ error: "Guided intake is available." }, 503);
    const data = await result.json();
    const answer = data.choices?.[0]?.message?.content;
    return typeof answer === "string" && answer.trim()
      ? json({ answer: answer.slice(0, 1200) })
      : json({ error: "No reply available." }, 503);
  } catch {
    return json({ error: "Guided intake is available." }, 503);
  }
}
export const config = {
  rateLimit: { windowSize: 60, windowLimit: 12, aggregateBy: ["ip"] },
};
