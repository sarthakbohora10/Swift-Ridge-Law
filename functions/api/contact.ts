type ContactRequest = {
  name?: string;
  email?: string;
  phone?: string;
  area?: string;
  message?: string;
};

type Env = {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
};

type PagesContext = {
  request: Request;
  env: Env;
};

const defaultToEmail = "sarthakbohora1@gmail.com";
const defaultFromEmail = "Swift Ridge Law <onboarding@resend.dev>";

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function clean(value: unknown, maxLength = 1000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function onRequestPost({ request, env }: PagesContext) {
  if (!env.RESEND_API_KEY) {
    return jsonResponse({ error: "Email service is not configured." }, 500);
  }

  let payload: ContactRequest;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 180).toLowerCase();
  const phone = clean(payload.phone, 80);
  const area = clean(payload.area, 160) || "General inquiry";
  const message = clean(payload.message, 5000);

  if (!name || !email || !message) {
    return jsonResponse({ error: "Name, email, and message are required." }, 400);
  }

  if (!isValidEmail(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }

  const to = env.CONTACT_TO_EMAIL || defaultToEmail;
  const from = env.CONTACT_FROM_EMAIL || defaultFromEmail;
  const subject = `Swift Ridge website inquiry - ${area}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Area: ${area}`,
    "",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1a1a1a;">
      <h2 style="margin:0 0 16px;color:#0b2545;">New Swift Ridge Law inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
      <p><strong>Area:</strong> ${escapeHtml(area)}</p>
      <hr style="border:none;border-top:1px solid #e6e4de;margin:20px 0;" />
      <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!resendResponse.ok) {
    let resendError = "unknown";
    try {
      const body = await resendResponse.json() as { message?: string; name?: string };
      resendError = body.message ?? body.name ?? resendError;
    } catch {
      resendError = await resendResponse.text().catch(() => "unknown");
    }
    console.error("Resend contact email failed", resendError);
    return jsonResponse({ error: "Email service failed to send the message.", detail: resendError }, 502);
  }

  return jsonResponse({ ok: true });
}

export function onRequestOptions() {
  return jsonResponse({ ok: true });
}
