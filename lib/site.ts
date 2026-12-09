// Contact details carried over from the AST website. Change them here only.
export const CONTACT_EMAIL = "team@gloron.tech";

export const WHATSAPP_DISPLAY = "+92 314 4807068";
// wa.me takes the number with country code and no spaces or plus sign.
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_DISPLAY.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_URL = whatsappLink("Hi Gloron, I'd like to talk about a project.");

export const socialLinks = [
  ["LinkedIn", "https://www.linkedin.com/company/gloron"],
  ["Instagram", "https://instagram.com/gloron.tech"],
  ["X", "https://x.com/GloronTech"],
] as const;

// The live site. Vercel sets VERCEL_ENV=production only on the real production deployment, so previews
// and local copies keep a local address and stay hidden from search engines.
export const PRODUCTION_ORIGIN = "https://www.gloron.tech";
const isProduction = process.env.VERCEL_ENV === "production";
export const SITE_ORIGIN =
  process.env.GLORON_SITE_ORIGIN ?? (isProduction ? PRODUCTION_ORIGIN : "http://127.0.0.1:3000");
// Only a deployment with a real origin should be indexed.
export const INDEXABLE = Boolean(process.env.GLORON_SITE_ORIGIN) || isProduction;

export const testimonial = {
  quote:
    "We used to rely on big paper registers, and tracking every bag of crop coming in and out took hours. Now, I just enter the numbers on the screen. When a deal happens, it records the buying and selling instantly and updates the whole ledger. The biggest relief is that it automatically calculates and separates our commission for every single entry, so I don’t have to sit with a calculator for hours. It does exactly what our business needs.",
  name: "M. Sadiq",
  role: "Owner, Pakistan Traders · Old Gala Mandi, Yazman",
};

export const extraServices = [
  {
    id: "cloud-design",
    heading: "Cloud & product design",
    items: [
      {
        title: "Cloud & infrastructure",
        description:
          "AWS, containers and CI/CD configured so your systems stay fast, available and predictable to operate.",
        deliverables: ["Cloud architecture", "DevOps & CI/CD", "Observability"],
      },
      {
        title: "UI/UX & product design",
        description:
          "Interfaces designed around how people actually work, validated with prototypes before production code ships.",
        deliverables: ["Product design", "Design systems", "Prototyping"],
      },
    ],
  },
  {
    id: "games",
    heading: "Game development",
    items: [
      {
        title: "Game development",
        description:
          "Playable, performant games built for the platforms your players are on: Android, desktop and VR.",
        deliverables: ["Android & desktop", "VR experiences", "Performance tuning"],
      },
      {
        title: "Game asset creation",
        description:
          "3D models, textures, animations and environment art built to match your game's style and performance budget.",
        deliverables: ["3D modelling", "Texturing & animation", "Environment art"],
      },
    ],
  },
];

export const techGroups = [
  { label: "Product & frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vite", "Framer Motion"] },
  { label: "Backend & data", items: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB", "Redis"] },
  { label: "Cloud & delivery", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Vercel", "GitHub Actions"] },
  { label: "AI & machine learning", items: ["LLMs", "RAG", "Forecasting", "Classification", "Groq", "Transformers.js"] },
];
