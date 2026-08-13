import Reveal from "@/components/Reveal";

const EDUCATION = [
  {
    school: "University of California, Irvine",
    logo: "/logos/uci.png",
    degree:
      "B.S. in Business Information Management & B.S. in Data Science",
    location: "Irvine, CA",
    dates: "2023 – 2027",
    // current: true,
  },
  {
    school: "Sunny Hills High School",
    logo: "/logos/sunnyhills.jpg",
    degree: "High School Diploma",
    location: "Fullerton, CA",
    dates: "2019 – 2023",
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-card/60 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
          Education
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          Where I&apos;ve learned
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.school} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white p-1.5 shadow-sm">
                      <img
                        src={edu.logo}
                        alt={`${edu.school} logo`}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <h3 className="font-semibold text-foreground">
                      {edu.school}
                    </h3>
                  </div>
                  {edu.current && (
                    <span className="whitespace-nowrap rounded-full bg-opium/10 px-2.5 py-1 text-xs font-medium text-opium">
                      In Progress
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-foreground/70">
                  {edu.degree}
                </p>
                <p className="mt-4 text-sm text-muted">
                  {edu.location} &middot; {edu.dates}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
