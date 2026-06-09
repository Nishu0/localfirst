export default function Hero() {
  const meta = ["bangalore", "6 builders", "6 hours", "no prizes", "date tba"];

  return (
    <section
      id="top"
      className="grain relative flex min-h-screen flex-col justify-end overflow-hidden"
    >
      {/* image background */}
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero.png"
        alt=""
        aria-hidden
      />

      {/* warm grade so it reads dune/orange + keeps text legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 72% 8%, rgba(255,140,70,0.22) 0%, rgba(180,60,18,0.28) 40%, rgba(20,8,3,0.5) 100%)",
          mixBlendMode: "multiply",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      {/* bottom fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32">
        <h1 className="font-display text-6xl leading-[0.92] tracking-tight text-sand drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] sm:text-7xl md:text-8xl">
          build local.
          <br />
          <span className="italic text-orange-soft">ship everything.</span>
        </h1>

        <ul className="mt-7 flex flex-wrap gap-x-3 gap-y-2 text-sm text-sand">
          {meta.map((m, i) => (
            <li key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-orange-soft/60" />}
              <span className="rounded-full bg-ink/40 px-3 py-1 backdrop-blur-sm">
                {m}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-7 max-w-md text-[15px] leading-relaxed text-sand/85 drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)]">
          Software that runs on your machine belongs to you. Not to a
          company&rsquo;s uptime. Not to a subscription. To you.
        </p>
      </div>
    </section>
  );
}
