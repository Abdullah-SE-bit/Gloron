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

export function buildMail(submission: Submission, to: string) {
  const { mode, name, email, country, service, phone, message } = submission;
  return {
    to,
    replyTo: `${name.replace(/[<>",]/g, "")} <${email}>`,
    subject: `New ${mode} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Country: ${country || "Not provided"}`,
      `Service: ${service || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      message,
    ].join("\n"),
  };
}
