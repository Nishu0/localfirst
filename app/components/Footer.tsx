export default function Footer() {
  return (
    <footer className="relative grain overflow-hidden bg-ink py-24">
      <div
        className="absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "radial-gradient(100% 120% at 50% 120%, #ef5a12 0%, #8a2a07 35%, transparent 70%)",
          opacity: 0.5,
        }}
      />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-orange">
          come build with us
        </p>
        <h2 className="mt-5 font-display text-4xl leading-tight text-sand sm:text-6xl">
          spots are limited to six.
        </h2>
        <a
          href="mailto:hello@localfirst.space?subject=RSVP"
          className="mt-8 inline-block rounded-full bg-orange px-7 py-3 font-medium text-ink transition hover:bg-orange-soft"
        >
          hello@localfirst.space
        </a>

        <div className="mt-16 border-t border-orange/15 pt-10">
          <p className="text-sand-dim">
            Interested in sponsoring or helping? Reach out to Nishu{" "}
            <a
              href="https://x.com/itsnishu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-soft underline decoration-orange/40 underline-offset-4 transition hover:text-sand"
            >
              @itsnishu
            </a>
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-1 text-sm text-sand-dim/70">
          <p className="font-display text-base text-sand">
            software that belongs to you
          </p>
          <p>localfirst.space — bangalore, india</p>
        </div>
      </div>
    </footer>
  );
}
