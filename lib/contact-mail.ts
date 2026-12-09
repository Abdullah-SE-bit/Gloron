// Checks a contact-form submission and turns it into the email we receive.
// No imports, so it can be tested on its own.

export type Submission = {
  mode: "inquiry" | "consultation";
  name: string;
  email: string;
  country: string;
  service: string;
  phone: string;
  message: string;
};

const LIMITS = { name: 120, email: 254, country: 80, service: 120, phone: 40, message: 5000 } as const;
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

// One line only: a line break in a header value could add extra headers.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export function readSubmission(input: unknown): Submission | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const text = (key: keyof typeof LIMITS) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");
  const submission: Submission = {
    mode: raw.mode === "consultation" ? "consultation" : "inquiry",
    name: oneLine(text("name")),
    email: oneLine(text("email")),
    country: oneLine(text("country")),
    service: oneLine(text("service")),
    phone: oneLine(text("phone")),
    message: text("message"),
  };
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (submission[key].length > LIMITS[key]) return null;
  }
  if (!submission.name || !submission.message || !EMAIL.test(submission.email)) return null;
  return submission;
}

const TITLES = { inquiry: "New project inquiry", consultation: "New consultation request" } as const;
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildMail(submission: Submission, to: string) {
  const { mode, name, email, country, service, phone, message } = submission;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Country", country || "Not provided"],
    // The form sends the code "help" for its "Not sure yet" option.
    ["Service", service === "help" ? "Not sure yet. Help me choose" : service || "Not provided"],
    ["Phone", phone || "Not provided"],
  ];
  const title = TITLES[mode];
  const cell = "padding:8px 0;border-bottom:1px solid #e4e8e5";
  return {
    to,
    replyTo: `${name.replace(/[<>",]/g, "")} <${email}>`,
    subject: `New ${mode} from ${name}`,
    text: [title, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", "Message:", message].join("\n"),
    html:
      `<div style="font-family:Arial,Helvetica,sans-serif;color:#18231e;max-width:600px;line-height:1.5">` +
      `<h2 style="margin:0 0 16px;font-size:18px">${title}</h2>` +
      `<table style="border-collapse:collapse;width:100%">` +
      rows
        .map(
          ([label, value]) =>
            `<tr><td style="${cell};padding-right:16px;color:#5b6b61;white-space:nowrap;vertical-align:top">${label}</td><td style="${cell}">${escapeHtml(value)}</td></tr>`,
        )
        .join("") +
      `</table>` +
      `<p style="margin:20px 0 6px;color:#5b6b61">Message</p>` +
      `<div style="white-space:pre-wrap;padding:14px 16px;background:#f6f3ec;border-radius:8px">${escapeHtml(message)}</div>` +
      `<p style="margin:20px 0 0;font-size:12px;color:#8a968e">Sent from the Gloron website contact form. Reply to this email to answer ${escapeHtml(name)}.</p>` +
      `</div>`,
  };
}
