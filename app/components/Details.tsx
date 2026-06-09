const day = [
  ["arrive", "settle in, chai, get models downloaded"],
  ["build", "4 hours uninterrupted — heads down"],
  ["demos", "10 minutes each. finished or not"],
  ["launch", "everything goes live together, in the room"],
  ["after", "afterparty. dinner. stay as long as you want"],
];

export default function Details() {
  return (
    <section className="relative bg-ink py-28">
      {/* the rule */}
      <div id="rule" className="mx-auto max-w-6xl px-5">
        <p className="text-xs uppercase tracking-[0.25em] text-orange">
          the one rule
        </p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-sand sm:text-6xl">
          your software must run entirely on the machine{" "}
          <span className="italic text-orange-soft">in front of you.</span>
        </h2>
        <p className="mt-5 text-lg text-sand-dim">
          no cloud dependency. no &ldquo;requires internet to function.&rdquo;
        </p>
      </div>

      {/* the day */}
      <div id="day" className="mx-auto mt-24 max-w-6xl px-5">
        <p className="text-xs uppercase tracking-[0.25em] text-orange">the day</p>
        <p className="mt-4 text-sand-dim">
          a bungalow in bangalore — address shared on rsvp.
        </p>
        <ul className="mt-10 divide-y divide-orange/10 border-y border-orange/10">
          {day.map(([label, desc], i) => (
            <li
              key={label}
              className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <span className="flex w-40 shrink-0 items-baseline gap-4 font-display text-2xl text-sand">
                <span className="font-sans text-xs text-orange/60">
                  0{i + 1}
                </span>
                {label}
              </span>
              <span className="text-sand-dim transition group-hover:text-sand">
                {desc}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
