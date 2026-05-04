export const runtime = "edge";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  area?: unknown;
  message?: unknown;
};

type ResendErrorBody = {
  message?: string;
  name?: string;
};

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function clean(v: unknown, max = 1000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => HTML_ENTITIES[c] ?? c);
}

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return json({ error: "Email service is not configured." }, 500);
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 180).toLowerCase();
  const phone = clean(payload.phone, 80);
  const area = clean(payload.area, 160) || "General inquiry";
  const message = clean(payload.message, 5000);

  if (!name || !email || !message) {
    return json({ error: "Name, email, and message are required." }, 400);
  }
  if (!isValidEmail(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  const to = process.env.CONTACT_TO_EMAIL || "sarthakbohora1@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "Swift Ridge Law <onboarding@resend.dev>";

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `Swift Ridge website inquiry – ${area}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Area: ${area}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1a1a1a;max-width:600px;">
          <h2 style="margin:0 0 16px;color:#0b2545;">New Swift Ridge Law Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Area:</strong> ${escapeHtml(area)}</p>
          <hr style="border:none;border-top:1px solid #e6e4de;margin:20px 0;" />
          <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    }),
  });

  if (!resendRes.ok) {
    let detail = "unknown";
    try {
      const body = (await resendRes.json()) as ResendErrorBody;
      detail = body.message ?? body.name ?? detail;
    } catch {
      detail = await resendRes.text().catch(() => "unknown");
    }
    console.error("Resend failed:", detail);
    return json(
      { error: "Email service failed to send the message.", detail },
      502
    );
  }

  return json({ ok: true });
}

export function OPTIONS() {
  return json({ ok: true });
}
