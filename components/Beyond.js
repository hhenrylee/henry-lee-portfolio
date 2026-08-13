import Reveal from "@/components/Reveal";

const TRAVEL = [
  "London",
  "Hawaii",
  "Curaçao",
  "South Korea",
  "Canada",
  "New York",
  "Maryland",
  "Arizona",
  "Las Vegas",
  "Ensenada",
];

const CONCERTS = ["Wave to Earth", "IU", "Bruno Mars", "Colde", "Rex Orange County"];

export default function Beyond() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
        Beyond the Resume
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        Places I&apos;ve been, sounds I love
      </h2>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <Reveal>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Places I&apos;ve Traveled
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRAVEL.map((place) => (
              <span
                key={place}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground/80"
              >
                {place}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Concerts I&apos;ve Seen
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {CONCERTS.map((artist) => (
              <span
                key={artist}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground/80"
              >
                {artist}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
