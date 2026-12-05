import Image from "next/image";

type Founder = {
  id: string;
  name: string;
  role: string;
  bio: string;
  linkedin: string;
  github: string;
};

const founders: Founder[] = [
  {
    id: "taha",
    name: "Taha Sohail",
    role: "Co-Founder & Chief Executive Officer",
    bio: "Business direction and client relationships",
    linkedin: "https://www.linkedin.com/in/taha-sohail-7b03b8320/",
    github: "https://github.com/TahaSohail-Goat",
  },
  {
    id: "abdullah",
    name: "Muhammad Abdullah Adnan",
    role: "Co-Founder & Chief Technology Officer",
    bio: "Technical direction and engineering",
    linkedin: "https://www.linkedin.com/in/abdullah-adnan-660bb1350/",
    github: "https://github.com/Abdullah-SE-bit",
  },
  {
    id: "shaheer",
    name: "Muhammad Shaheer",
    role: "Co-Founder & Chief Operating Officer",
    bio: "Operations and delivery coordination",
    linkedin: "https://www.linkedin.com/in/muhammad-shaheer-581ab6453/",
    github: "https://github.com/Artfever",
  },
];

const socialPlatforms = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "github", label: "GitHub" },
] as const;

// `hero`: the cards are on the first screen, so load their portraits at once.
export function FounderList({ hero }: { hero?: boolean }) {
  return (
    <ul className="about-founder-list about-founder-list--cards" role="list">
      {founders.map((founder) => (
        <li
          key={founder.id}
          className="about-founder about-founder--with-portrait"
        >
          <div className="about-portrait">
            <Image
              src={`/founders/${founder.id}.jpg`}
              width={800}
              height={1000}
              sizes={
                hero
                  ? "(max-width: 800px) 90vw, 20rem"
                  : "(max-width: 475px) 90vw, (max-width: 600px) 26rem, 36vw"
              }
              loading={hero ? "eager" : "lazy"}
              alt=""
            />
          </div>
          <div className="about-founder-details">
            <h3>{founder.name}</h3>
            <p className="about-founder-role">{founder.role}</p>
            <p className="about-muted">{founder.bio}</p>
            <div className="about-founder-social">
              {socialPlatforms.map(({ key, label }) => {
                const linkLabel = `${founder.name} on ${label}`;
                return (
                  <a
                    key={key}
                    href={founder[key]}
                    aria-label={linkLabel}
                    title={linkLabel}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      {key === "linkedin" ? (
                        <>
                          <circle cx="5" cy="5" r="2" />
                          <path d="M3 9h4v12H3zM11 21V9h4v2a3.5 3.5 0 0 1 6 2.5V21h-4v-6a1 1 0 0 0-2 0v6z" />
                        </>
                      ) : (
                        <path d="M9 21v-3c0-1 .4-1.5 1-2-3-.4-5.5-1.4-5.5-5C4.5 9.7 5 8.6 6 7.7 5.7 6.8 5.7 5.3 6 4c1.4 0 3 1 3.6 1.6a11 11 0 0 1 4.8 0C15 5 16.6 4 18 4c.3 1.3.3 2.8 0 3.7 1 .9 1.5 2 1.5 3.3 0 3.6-2.5 4.6-5.5 5 .6.5 1 1 1 2v3m-6-2c-4 0-3-3-6-3" />
                      )}
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function FounderCards({
  title = "Meet our founders",
  intro,
  more,
}: {
  title?: string;
  intro?: string;
  more?: { href: string; label: string };
} = {}) {
  return (
    <section
      className="shell section about-leadership"
      aria-labelledby="about-founders-heading"
    >
      <h2 id="about-founders-heading" tabIndex={-1}>
        {title}
      </h2>
      {intro && <p className="about-muted">{intro}</p>}
      <FounderList />
      {more && (
        <a className="secondary" href={more.href}>
          {more.label}
        </a>
      )}
    </section>
  );
}
