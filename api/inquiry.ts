import type { VercelRequest, VercelResponse } from "@vercel/node";
/**
 * POST /api/inquiry
 *
 * Handles the homepage project-inquiry form. Deployed automatically by
 * Vercel as a serverless function no separate backend hosting needed.
 * Deliberately stateless: nothing is saved to a database, it just sends
 * two emails via Resend (team notification + visitor auto-reply) and
 * returns success/failure.
 */

function readString(value: unknown, maxLength: number, required = false): string | undefined {
  if (typeof value !== "string") return required ? undefined : "";
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : undefined;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 320;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
  const name = readString(body.name, 190, true);
  const business = readString(body.business, 190);
  const email = readString(body.email, 320, true);
  const phone = readString(body.phone, 40);
  const service = readString(body.service, 120, true);
  const details = readString(body.details, 10000, true);
  if (!name || !email || !isValidEmail(email) || !service || !details) {
    return res.status(400).json({ error: "Invalid submission" });
  }

  const input = {
    name,
    business: business || null,
    email,
    phone: phone || null,
    service,
    details,
  };

  try {
    // The team notification must succeed before the visitor sees "sent" or
    // gets a confirmation email.
    const { sendLeadAutoReplyEmail, sendLeadNotificationEmail } = await import("./_lib/email.js");
    await sendLeadNotificationEmail(input);
    await sendLeadAutoReplyEmail(input);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("[api/inquiry] Unexpected failure:", error);
    return res.status(502).json({ error: "Your inquiry could not be delivered." });
  }
}
