import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { name, email, phone, area, message } = await req.json();

    if (!process.env.RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY");
    }

    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Test <onboarding@resend.dev>",
      to: process.env.EMAIL_TO || "sarthakbohora1@gmail.com",
      subject: "New Website Contact",

      headers: {
        "Reply-To": email,
      },

      html: `
        <h2>New Inquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Area:</b> ${area}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    return Response.json({ success: true, data });

  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return Response.json({ success: false }, { status: 500 });
  }
}