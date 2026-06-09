"use client";

import { useState } from "react";

const faqs = [
  [
    "who should come?",
    "Builders who reach for local models because they don't want to send their data somewhere else. You don't need to have shipped a local-first product — you need to want to build one for six hours.",
  ],
  [
    "is there a prize?",
    "No. There's no winner, no judges, no tracks. You leave with something that actually runs locally and the people who built it with you. The launch moment is the reward.",
  ],
  [
    "what should I build?",
    "Anything that runs locally and solves a real problem — tools that don't phone home, private note tools, offline transcription, everyday offline-first utilities. Six hours is short. Build the small thing well.",
  ],
  [
    "how many spots?",
    "Six. That's the whole thing — it's small on purpose.",
  ],
  [
    "anything to prep?",
    "Come with your models already downloaded. Pulling a 4GB file on the day burns an hour nobody has.",
  ],
  [
    "how do I get in?",
    "Write to hello@localfirst.space and tell us what you're thinking of building.",
  ],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-28"
      style={{
        background:
          "linear-gradient(to bottom, var(--color-ink) 0%, var(--color-ink-soft) 30%, var(--color-ink-soft) 70%, var(--color-ink) 100%)",
      }}
    >
      <div className="mx-auto max-w-3xl px-5">
        <p className="text-xs uppercase tracking-[0.25em] text-orange">faq</p>
        <h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">
          the questions
        </h2>

        <div className="mt-10 divide-y divide-orange/10 border-y border-orange/10">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl text-sand sm:text-2xl">
                    {q}
                  </span>
                  <span
                    className="shrink-0 text-2xl text-orange transition-transform duration-300"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-sand-dim">
                      {a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
