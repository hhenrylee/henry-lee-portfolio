import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-opium/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-opium-light/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
        <div className="flex flex-col gap-6">
          <h1 className="leading-tight tracking-tight">
            <span className="font-hand block text-3xl font-semibold text-opium-light md:text-4xl">
              Hey, I&apos;m
            </span>
            <span className="font-mark block text-5xl font-semibold md:text-7xl">
              Henry Lee
            </span>
          </h1>
          <p className="text-lg text-white/75 md:text-xl">
            Aspiring Product Manager who builds products, for the people.
            I love finding solutions to pre-existing problems and creating innovative
            ideas that I can turn to reality through data-informed decisions, user
            research, and execution.
          </p>

          <div className="mt-4 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-opium px-6 py-3 text-sm font-semibold text-navy transition-transform hover:scale-[1.03] hover:bg-opium-light"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 6 10-6" />
              </svg>
              Get In Touch
            </a>
          </div>
        </div>

        <div className="order-first mx-auto w-full max-w-[260px] md:order-last md:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
            <Image
              src="/henry-headshot.jpg"
              alt="Henry Lee"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 260px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
