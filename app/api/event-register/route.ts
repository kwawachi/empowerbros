import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TEAM_EMAILS = ["empowerbrosmw@gmail.com", "christopherchisi07@gmail.com", "georgesichinga31@gmail.com"];

export async function POST(req: NextRequest) {
  try {
    const { name, surname, age, contact, event, sponsorship } = await req.json();

    if (!name || !surname || !contact) {
      return NextResponse.json({ error: "Name, surname and contact are required." }, { status: 400 });
    }

    await resend.emails.send({
      from: "EmpowerBros <onboarding@resend.dev>",
      to: TEAM_EMAILS,
      subject: sponsorship
        ? `💼 Sponsorship interest — ${name} ${surname}`
        : `🎟️ Event registration — ${name} ${surname} · ${event}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#09070f;color:#e8e2f8;padding:32px;border-radius:16px;">
          <div style="background:#4c1d95;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;color:white;margin-bottom:24px;">E</div>
          <h2 style="color:#c4b5fd;margin:0 0 8px;">${sponsorship ? "Sponsorship Interest" : "New Event Registration"}</h2>
          <p style="color:#9ca3af;font-size:13px;margin:0 0 24px;">Someone has registered through the EmpowerBros website.</p>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#9ca3af;font-size:12px;width:100px;">Name</td><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#e8e2f8;font-size:13px;font-weight:600;">${name} ${surname}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#9ca3af;font-size:12px;">Age</td><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#e8e2f8;font-size:13px;">${age || "Not provided"}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#9ca3af;font-size:12px;">Contact</td><td style="padding:10px 0;border-bottom:1px solid #1f1535;color:#e8e2f8;font-size:13px;">${contact}</td></tr>
            <tr><td style="padding:10px 0;color:#9ca3af;font-size:12px;">${sponsorship ? "Interest" : "Event"}</td><td style="padding:10px 0;color:#a78bfa;font-size:13px;font-weight:700;">${sponsorship ? "Sponsorship" : event}</td></tr>
          </table>
          <p style="color:#6b21a8;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[event-register]", err);
    return NextResponse.json({ error: "Failed to submit. Please try again." }, { status: 500 });
  }
}
