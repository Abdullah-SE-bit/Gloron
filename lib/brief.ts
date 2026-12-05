// The planner's questions, and how answers become a brief. No prices on purpose.
export const projectTypes = [
  {
    id: "website",
    label: "Website",
    service: "Full-stack web development",
    features: ["Content pages", "Blog or news", "Contact or booking form", "Edit content yourself", "Search engine setup", "More than one language"],
  },
  {
    id: "system",
    label: "Web app or business system",
    service: "Custom software development",
    features: ["User accounts and roles", "Dashboard and reports", "Stock or inventory", "Billing and ledger", "Notifications", "Connect other tools"],
  },
  {
    id: "mobile",
    label: "Mobile app",
    service: "Mobile application development",
    features: ["Sign in", "Works offline", "Push notifications", "Payments", "Maps or location", "Admin panel"],
  },
  {
    id: "store",
    label: "Online store",
    service: "E-commerce and Shopify solutions",
    features: ["Product catalogue", "Online payments", "Delivery tracking", "Stock management", "Customer accounts", "Move from another platform"],
  },
  {
    id: "ai",
    label: "AI feature or automation",
    service: "AI integration",
    features: ["Chat assistant", "Answers from your documents", "Automate a repeated task", "Forecasting or sorting data", "Connect existing software"],
  },
  {
    id: "game",
    label: "Game",
    service: "Game development",
    features: ["Android", "Desktop", "VR", "Multiplayer", "3D art and assets"],
  },
  { id: "unsure", label: "Not sure yet", service: "help", features: [] as string[] },
];

export const stages = ["Just an idea", "I have designs or a written plan", "I have a product that needs work"];
export const timings = ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "No fixed date"];

export type Answers = {
  type: string;
  features: string[];
  stage: string;
  timing: string;
  details: string;
};

export function buildBrief({ type, features, stage, timing, details }: Answers) {
  const project = projectTypes.find((item) => item.id === type);
  if (!project) return "";
  // Features ticked for a different project type are left out.
  const chosen = project.features.filter((feature) => features.includes(feature));
  return [
    "Project plan",
    `Building: ${project.label}`,
    chosen.length && `Features: ${chosen.join(", ")}`,
    stage && `Current stage: ${stage}`,
    timing && `Timing: ${timing}`,
    details.trim() && `Details: ${details.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

// Adds the brief to a message without losing anything the visitor typed.
export function mergeBrief(message: string, brief: string, previous?: string) {
  if (previous && message.includes(previous)) return message.replace(previous, () => brief);
  if (message.includes(brief)) return message;
  return message.trim() ? `${message}\n\n${brief}` : brief;
}
