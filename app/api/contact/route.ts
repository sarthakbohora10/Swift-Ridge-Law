import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, phone, area, message } = await req.json();

    console.log("ENV CHECK:", {
      api: process.env.RESEND_API_KEY ? "OK" : "MISSING",
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
    });

    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: [process.env.EMAIL_TO!],
      subject: "New Website Contact",

      // ✅ FIX: no TypeScript issues
      headers: {
        "Reply-To": email,
      },

      html: `
        <h2>New Inquiry</h2>

        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Area:</b> ${area}</p>

        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    });

    return Response.json({ success: true, data });

  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return Response.json({
      success: false,
      error: error instanceof Error ? error.message : error,
    });
  }
}