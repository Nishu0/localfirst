export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* progressive frosted blur — content scrolling under the nav blurs, fading out at the bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 backdrop-blur-md"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,6,3,0.6), rgba(11,6,3,0))",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-sand"
        >
          localfirst<span className="text-orange">.space</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-sand-dim sm:flex">
          <a href="#rule" className="transition hover:text-sand">
            the rule
          </a>
          <a href="#day" className="transition hover:text-sand">
            the day
          </a>
          <a href="#faq" className="transition hover:text-sand">
            faq
          </a>
        </nav>
        <a
          href="mailto:hello@localfirst.space?subject=RSVP"
          className="rounded-full border border-orange/60 bg-orange/10 px-4 py-1.5 text-sm font-medium text-sand backdrop-blur-md transition hover:bg-orange hover:text-ink"
        >
          rsvp
        </a>
      </div>
    </header>
  );
}
