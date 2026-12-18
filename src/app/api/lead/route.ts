import { business } from "@/lib/business";

// Lead form endpoint. Sends the request with photos by email through Resend.
// Needs RESEND_API_KEY, LEAD_TO and LEAD_FROM (a sender on a verified domain). Until the domain is decided
// these are not set, and the form answers with a clear message to text instead.

const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 5;

function json(status: number, message: string) {
  return Response.json({ message }, { status });
}

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json(400, "The form didn't go through.");
  }

  // Spam trap filled in: answer as if sent, send nothing.
  if (clean(data.get("leave_empty"), 200)) return json(200, "Sent.");

  const name = clean(data.get("name"), 80);
  const phone = clean(data.get("phone"), 30);
  const email = clean(data.get("email"), 120);
  const town = clean(data.get("town"), 60);
  const page = clean(data.get("page"), 200);
  const message = clean(data.get("message"), 3000);
  if (!name || !phone || !message) return json(400, "Please fill in your name, phone and what's going on.");

  const files = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0).slice(0, MAX_FILES);
  const total = files.reduce((sum, f) => sum + f.size, 0);
  if (total > MAX_TOTAL_BYTES) return json(413, "The photos are too large together. Send fewer, or text them.");
  if (files.some((f) => !f.type.startsWith("image/"))) return json(415, "Only photos can be attached.");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO;
  const from = process.env.LEAD_FROM;
  if (!apiKey || !to || !from) {
    return json(503, "The form isn't connected yet.");
  }

  const attachments = await Promise.all(
    files.map(async (f, i) => ({
      filename: f.name || `photo-${i + 1}.jpg`,
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  const lines = [
    ["Name", name],
    ["Phone", phone],
    ["Town", town || "not given"],
    ["Email", email || "not given"],
    ["Photos", String(files.length)],
    ["Sent from", page || "unknown page"],
  ];
  const html =
    `<h2>New request from the website</h2>` +
    `<table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>` +
    `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email || undefined,
      subject: `Website request: ${name}, ${phone}`,
      html,
      attachments,
    }),
  });

  if (!res.ok) return json(502, "The form didn't go through.");
  return json(200, "Sent. We'll get back to you.");
}
