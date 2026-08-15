import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <Reveal
      as="section"
      id="connect"
      className="mx-auto max-w-5xl px-6 py-24 text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-opium">
        Let&apos;s Connect
      </p>
      <h2 className="mx-auto mt-2 max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        Open to Summer 2027 Product Management internships.
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-foreground/70">
        I&apos;m always happy to talk product, data, or anything in between.
        Reach out &mdash; I&apos;d love to connect.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="mailto:awzhenry0823@gmail.com"
          className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light dark:bg-opium dark:text-navy dark:hover:bg-opium-light"
        >
          Say Hello
        </a>
        <a
          href="https://www.linkedin.com/in/hyun-henrylee/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-navy hover:text-white"
        >
          LinkedIn
        </a>
        <a
          href="/HenryLee_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/70 transition-colors hover:border-ink hover:text-ink"
        >
          Download Resume
        </a>
      </div>
    </Reveal>
  );
}
