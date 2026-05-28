import { NextRequest, NextResponse } from "next/server";

// Lightweight Resend REST helper — avoids the `resend` SDK, whose constructor
// throws at module load when RESEND_API_KEY is missing (which broke the build).
async function sendInquiryEmail(payload: {
  from: string;
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
}) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: payload.from,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
    }),
  });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, email, eventDate, guestCount, details } = data;

    const firstName = (name || "").split(" ")[0] || "there";
    const referenceId = `CF-${Date.now().toString(36).toUpperCase()}`;

    const businessHtml = `
      <h2>New Inquiry — ${referenceId}</h2>
      <table style="border-collapse:collapse;width:100%">
        <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Name</td><td style="padding:8px;border:1px solid #eee">${name}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Email</td><td style="padding:8px;border:1px solid #eee">${email}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Event Date</td><td style="padding:8px;border:1px solid #eee">${eventDate || "Not specified"}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Guest Count</td><td style="padding:8px;border:1px solid #eee">${guestCount || "Not specified"}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Details</td><td style="padding:8px;border:1px solid #eee">${details}</td></tr>
      </table>
    `;

    const customerHtml = `
      <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1a1a1a">
        <div style="background:#1A4338;padding:32px;text-align:center">
          <h1 style="color:#C9A96E;font-size:24px;margin:0;letter-spacing:2px">Celebration Finds</h1>
        </div>
        <div style="padding:40px 32px;background:#FDFAF6">
          <p style="font-size:18px;margin-bottom:8px">Dear ${firstName},</p>
          <p style="color:#555;line-height:1.7">Thank you for reaching out to Celebration Finds! We are so excited to hear about your upcoming celebration.</p>
          <p style="color:#555;line-height:1.7">Our design team has received your inquiry and will be in touch within 24 hours with ideas and next steps.</p>
          <p style="color:#555;line-height:1.7">In the meantime, feel free to browse our lookbook at <a href="https://celebrationfinds.com/portfolio" style="color:#C9A96E">celebrationfinds.com/portfolio</a> for inspiration.</p>
          <div style="margin:32px 0;padding:20px;background:#fff;border-left:3px solid #C9A96E">
            <p style="margin:0;font-size:13px;color:#888;font-style:italic">Reference: ${referenceId}</p>
          </div>
          <p style="color:#555;line-height:1.7">With love,<br><strong>The Celebration Finds Team</strong></p>
        </div>
        <div style="background:#1a1a1a;padding:20px;text-align:center">
          <p style="color:#888;font-size:11px;margin:0">hello@celebrationfinds.com · Toronto, Ontario, Canada</p>
        </div>
      </div>
    `;

    const emailPromises = [];

    if (process.env.RESEND_API_KEY) {
      emailPromises.push(
        sendInquiryEmail({
          from: "Celebration Finds <hello@celebrationfinds.com>",
          to: ["hello@celebrationfinds.com"],
          subject: `New Inquiry from ${name} — ${guestCount ? guestCount + " guests, " : ""}${eventDate || "date TBD"}`,
          html: businessHtml,
          replyTo: email,
        })
      );

      emailPromises.push(
        sendInquiryEmail({
          from: "Celebration Finds <hello@celebrationfinds.com>",
          to: [email],
          subject: `We received your inquiry, ${firstName} ✦`,
          html: customerHtml,
        })
      );

      await Promise.allSettled(emailPromises);
    } else {
      // Dev fallback — log only
      console.log("Inquiry received (no RESEND_API_KEY):", { referenceId, name, email, eventDate, guestCount, details });
    }

    return NextResponse.json({ success: true, referenceId });
  } catch (error) {
    console.error("Inquiry submit error:", error);
    return NextResponse.json({ success: false, error: "Failed to submit inquiry." }, { status: 500 });
  }
}
