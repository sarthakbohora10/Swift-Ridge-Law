import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, phone, area, message } = await req.json();

    const FROM = process.env.EMAIL_FROM || "Test <onboarding@resend.dev>";
    const TO = process.env.EMAIL_TO || "sarthakbohora1@gmail.com";

    const data = await resend.emails.send({
      from: FROM,
      to: [TO],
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
    console.error(error);
    return Response.json({ success: false });
  }
}