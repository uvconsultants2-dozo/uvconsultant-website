import { enquirySchema, fieldErrors, topics } from "../src/lib/enquiry";

type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
};

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Cloudflare Worker: answers /api/enquiry and leaves every other address to the static site. */
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname !== "/api/enquiry") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    return enquiry(request, env);
  },
};
export default worker;

/**
 * Sends the enquiry by email through Resend. Until the three settings exist it answers 503,
 * so the form never claims that a message was sent when it was not.
 */
async function enquiry(request: Request, env: Env) {
  const raw = await request.text();
  if (raw.length > 20_000) return json({ error: "too_large" }, 413);

  let data: unknown;
  try { data = JSON.parse(raw); } catch { return json({ error: "invalid" }, 400); }
  if (!data || typeof data !== "object") return json({ error: "invalid" }, 400);

  // A hidden field that people never see. Bots fill it in, so drop the message quietly.
  if ("website" in data && data.website) return json({ ok: true });

  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) return json({ error: "invalid", fields: fieldErrors(parsed.error) }, 422);

  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO || !env.ENQUIRY_FROM) return json({ error: "not_configured" }, 503);

  const e = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM,
        to: [env.ENQUIRY_TO],
        reply_to: e.email,
        subject: `Website enquiry: ${topics[e.topic]}`,
        text: `Name: ${e.name}\nEmail: ${e.email}\nCompany: ${e.company || "-"}\nTopic: ${topics[e.topic]}\n\n${e.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return json({ error: "send_failed" }, 502);
  }
  return json({ ok: true });
}
