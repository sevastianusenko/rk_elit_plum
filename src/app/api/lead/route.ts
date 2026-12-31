// Lead form endpoint. Sends the request with photos by email through Resend.
// Needs RESEND_API_KEY, LEAD_TO and LEAD_FROM (a sender on a verified domain).
// Two callers: the form's script (asks for JSON), and the browser itself when the page's scripts don't run
// (asks for a page, so it gets sent on to /request-sent or /request-problem).

const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 5;

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

// The mail service refuses the whole email when the reply address is malformed, so a typo must not get that far.
const isEmail = (s: string) => /^[\w%+'-]+(\.[\w%+'-]+)*@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(s);

function isPhoto(f: FormDataEntryValue): f is File {
  return f instanceof File && f.size > 0 && (f.type.startsWith("image/") || /\.(hei[cf]|jpe?g|png|webp)$/i.test(f.name));
}

function refererPath(request: Request) {
  try {
    return new URL(request.headers.get("referer") ?? "").pathname;
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  const wantsPage = (request.headers.get("accept") ?? "").includes("text/html");
  const answer = (status: number, message: string) =>
    wantsPage
      ? new Response(null, { status: 303, headers: { Location: status === 200 ? "/request-sent" : "/request-problem" } })
      : Response.json({ message }, { status });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return answer(400, "The form didn't go through.");
  }

  // Spam trap filled in: answer as if sent, send nothing.
  if (clean(data.get("leave_empty"), 200)) return answer(200, "Sent.");

  const phone = clean(data.get("phone"), 30);
  const message = clean(data.get("message"), 3000);
  const email = clean(data.get("email"), 120);
  const page = clean(data.get("page"), 200) || refererPath(request);
  if (phone.replace(/\D/g, "").length < 7) return answer(400, "Please add your phone number.");

  // Photos never stop a request: what doesn't fit is left out and mentioned in the email.
  const sent = data.getAll("photos").filter(isPhoto);
  const files: File[] = [];
  let total = 0;
  for (const f of sent) {
    if (files.length === MAX_FILES || total + f.size > MAX_TOTAL_BYTES) continue;
    files.push(f);
    total += f.size;
  }
  const left = sent.length - files.length;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO;
  const from = process.env.LEAD_FROM;
  if (!apiKey || !to || !from) {
    console.error("lead: the form isn't connected");
    return answer(503, "The form isn't connected yet.");
  }

  const attachments = await Promise.all(
    files.map(async (f, i) => ({
      filename: f.name || `photo-${i + 1}.jpg`,
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  // Name and town come only from a page opened before the form was made shorter.
  const lines = [
    ["Phone", phone],
    ["Name", clean(data.get("name"), 80)],
    ["Town", clean(data.get("town"), 60)],
    ["Address", clean(data.get("address"), 160)],
    ["Email", email],
    ["Photos", `${files.length}${left ? ` (${left} more didn't fit, ask for them by text)` : ""}`],
    ["Sent from", page || "unknown page"],
  ].filter(([, v]) => v);
  const html =
    `<h2>New request from the website</h2>` +
    `<table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>` +
    `<p style="white-space:pre-wrap">${escapeHtml(message || "No message.")}</p>`;

  let status = 0;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: isEmail(email) ? email : undefined,
        subject: `Website request: ${phone}${message ? `, ${message.replace(/\s+/g, " ").slice(0, 60)}` : ""}`,
        html,
        attachments,
      }),
    });
    status = res.status;
    if (res.ok) return answer(200, "Sent. We'll get back to you.");
  } catch {
    // No answer from the mail service: reported below like any other failure.
  }
  console.error(`lead: the mail service refused the request, status ${status}`);
  return answer(502, "The form didn't go through.");
}
