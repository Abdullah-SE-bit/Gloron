import nodemailer from "nodemailer";
import { buildMail, readSubmission } from "../../../lib/contact-mail";
import { CONTACT_EMAIL } from "../../../lib/site";

export const runtime = "nodejs";

// shortcut: per-server-instance memory, so it only slows a flood from one visitor; use a shared store if spam appears.
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const password = process.env.ZOHO_SMTP_PASSWORD;
  if (!password) return Response.json({ success: false, error: "Mail is not set up." }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return Response.json({ success: false, error: "Too many requests." }, { status: 429 });

  const submission = readSubmission(await request.json().catch(() => null));
  if (!submission) return Response.json({ success: false, error: "Invalid request." }, { status: 400 });

  const user = process.env.ZOHO_SMTP_USER || CONTACT_EMAIL;
  const transport = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com",
    port: 465,
    secure: true,
    auth: { user, pass: password },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });
  try {
    await transport.sendMail({ from: `Gloron website <${user}>`, ...buildMail(submission, CONTACT_EMAIL) });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form email failed:", error instanceof Error ? error.message : error);
    return Response.json({ success: false, error: "Could not send." }, { status: 502 });
  }
}
