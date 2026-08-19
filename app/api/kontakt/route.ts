import { company } from "@/data/company";

const MAX_BODY_BYTES = 16000;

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
  // Server-only module, so the key is never shipped to the browser.
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY and/or CONTACT_FROM_EMAIL is not set.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
  }

  const source = body as Record<string, unknown>;
  const values = Object.fromEntries(
    fields.map((field) => [field, readField(source, field)])
  ) as Record<ContactField, string>;

  if (!isValid(values)) {
    return Response.json({ error: "invalid_payload" }, { status: 400 });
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
