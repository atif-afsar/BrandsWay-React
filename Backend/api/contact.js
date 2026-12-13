const nodemailer = require("nodemailer");

/**
 * Website lead form → email to EMAIL_USER.
 * Fields: name, phone (required), business, service, budget, email (optional), details/message.
 * Older frontends send only name, email and message; they're still accepted.
 */

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
}

/** User input goes into an HTML email, so escape it. */
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Trim and cap every field so a bad request can't send a huge email. */
const clean = (value, max = 300) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "Method not allowed" });

  try {
    const body = req.body || {};
    const lead = {
      name: clean(body.name, 120),
      phone: clean(body.phone, 30),
      business: clean(body.business, 160),
      service: clean(body.service, 80),
      budget: clean(body.budget, 60),
      email: clean(body.email, 160),
      // New form sends `details`; old form sends everything in `message`.
      details: clean(body.details ?? body.message, 3000),
    };

    const hasPhone = lead.phone.replace(/\D/g, "").length >= 10;
    const hasEmail = EMAIL_RE.test(lead.email);
    if (!lead.name || (!hasPhone && !hasEmail)) {
      return res.status(400).json({ success: false, error: "Please give your name and a phone number." });
    }

    const rows = [
      ["Name", lead.name],
      ["Phone / WhatsApp", lead.phone],
      ["Business", lead.business],
      ["Service", lead.service],
      ["Monthly budget", lead.budget],
      ["Email", lead.email],
    ].filter(([, v]) => v);

    const waDigits = lead.phone.replace(/\D/g, "").replace(/^0/, "");
    const waNumber = waDigits.length === 10 ? `91${waDigits}` : waDigits;

    const html = `
      <h2 style="margin:0 0 12px">New website lead</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      ${lead.details ? `<p><b>Message</b></p><p style="white-space:pre-wrap">${escapeHtml(lead.details)}</p>` : ""}
      ${hasPhone ? `<p><a href="https://wa.me/${waNumber}">Reply on WhatsApp</a></p>` : ""}
    `;
    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (lead.details ? `\n\nMessage:\n${lead.details}` : "");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      // Gmail only sends as the signed-in account; the lead goes in Reply-To.
      from: `"BrandsWay Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: hasEmail ? lead.email : undefined,
      subject: `New lead: ${lead.name}${lead.service ? ` · ${lead.service}` : ""}`.replace(/[\r\n]+/g, " "),
      text,
      html,
    });

    return res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Contact API Error:", error);
    // Don't leak internal error details to the browser.
    return res.status(500).json({ success: false, error: "Could not send right now" });
  }
};
