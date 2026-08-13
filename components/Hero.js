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

      <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-6 py-28 md:py-36">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-opium-light">
          Product Manager in the Making
        </p>
        <h1 className="font-heading max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          Hi, I&apos;m Henry Lee.
        </h1>
        <p className="max-w-2xl text-lg text-white/75 md:text-xl">
          I turn messy user problems into products people actually want &mdash;
          currently studying Business Information Management &amp; Data
          Science at UC Irvine, and interning as a Product Manager at{" "}
          <span className="text-white">OneStream Software</span>.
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
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
