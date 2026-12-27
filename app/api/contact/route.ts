import { contactLimits } from "@/content/contact";
import { profile } from "@/content/profile";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Email clients ignore stylesheets and CSS variables, so the colors are written inline.
function renderHtml(name: string, email: string, message: string) {
  return `<div style="background:#f5f5f7;padding:24px;font-family:Arial,Helvetica,sans-serif;color:#1d1d1f">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d2d2d7;border-radius:8px">
    <div style="padding:20px 20px 0;font-size:18px;font-weight:bold">New portfolio message</div>
    <div style="padding:20px">
      <p style="margin:0 0 4px;font-size:14px;color:#6e6e73">From</p>
      <p style="margin:0 0 16px;font-size:16px;font-weight:bold">${escapeHtml(name)}</p>
      <p style="margin:0 0 4px;font-size:14px;color:#6e6e73">Email</p>
      <p style="margin:0 0 16px;font-size:16px"><a href="mailto:${escapeHtml(email)}" style="color:#1d1d1f">${escapeHtml(email)}</a></p>
      <p style="margin:0 0 4px;font-size:14px;color:#6e6e73">Message</p>
      <div style="margin:0;padding:12px 14px;background:#f5f5f7;border-radius:6px;font-size:16px;line-height:1.5;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>  </div>
</div>`;
}

export async function POST(request: Request) {
  const data = await request.formData();

  if (data.get("website")) {
    return Response.json({ ok: true });
  }

  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (
    !name ||
    !email ||
    !message ||
    name.length > contactLimits.name ||
    email.length > contactLimits.email ||
    message.length > contactLimits.message
  ) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: profile.email,
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      html: renderHtml(name, email, message),
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    return Response.json({ ok: false }, { status: 500 });
  }

  return Response.json({ ok: true });
}
