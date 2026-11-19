import Image from "next/image";

import Reveal from "@/components/Reveal";

const PROJECTS = [
  {
    name: "Straddled: Poker Tracker",
    role: "Product Manager",
    href: "https://straddled.app",
    preview: "/straddled-preview.png",
    dates: "Feb 2026 – June 2026",
    tags: ["Product Strategy", "UX Research", "A/B Testing"],
    description:
      "A mobile app that turns messy home-game chip counts into clean, automatic settlements.",
    impact: "Cut post-game reconciliation time to one tap",
    bullets: [
      "Shipped a one-tap settlement feature that turns final chip counts into an optimized payout list, cutting post-game reconciliation time.",
      "Designed UX flows and ran UAT to improve product discovery and checkout funnel efficiency.",
      "Integrated A/B testing on wireframe pages and conducted 12+ internal user tests to surface pain points post-launch.",
    ],
  },
  {
    name: "REIWA Matcha",
    role: "Product Management Lead",
    dates: "Apr 2025 – June 2025",
    tags: ["Go-to-Market", "Leadership", "0-to-1"],
    description:
      "1st Place, Product Development Competition — led an 11-person cross-functional team from concept to VC pitch.",
    impact: "Pitched to 40+ venture capitalists, 1st place",
    bullets: [
      "Led a cross-functional 11-person team through 1-to-N Agile product development and iteration.",
      "Authored a 70-page product requirements document covering personas, specs, and roadmaps.",
      "Pitched the final product to 40+ venture capitalists and built a full marketing campaign with Gantt scheduling, KPI tracking, and an initial SEO strategy.",
    ],
  },
  {
    name: "UCI Alumni Onboarding Revamp",
    role: "Program Management Intern",
    dates: "June 2024 – Present",
    tags: ["WordPress", "Salesforce", "SQL"],
    description:
      "Rebuilt the onboarding experience for 11,000+ incoming UC Irvine students.",
    impact: "15% lift in student enrollment",
    bullets: [
      "Redesigned the sweatshirt distribution website to fix onboarding friction for 11,000+ incoming students.",
      "Deployed an intuitive WordPress registration form, lifting enrollment by 15%.",
      "Automated syncing of 10,000+ alumni profiles across Salesforce and PeopleGrove using SQL.",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
        Projects
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        Things I&apos;ve built &amp; led
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-opium/50 hover:shadow-xl">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold text-foreground">
                  {project.name}
                </h3>
                <span className="whitespace-nowrap text-xs text-muted">
                  {project.dates}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-opium">
                {project.role}
              </p>
              <p className="mt-3 text-sm text-foreground/70">
                {project.description}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-opium" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-rows-[0fr] overflow-hidden border-t border-border/0 transition-all duration-300 group-hover:grid-rows-[1fr] group-hover:border-border group-hover:pt-4">
                <div className="min-h-0">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <span aria-hidden>&rarr;</span> {project.impact}
                  </p>
                </div>
              </div>

              {project.href && (
                <div className="mt-auto border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                    View Website
                  </p>

                  {project.preview && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden
                      className="mt-3 block overflow-hidden rounded-lg border border-border shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <Image
                        src={project.preview}
                        alt=""
                        width={1600}
                        height={1000}
                        sizes="(min-width: 768px) 45vw, 90vw"
                        className="h-auto w-full"
                      />
                    </a>
                  )}

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-opium underline-offset-4 transition-colors hover:underline"
                  >
                    {project.href.replace(/^https?:\/\//, "")}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden
                    >
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
