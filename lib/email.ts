// lib/email.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const TEAM_EMAILS = [
  "empowerbrosmw@gmail.com",
  "christopherchisi07@gmail.com",
  "georgesichinga31@gmail.com",
];

const FROM = "EmpowerBros <onboarding@resend.dev>";

// ── New user registered ────────────────────────────────────────────────────
export async function sendNewUserEmail(user: { name: string; email: string }) {
  await resend.emails.send({
    from: FROM,
    to: TEAM_EMAILS,
    subject: `New member joined — ${user.name}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#ffffff;color:#111111;padding:32px;border-radius:12px;border:1px solid #e5e5e5;">
        <div style="background:#111111;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:20px;color:white;margin-bottom:24px;">E</div>
        <h2 style="color:#111111;font-weight:600;margin:0 0 8px;">New member joined EmpowerBros</h2>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">Someone just created an account on the platform.</p>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;width:100px;">Name</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;font-weight:600;">${user.name}</td></tr>
          <tr><td style="padding:10px 0;color:#555555;font-size:12px;">Email</td><td style="padding:10px 0;color:#111111;font-size:13px;">${user.email}</td></tr>
        </table>
        <p style="color:#777777;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
      </div>
    `,
  });
}

// ── New story submitted ────────────────────────────────────────────────────
export async function sendNewStoryEmail(story: {
  title: string;
  author: string;
  location: string;
  tag: string;
  excerpt: string;
}) {
  await resend.emails.send({
    from: FROM,
    to: TEAM_EMAILS,
    subject: `New story submitted — "${story.title}"`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#ffffff;color:#111111;padding:32px;border-radius:12px;border:1px solid #e5e5e5;">
        <div style="background:#111111;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:20px;color:white;margin-bottom:24px;">E</div>
        <h2 style="color:#111111;font-weight:600;margin:0 0 8px;">New story needs review</h2>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">A community member has submitted a story for approval.</p>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;width:80px;">Title</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;font-weight:600;">${story.title}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;">Tag</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;">${story.tag}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;">Author</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;">${story.author} · ${story.location}</td></tr>
          <tr><td style="padding:10px 0;color:#555555;font-size:12px;vertical-align:top;">Excerpt</td><td style="padding:10px 0;color:#555555;font-size:12px;font-style:italic;">"${story.excerpt}"</td></tr>
        </table>
        <a href="${process.env.NEXT_PUBLIC_BASE_URL}/admin/stories" style="display:inline-block;margin-top:24px;background:#111111;color:white;padding:10px 20px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:500;">Review in dashboard →</a>
        <p style="color:#777777;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
      </div>
    `,
  });
}

// ── Contact / message form ─────────────────────────────────────────────────
export async function sendContactEmail(msg: {
  name: string;
  email: string;
  message: string;
}) {
  await resend.emails.send({
    from: FROM,
    to: TEAM_EMAILS,
    subject: `New message from ${msg.name}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#ffffff;color:#111111;padding:32px;border-radius:12px;border:1px solid #e5e5e5;">
        <div style="background:#111111;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:20px;color:white;margin-bottom:24px;">E</div>
        <h2 style="color:#111111;font-weight:600;margin:0 0 8px;">New contact message</h2>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">Someone reached out through the website.</p>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;width:80px;">From</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;font-weight:600;">${msg.name}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;">Email</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;">${msg.email}</td></tr>
          <tr><td style="padding:10px 0;color:#555555;font-size:12px;vertical-align:top;">Message</td><td style="padding:10px 0;color:#111111;font-size:13px;line-height:1.6;">${msg.message}</td></tr>
        </table>
        <a href="mailto:${msg.email}" style="display:inline-block;margin-top:24px;background:#111111;color:white;padding:10px 20px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:500;">Reply to ${msg.name} →</a>
        <p style="color:#777777;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
      </div>
    `,
  });
}

// ── AI chat usage alert (batched — only logs, no spam) ────────────────────
function escapeHtml(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Called by the Empower AI pipeline when crisis detection flags a message.
export async function sendAiChatAlert(chat: {
  userEmail?: string;
  message: string;
  reply: string;
  risk: "moderate" | "high" | "imminent" | "none";
}) {
  if (chat.risk === "none") return;
  const label = chat.risk === "imminent" ? "IMMINENT danger" : chat.risk === "high" ? "High risk" : "Moderate risk";
  await resend.emails.send({
    from: FROM,
    to: TEAM_EMAILS,
    subject: `[${label}] Empower AI flagged a message`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#ffffff;color:#111111;padding:32px;border-radius:12px;border:2px solid #111111;">
        <h2 style="color:#111111;font-weight:600;margin:0 0 8px;">${label}: follow up now</h2>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">Empower AI sent the fixed crisis reply for high or imminent risk. Follow the EmpowerBros responder protocol.</p>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;width:80px;">User</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:13px;">${escapeHtml(chat.userEmail ?? "Unknown")}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#555555;font-size:12px;vertical-align:top;">Message</td><td style="padding:10px 0;border-bottom:1px solid #e5e5e5;color:#111111;font-size:13px;">${escapeHtml(chat.message)}</td></tr>
          <tr><td style="padding:10px 0;color:#555555;font-size:12px;vertical-align:top;">Reply sent</td><td style="padding:10px 0;font-size:13px;white-space:pre-line;">${escapeHtml(chat.reply)}</td></tr>
        </table>
        <p style="color:#777777;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
      </div>
    `,
  });
}

// ── Password reset email ────────────────────────────────────────────────────
export async function sendPasswordResetEmail(data: {
  email: string;
  resetLink: string;
  userName?: string;
}) {
  await resend.emails.send({
    from: FROM,
    to: data.email,
    subject: "Reset your EmpowerBros password",
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#ffffff;color:#111111;padding:32px;border-radius:12px;border:1px solid #e5e5e5;">
        <div style="background:#111111;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:20px;color:white;margin-bottom:24px;">E</div>
        <h2 style="color:#111111;font-weight:600;margin:0 0 8px;">Reset your password</h2>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">Hi ${data.userName || "there"},</p>
        <p style="color:#555555;font-size:13px;margin:0 0 24px;">We received a request to reset your EmpowerBros password. Click the link below to create a new password.</p>
        <a href="${data.resetLink}" style="display:inline-block;background:#111111;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:500;margin:24px 0;">Reset Password</a>
        <p style="color:#555555;font-size:11px;margin:24px 0 0;">This link expires in 1 hour. If you did not request a password reset, you can safely ignore this email.</p>
        <p style="color:#777777;font-size:11px;margin-top:24px;">EmpowerBros · Lilongwe, Malawi</p>
      </div>
    `,
  });
}