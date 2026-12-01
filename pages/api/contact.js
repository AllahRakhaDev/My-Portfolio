// Contact form endpoint. Sends the message to your inbox with Resend
// (https://resend.com). Runs on the server, so the API key is never exposed.
//
// Environment variables (set in Netlify → Site configuration → Environment variables,
// and in .env.local for local development):
//   RESEND_API_KEY    required, from https://resend.com/api-keys
//   CONTACT_TO_EMAIL  optional, inbox that receives messages (defaults to the profile email)
//   CONTACT_FROM      optional, sender. Defaults to Resend's test sender, which can only
//                     deliver to the email address your Resend account was created with.
//                     After verifying your own domain, use e.g. "Portfolio <hello@yourdomain.com>".
import validator from "validator";
import { profile } from "../../data/site";

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot: real visitors never see or fill this field, bots usually do.
  // Pretend it worked so the bot doesn't retry.
  if (body.website) return res.status(200).json({ ok: true });

  const fields = {};
  for (const key of Object.keys(LIMITS)) {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    if (!value) return res.status(400).json({ error: "Please fill all the fields!" });
    if (value.length > LIMITS[key]) {
      return res.status(400).json({ error: `The ${key} is too long.` });
    }
    fields[key] = value;
  }
  if (!validator.isEmail(fields.email)) {
    return res.status(400).json({ error: "Please enter a valid email address!" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Email is not configured on the server." });
  }

  const { name, email, subject, message } = fields;
  const html = `
    <h2 style="margin:0 0 12px">New message from your portfolio</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <p style="white-space:pre-wrap;border-left:3px solid #F13024;padding-left:12px">${escapeHtml(message)}</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || profile.email],
        reply_to: email, // hitting "Reply" answers the visitor directly
        subject: `Portfolio: ${subject}`,
        html,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("contact: Resend error", response.status, detail);
      return res.status(502).json({ error: "Couldn't send the message. Please email me directly." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("contact: request to Resend failed", err);
    return res.status(502).json({ error: "Couldn't send the message. Please email me directly." });
  }
}
