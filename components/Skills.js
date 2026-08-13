import Reveal from "@/components/Reveal";

const SKILL_GROUPS = [
  {
    label: "Product & Analytics",
    skills: ["SQL", "Tableau", "Power BI", "Jira", "Confluence", "ServiceNow", "REST APIs"],
  },
  {
    label: "Technical",
    skills: ["Python", "Java", "C++", "Git"],
  },
  {
    label: "Design & Research",
    skills: ["Figma", "User Research", "A/B Testing", "UAT"],
  },
  {
    label: "Leadership",
    skills: [
      "Cross-Functional Collaboration",
      "Roadmapping",
      "Stakeholder Management",
      "Agile/Scrum",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-card/60 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
          Skills
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          What I Bring to the Table
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal as="div" key={group.label} delay={i * 80}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                {group.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
