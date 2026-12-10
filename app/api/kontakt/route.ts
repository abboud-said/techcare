import { company } from "@/data/company";
import { iphoneSeries } from "@/data/iphoneModels";

const MAX_BODY_BYTES = 16000;

// Spam protection. All of it runs on our own server: no outside service, no
// cookie, and nothing about the visitor is written to disk.
const MIN_FILL_MS = 3000; // a person needs longer than this to fill the form
const MAX_LINKS_IN_MESSAGE = 2;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_POSTS = 5;
const RATE_LIMIT_MAX_CLIENTS = 5000;

const knownModels = new Set(
  iphoneSeries.flatMap((series) => series.models.map((model) => model.name))
);

function countLinks(text: string) {
  return (text.match(/https?:\/\/|www\./gi) ?? []).length;
}

// Times of the latest posts per client address, held in memory only. Every
// server instance has its own copy and loses it on a restart, so this slows a
// flood down. It is not a hard stop.
const recentPosts = new Map<string, number[]>();

function clientAddress(request: Request) {
  // Netlify and Vercel set these two themselves, so a sender cannot fake
  // them. x-forwarded-for is the fallback for every other host: Next's own
  // server fills it with the address of the connection when none is sent.
  const direct =
    request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-real-ip");
  if (direct?.trim()) return direct.trim();
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
}

function isRateLimited(address: string, now: number) {
  const recent = (recentPosts.get(address) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  const limited = recent.length >= RATE_LIMIT_MAX_POSTS;
  if (!limited) recent.push(now);
  recentPosts.set(address, recent);

  if (recentPosts.size > RATE_LIMIT_MAX_CLIENTS) {
    for (const [key, times] of recentPosts) {
      if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) recentPosts.delete(key);
    }
    if (recentPosts.size > RATE_LIMIT_MAX_CLIENTS) recentPosts.clear();
  }

  return limited;
}

function refuse(reason: string, status = 400, error = "invalid_payload") {
  // The reason is logged for us. The answer to the sender stays vague, and
  // the contents of the message are never logged.
  console.warn(`Contact form: refused (${reason}).`);
  return Response.json({ error }, { status });
}

const maxLengths = {
  model: 80,
  name: 120,
  email: 200,
  phone: 40,
  message: 4000,
} as const;

type ContactField = keyof typeof maxLengths;

const fields = Object.keys(maxLengths) as ContactField[];

function readField(source: Record<string, unknown>, field: ContactField) {
  const value = source[field];
  return typeof value === "string" ? value.trim() : "";
}

function isValid(values: Record<ContactField, string>) {
  if (!values.model || !values.name || !values.message) return false;
  if (!/^\S+@\S+\.\S+$/.test(values.email)) return false;
  return fields.every((field) => values[field].length <= maxLengths[field]);
}

export async function POST(request: Request) {
  // The spam checks come first, so a refused message never reaches the email
  // provider. Every refusal is an error answer: the form then shows its error
  // line, and nobody is told "sent" for a message that was dropped.
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return refuse("content type", 415, "unsupported_media_type");
  }

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  const address = clientAddress(request);
  if (address && isRateLimited(address, Date.now())) {
    return refuse("rate limit", 429, "too_many_requests");
  }

  let body: unknown;
  try {
    const raw = await request.text();
    // The content-length header can be missing or wrong, so measure the body.
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: "payload_too_large" }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
  }

  const source = body as Record<string, unknown>;

  // The form has a field that no person sees. Only a script fills it in.
  if (source.extra !== undefined && source.extra !== "") {
    return refuse("hidden field filled");
  }

  // The form sends how long it was open. A script that posts straight to this
  // address sends no time, and one that fills the form does it at once.
  const elapsedMs = source.elapsedMs;
  if (typeof elapsedMs !== "number" || !Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return refuse("fill time");
  }

  const values = Object.fromEntries(
    fields.map((field) => [field, readField(source, field)])
  ) as Record<ContactField, string>;

  if (!isValid(values)) {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
  }

  // The form only offers the models of the price list.
  if (!knownModels.has(values.model)) {
    return refuse("unknown model");
  }

  if (
    countLinks(values.name) > 0 ||
    countLinks(values.phone) > 0 ||
    countLinks(values.message) > MAX_LINKS_IN_MESSAGE
  ) {
    return refuse("links");
  }

  // Server-only module, so the key is never shipped to the browser.
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY and/or CONTACT_FROM_EMAIL is not set.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const text = [
    `Modell: ${values.model}`,
    `Namn: ${values.name}`,
    `E-post: ${values.email}`,
    `Telefon: ${values.phone || "—"}`,
    "",
    values.message,
  ].join("\n");

  try {
    // The Resend REST API is called with fetch, so no new dependency and no
    // package-lock.json change is needed.
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [company.email],
        replyTo: values.email,
        subject: `Ny förfrågan från webbplatsen – ${values.model}`,
        text,
      }),
    });

    if (!response.ok) {
      // Only the status code is logged, never the contents of the message.
      console.error(`Contact form: email provider responded ${response.status}.`);
      return Response.json({ error: "send_failed" }, { status: 502 });
    }
  } catch {
    console.error("Contact form: could not reach the email provider.");
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
