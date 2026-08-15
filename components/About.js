import Reveal from "@/components/Reveal";

const INTERESTS = [
  { emoji: "🏐", label: "Volleyball" },
  { emoji: "🏒", label: "Ice Hockey" },
  { emoji: "🕶️", label: "Fashion" },
  { emoji: "🏞️", label: "Traveling" },
  { emoji: "🎤", label: "Concerts" },
  { emoji: "🎬", label: "Short Films" },
  { emoji: "🧩", label: "Escape Rooms" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            Data-minded, product-driven.
          </h2>
        </div>

        <Reveal className="space-y-5 text-base leading-relaxed text-foreground/80">
          <p>
            I&apos;m a rising senior at the{" "}
            <span className="font-medium text-foreground">
              University of California, Irvine
            </span>
            , pursuing a double major in Business Information Management and 
            Data Science (expected June 2027). I like sitting at the
            intersection of the two &mdash; using data to understand people,
            and using product thinking to actually build something for them.
          </p>
          <p>
            Over the past three years I&apos;ve moved through product,
            program, and project management roles at companies and worked
            with many types of people through my projects and involvements, 
            picking up the same lesson everywhere: good products come from
            listening closely, then shipping something small and useful.
          </p>
          <p>
            Outside of class and work, you&apos;ll find me on a volleyball
            court, at the rink, chasing down a good escape room, or planning
            the next trip.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {INTERESTS.map((interest) => (
              <span
                key={interest.label}
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground/70"
              >
                <span aria-hidden className="mr-1.5">
                  {interest.emoji}
                </span>
                {interest.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
