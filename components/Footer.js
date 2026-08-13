export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy py-8 text-white/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Hyun (Henry) Lee</p>
        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/hyun-henrylee/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a href="mailto:awzhenry0823@gmail.com" className="hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
