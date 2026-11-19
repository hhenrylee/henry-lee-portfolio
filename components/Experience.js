import Reveal from "@/components/Reveal";

const EXPERIENCE = [
  {
    company: "OneStream Software",
    logo: "/logos/onestream.png",
    role: "Product Management Intern",
    dates: "June 2026 – August 2026",
    location: "Remote",
    current: true,
    bullets: [
      "Led an internal technical enablement initiative and prompt engineered an AI training program through Claude, reducing inbound support ticket volume by 10% after analyzing customer and support team conversations.",
      "Delivered an MVP from zero-to-one in an Agile/Scrum environment, integrating user insights, product vision, and technical scope.",
      "Conducted user interviews with 8 stakeholders and engineers to identify pain points in ServiceNow reporting workflows.",
      "Created predictive Dynatrace dashboards and a data product to proactively monitor KPIs, migrations, and customer dropoffs.",
    ],
    takeaway:
      "Trust with engineers is earned by showing up inside their workflow, not asking them to adapt to yours.",
  },
  {
    company: "BeReal.",
    logo: "/logos/bereal.png",
    role: "Product Management Extern",
    dates: "October 2025 – January 2026",
    location: "Irvine, CA",
    bullets: [
      "Defined and executed a strategic product vision by analyzing end-to-end user journeys, establishing a roadmap and OKRs that reduced drop-off by 15%.",
      "Ideated and prototyped a new feature to boost monthly active users through improved daily retention engagement by 18%.",
      "Benchmarked 4+ social competitor platforms, identifying 3 differentiators in social posting behavior for product strategy.",
      "Synthesized qualitative feedback from 10+ peer usability testing sessions to refine hi-fi prototypes and win stakeholder approval.",
    ],
    takeaway:
      "A handful of well-targeted experiments moves retention more than one big redesign ever will.",
  },
  {
    company: "UC Irvine Alumni Association",
    logo: "/logos/uciaa_logo.jpeg",
    role: "Program Management Intern",
    dates: "June 2024 – Present",
    location: "Irvine, CA",
    bullets: [
      "Revamped the sweatshirt distribution website for 11,000+ incoming students, resolving key onboarding issues.",
      "Designed and deployed an intuitive WordPress registration form, driving a 15% increase in student enrollment.",
      "Leveraged Salesforce, SQL, and PeopleGrove to automate syncing of 10,000+ authorized alumni profiles with database keys.",
    ],
    takeaway:
      "The most overlooked part of a product is usually the onboarding step nobody wants to own.",
  },
  {
    company: "Seoul Broadcasting System",
    logo: "/logos/sbs.svg",
    role: "Project Management Intern",
    dates: "June 2023 – August 2023",
    location: "Los Angeles, CA",
    bullets: [
      "Used Jira to manage timely project workflows and monitor KPI checkpoints across production stages.",
      "Organized weekly campaigns for 20 video releases to 65,000 viewers, increasing engagement by 9%.",
    ],
    takeaway:
      "A shared timeline tool is only as good as the trust the team puts into it.",
  },
];

const NOTE_BG = "#ffffff";
const ROTATIONS = [-1, 0.75, -1.25, 1];
const TAPE_ROTATIONS = [-6, 5, -4, 6];

export default function Experience() {
  return (
    <section id="experience" className="bg-card/60 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
          Experience
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          Where I&apos;ve worked
        </h2>

        <ol className="mt-14 grid gap-10">
          {EXPERIENCE.map((job, i) => {
            const rot = ROTATIONS[i % ROTATIONS.length];
            const tapeRot = TAPE_ROTATIONS[i % TAPE_ROTATIONS.length];
            return (
              <Reveal
                as="li"
                key={job.company}
                delay={i * 100}
              >
                <div
                  style={{ "--rot": `${rot}deg`, backgroundColor: NOTE_BG }}
                  className="relative rounded-sm p-6 pt-8 shadow-lg [transform:rotate(var(--rot))] transition-transform duration-300 hover:[transform:rotate(0deg)_scale(1.03)] hover:shadow-2xl"
                >
                  <span
                    aria-hidden
                    style={{ "--tape-rot": `${tapeRot}deg` }}
                    className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm bg-neutral-200/70 shadow-sm ring-1 ring-black/5 [transform:translateX(-50%)_rotate(var(--tape-rot))]"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white p-1.5 shadow-sm ring-1 ring-black/5">
                        <img
                          src={job.logo}
                          alt={`${job.company} logo`}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <div>
                        <h3 className="font-semibold leading-snug text-neutral-900">
                          {job.role}
                        </h3>
                        <p className="text-sm text-neutral-700">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 whitespace-nowrap pt-0.5 text-right text-xs font-medium text-neutral-600">
                      {job.dates}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-neutral-600">
                    {job.location}
                  </p>

                  <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-neutral-800">
                    {job.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy/50" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="font-hand mt-4 text-xl leading-snug text-navy">
                    &ldquo;{job.takeaway}&rdquo;
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
