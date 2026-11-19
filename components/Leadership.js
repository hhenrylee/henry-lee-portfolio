import Reveal from "@/components/Reveal";

const LEADERSHIP = [
  {
    org: "Management Information Student Society (MAISS)",
    short: "MAISS",
    logo: "/logos/maiss.jpeg",
    role: "Vice President of External Affairs",
    dates: "December 2024 – March 2026",
    location: "Irvine, CA",
    bullets: [
      "Arranged 10+ networking panels with industry professionals and led interactive career workshops for 100+ club members.",
      "Facilitated marketing campaigns via social media and developed quarterly roadmaps, leading to a 35% increase in attendance.",
      "Collaborated cross-functionally across 6 offices to organize joint events and partnered with every business-related campus club.",
    ],
    takeaway:
      "Turnout is a product problem — people show up when you make the reason obvious.",
  },
];

const NOTE_BG = "#ffffff";
const ROTATIONS = [0.75, -1, 1.25, -0.75];
const TAPE_ROTATIONS = [5, -6, 4, -4];

export default function Leadership() {
  return (
    <section id="leadership" className="mx-auto max-w-5xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
        Leadership &amp; Involvements
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        Where I&apos;ve led
      </h2>

      <ol className="mt-14 grid gap-10">
        {LEADERSHIP.map((item, i) => {
          const rot = ROTATIONS[i % ROTATIONS.length];
          const tapeRot = TAPE_ROTATIONS[i % TAPE_ROTATIONS.length];
          return (
            <Reveal
              as="li"
              key={item.org}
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
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.short} logo`}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="text-[11px] font-bold tracking-tight text-neutral-700"
                        >
                          {item.short}
                        </span>
                      )}
                    </span>
                    <div>
                      <h3 className="font-semibold leading-snug text-neutral-900">
                        {item.role}
                      </h3>
                      <p className="text-sm text-neutral-700">{item.org}</p>
                    </div>
                  </div>

                  <span className="shrink-0 whitespace-nowrap pt-0.5 text-right text-xs font-medium text-neutral-600">
                    {item.dates}
                  </span>
                </div>

                <p className="mt-1 text-xs text-neutral-600">
                  {item.location}
                </p>

                <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-neutral-800">
                  {item.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy/50" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-hand mt-4 text-xl leading-snug text-navy">
                  &ldquo;{item.takeaway}&rdquo;
                </p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
